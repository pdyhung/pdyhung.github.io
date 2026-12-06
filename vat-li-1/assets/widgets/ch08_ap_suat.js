/* ch08_ap_suat.js — Áp suất theo độ sâu: P = P0 + ρ g h. Ba dạng bình, điểm đo kéo được. */
(function () {
  'use strict';
  var G = 9.8, ATM = 101300;
  var LIQ = [['nuoc', 'Nước (1000 kg/m³)', 1000], ['bien', 'Nước biển (1025 kg/m³)', 1025], ['dau', 'Dầu hỏa (800 kg/m³)', 800], ['hg', 'Thủy ngân (13600 kg/m³)', 13600]];
  function rho(k) { for (var i = 0; i < LIQ.length; i++) if (LIQ[i][0] === k) return LIQ[i][2]; return 1000; }
  var f = function (x, d) { return GeoWidget.fmt(x, d); };
  GeoWidget.register('ch08_ap_suat', function (ui, el) {
    var D0 = { liq: 'nuoc', H: 4, h: 2, atm: true, shape: 'tru' };
    var st = { liq: D0.liq, H: D0.H, h: D0.h, atm: D0.atm, shape: D0.shape };
    var sl = ui.select({ label: 'Chất lỏng', value: st.liq, options: LIQ.map(function (l) { return [l[0], l[1]]; }), onChange: function (v) { st.liq = v; refresh(); } });
    var ss = ui.select({ label: 'Hình dạng bình', value: st.shape, options: [['tru', 'Bình trụ'], ['phe', 'Bình phễu (đáy rộng)'], ['thong', 'Ba nhánh thông nhau']], onChange: function (v) { st.shape = v; if (B) B.build(draw); refresh(); } });
    var sH = ui.slider({ label: 'Độ cao cột chất lỏng H', min: 1.5, max: 7, step: 0.1, value: st.H, decimals: 1, unit: 'm', onInput: function (v) { st.H = v; if (st.h > v) { st.h = v; sh.set(v); } if (B) B.build(draw); refresh(); } });
    var sh = ui.slider({ label: 'Độ sâu điểm đo h', min: 0, max: 7, step: 0.1, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = Math.min(v, st.H); if (v > st.H) sh.set(st.H); refresh(); } });
    var ck = ui.checkbox('Mặt thoáng chịu áp suất khí quyển P₀ = 101300 Pa', st.atm, function (v) { st.atm = v; if (B) B.build(draw); refresh(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.liq = D0.liq; st.H = D0.H; st.h = D0.h; st.atm = D0.atm; st.shape = D0.shape; sl.value = D0.liq; ss.value = D0.shape; ck.checked = true; sH.set(D0.H); sh.set(D0.h); if (B) B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['rho', 'Khối lượng riêng ρ'], ['pg', 'Áp suất kế (gauge) ρgh'], ['pa', 'Áp suất tuyệt đối P'], ['atm', 'P theo atm'], ['mm', 'P theo mmHg'], ['bot', 'Áp suất tuyệt đối ở đáy'], ['note', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 9.8, 12.5, -1.2], keepAspect: false, ratio: 0.8, maxH: 440, aria: 'Bình chứa chất lỏng với điểm đo ở độ sâu h', hint: 'Kéo chấm đỏ lên xuống hoặc đổi ô số · cùng độ sâu thì cùng áp suất' });
    function P0() { return st.atm ? ATM : 0; }
    function px() { return st.shape === 'phe' ? 4.5 : st.shape === 'thong' ? 4.45 : 4.5; }
    function refresh() {
      var r = rho(st.liq), pg = r * G * st.h, pa = P0() + pg, bot = P0() + r * G * st.H;
      out('rho', f(r, 0) + ' kg/m³'); out('pg', f(pg, 0) + ' Pa'); out('pa', f(pa, 0) + ' Pa'); out('atm', f(pa / ATM, 3) + ' atm');
      out('mm', f(pa / ATM * 760, 1) + ' mmHg'); out('bot', f(bot, 0) + ' Pa');
      out('note', st.atm ? 'P = P₀ + ρgh; áp suất kế chỉ ρgh' : 'bỏ P₀: P chỉ còn ρgh (bình chân không phía trên)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var H = st.H, ext = 0.7;
      var liqPoly = [];
      if (st.shape === 'tru') liqPoly = [[[2, 0], [7, 0], [7, H], [2, H]]];
      else if (st.shape === 'phe') liqPoly = [[[0.5, 0], [8.5, 0], [6, H], [3, H]]];
      else liqPoly = [[[0.3, 0], [8.7, 0], [8.7, 0.8], [0.3, 0.8]], [[0.3, 0], [1.7, 0], [1.7, H], [0.3, H]], [[3.2, 0], [5.7, 0], [5.7, H], [3.2, H]], [[7.3, 0], [8.7, 0], [8.7, H], [7.3, H]]];
      liqPoly.forEach(function (p) { board.create('polygon', p, { vertices: { visible: false }, fillColor: C.fillBlue, borders: { strokeWidth: 0 }, fixed: true, highlight: false }); });
      var wall = { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false };
      if (st.shape === 'tru') {
        board.create('curve', [[2, 2, 7, 7], [H + ext, 0, 0, H + ext]], wall);
      } else if (st.shape === 'phe') {
        var e = 1 + ext / H;
        board.create('curve', [[0.5 + 2.5 * e, 0.5, 8.5, 8.5 - 2.5 * e], [H * e, 0, 0, H * e]], wall);
      } else {
        board.create('curve', [[0.3, 0.3, 8.7, 8.7], [H + ext, 0, 0, H + ext]], wall);
        board.create('curve', [[1.7, 1.7, 3.2, 3.2], [H + ext, 0.8, 0.8, H + ext]], wall);
        board.create('curve', [[5.7, 5.7, 7.3, 7.3], [H + ext, 0.8, 0.8, H + ext]], wall);
      }
      board.create('segment', [[-0.2, H], [9, H]], { strokeColor: C.blue, strokeWidth: 1, dash: 2, fixed: true, highlight: false });
      board.create('text', [9.2, H, 'mặt thoáng'], { fontSize: 12, color: C.blue, anchorY: 'middle', fixed: true });
      var yy = function () { return st.H - st.h; };
      board.create('segment', [[-0.2, yy], [9, yy]], { strokeColor: C.red, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
      board.create('text', [9.2, yy, function () { return 'h = ' + f(st.h, 1) + ' m'; }], { fontSize: 13, color: C.red, anchorY: 'middle', fixed: true });
      var pt = board.create('point', [px(), yy], { name: '', size: 7, color: C.red, fillColor: C.red, strokeColor: C.red });
      pt.on('drag', function () { var h = Math.max(0, Math.min(st.H, st.H - pt.Y())); st.h = Math.round(h * 10) / 10; pt.moveTo([px(), st.H - st.h]); sh.set(st.h); refresh(); });
      if (st.atm) {
        [2.5, 4.5, 6.5].forEach(function (x) { board.create('arrow', [[x, H + 1.5], [x, H + 0.8]], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false }); });
        board.create('text', [9.2, H + 1.2, 'P₀ (khí quyển)'], { fontSize: 12, color: C.purple, anchorY: 'middle', fixed: true });
      }
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { var r = rho(st.liq); return { liq: st.liq, H: st.H, h: st.h, rho: r, pg: r * G * st.h, pa: P0() + r * G * st.h, atm: st.atm, shape: st.shape }; };
  });
})();
