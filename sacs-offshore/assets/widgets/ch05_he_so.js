/* ch05 bài 3: máy tính chuỗi hệ số nâng (giá trị minh họa ở dạng thường gặp, tinh thần DNV-ST-N001).
   Từ trọng lượng tịnh tới tải thiết kế cho sling, padeye và phần tử. */
(function () {
  'use strict';
  GeoWidget.register('ch05_he_so', function (ui, el) {
    var O = GeoWidget.Off, L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { Wnet: 180, est: 'weighed', rig: 6, where: 'offshore', skew: '1.25', share: 0.25, ang: 60, cons: '1.30' };
    var st = Object.assign({}, D), ctl = {};
    ctl.Wnet = ui.slider({ label: 'Trọng lượng tịnh W_net', min: 10, max: 3000, step: 1, value: st.Wnet, decimals: 0, unit: 't', onInput: function (v) { st.Wnet = v; redraw(); } });
    ctl.est = ui.select({ label: 'Trọng lượng', value: st.est, options: [['weighed', 'Đã cân: dung sai 1,05'], ['est', 'Ước tính: dung sai 1,10']], onChange: function (v) { st.est = v; redraw(); } });
    ctl.rig = ui.slider({ label: 'Trọng lượng rigging (sling, ma ní, spreader)', min: 0, max: 100, step: 0.5, value: st.rig, decimals: 1, unit: 't', onInput: function (v) { st.rig = v; redraw(); } });
    ctl.where = ui.select({ label: 'Nơi nâng (DAF)', value: st.where, options: [['offshore', 'Offshore'], ['inshore', 'Inshore'], ['onshore', 'Trên bờ']], onChange: function (v) { st.where = v; redraw(); } });
    ctl.skew = ui.select({ label: 'Hệ số lệch tải (skew)', value: st.skew, options: [['1.25', '1,25: nâng 4 điểm siêu tĩnh'], ['1.0', '1,00: hệ tĩnh định (2 hoặc 3 điểm)']], onChange: function (v) { st.skew = v; redraw(); } });
    ctl.share = ui.slider({ label: 'Tỉ lệ tải của padeye đang xét V/W', min: 0.1, max: 0.6, step: 0.0001, value: st.share, decimals: 4, unit: '', onInput: function (v) { st.share = v; redraw(); } });
    ctl.ang = ui.slider({ label: 'Góc sling so với phương ngang', min: 40, max: 90, step: 0.01, value: st.ang, decimals: 2, unit: '°', onInput: function (v) { st.ang = v; redraw(); } });
    ctl.cons = ui.select({ label: 'Hệ số hậu quả của phần tử', value: st.cons, options: [['1.30', '1,30: padeye và chi tiết nối'], ['1.15', '1,15: phần tử nối trực tiếp điểm nâng'], ['1.00', '1,00: phần tử khác']], onChange: function (v) { st.cons = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 1', function () {
      st = Object.assign({}, D); ['Wnet', 'rig', 'share', 'ang'].forEach(function (k) { ctl[k].set(st[k]); }); ['est', 'where', 'skew', 'cons'].forEach(function (k) { ctl[k].value = st[k]; }); redraw();
    }, 'btn secondary');
    var out = ui.readout([['wc', 'Trọng lượng tính toán W = W_net × dung sai'], ['shl', 'Tải móc tĩnh SHL = W + rigging'], ['daf', 'DAF (theo SHL và nơi nâng)'], ['dhl', 'Tải móc động DHL = SHL × DAF (so với sức cẩu)'],
      ['k', 'Hệ số tổng cho sling: DAF × 1,05 (CoG) × skew'], ['vd', 'Thành phần đứng thiết kế V_d'], ['fs', 'Lực sling thiết kế F_s = V_d / sin θ'], ['fe', 'Tải thiết kế cho phần tử đã chọn']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [0, 10, 10, 0], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 400,
      hint: 'Mỗi cột: lực tại padeye đang xét sau khi nhân thêm một hệ số (kN)', aria: 'Biểu đồ cột chuỗi hệ số nâng' });
    var cur = null;
    function calc() {
      var f = L5.factors({ Wnet: st.Wnet, est: st.est === 'est', rig: st.rig, where: st.where, cog: 1.05, skew: +st.skew, share: st.share, ang: st.ang });
      var s = Math.sin(st.ang * Math.PI / 180), F0 = f.Wc * O.g * st.share / s;
      f.cons = +st.cons; f.Fe = f.Fs * f.cons;
      f.bars = [['tĩnh', F0], ['× DAF', F0 * f.daf], ['× CoG', F0 * f.daf * 1.05], ['× skew', f.Fs], ['× hậu quả', f.Fe]];
      return f;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), b = cur.bars, mx = b[b.length - 1][1] * 1.15, n = b.length, w = 8.6 / n;
      M.line([0.6, 0.8], [9.8, 0.8], { color: C.muted, width: 1.2 });
      b.forEach(function (it, i) {
        var x0 = 0.9 + i * w, hgt = 8.2 * it[1] / mx, col = i === n - 1 ? C.red : i === 3 ? C.blue : C.orange, fill = i === n - 1 ? 'rgba(207,34,46,0.18)' : i === 3 ? C.fillBlue : C.fillOrange;
        M.poly([[x0, 0.8], [x0 + w * 0.7, 0.8], [x0 + w * 0.7, 0.8 + hgt], [x0, 0.8 + hgt]], { fill: fill, color: col, width: 1.5 });
        M.text([x0 + w * 0.35, 0.8 + hgt + 0.4], fmt(it[1], 0), { size: 12, color: col });
        M.text([x0 + w * 0.35, 0.35], it[0], { size: 12, color: C.muted });
      });
    }
    function redraw() {
      cur = calc();
      var f = cur;
      out('wc', fmt(f.Wc, 1) + ' t (× ' + fmt(f.gw, 2) + ')');
      out('shl', fmt(f.SHL, 1) + ' t = ' + fmt(f.SHL * O.g, 0) + ' kN');
      out('daf', fmt(f.daf, 2));
      out('dhl', fmt(f.DHL, 1) + ' t = ' + fmt(f.DHL * O.g, 0) + ' kN');
      out('k', fmt(f.kTot, 4));
      out('vd', fmt(f.Vd, 1) + ' kN');
      out('fs', fmt(f.Fs, 1) + ' kN (dùng chọn sling, ma ní)');
      out('fe', fmt(f.Fe, 1) + ' kN (× ' + fmt(f.cons, 2) + ')');
      L5.view(ui, Bd, [0, 10, 10, 0], 0.62, 400, draw, false);
    }
    redraw();
    el.__debug = function () { return { Wc: cur.Wc, SHL: cur.SHL, daf: cur.daf, DHL: cur.DHL, kTot: cur.kTot, Vd: cur.Vd, Fs: cur.Fs, Fe: cur.Fe }; };
  });
})();
