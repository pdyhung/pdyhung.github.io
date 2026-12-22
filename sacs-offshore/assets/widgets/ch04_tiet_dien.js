/* ch04 bài 1: đặc trưng tiết diện ống tròn, kéo đúng tâm, cắt do lực cắt và do xoắn theo API RP 2A-WSD.
   Hình chuẩn hoá: bán kính ngoài vẽ bằng 1 (đơn vị bảng), thanh UC ở bên phải. */
(function () {
  'use strict';
  GeoWidget.register('ch04_tiet_dien', function (ui, el) {
    var O = GeoWidget.Off, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var D0 = { D: 610, t: 19, Fy: 345, N: 2500, V: 600, Mt: 150 };
    var st = Object.assign({}, D0), ctl = {};
    ctl.D = ui.slider({ label: 'Đường kính ngoài D', min: 100, max: 2500, step: 1, value: st.D, decimals: 0, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày t', min: 6, max: 80, step: 0.1, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var sFy = ui.select({ label: 'Thép', value: '345', options: [['345', 'API 2H Gr50 / S355: Fy = 345 MPa'], ['265', 'S275: Fy = 265 MPa']], onChange: function (v) { st.Fy = +v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực kéo N', min: 0, max: 15000, step: 10, value: st.N, decimals: 0, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    ctl.V = ui.slider({ label: 'Lực cắt V', min: 0, max: 5000, step: 10, value: st.V, decimals: 0, unit: 'kN', onInput: function (v) { st.V = v; redraw(); } });
    ctl.Mt = ui.slider({ label: 'Mômen xoắn Mt', min: 0, max: 3000, step: 5, value: st.Mt, decimals: 0, unit: 'kN·m', onInput: function (v) { st.Mt = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Ống 610×19 của ví dụ', function () { st = Object.assign({}, D0); ['D', 't', 'N', 'V', 'Mt'].forEach(function (k) { ctl[k].set(st[k]); }); sFy.value = '345'; redraw(); }, 'btn secondary');
    var out = ui.readout([['A', 'A ; m (khối lượng)'], ['I', 'I ; S = I/(D/2)'], ['r', 'r = √(I/A) ; D/t'], ['ft', 'Kéo: ft = N/A ; Ft = 0,6Fy'], ['fv', 'Cắt: fv = V/(0,5A) ; Fv = 0,4Fy'], ['fvt', 'Xoắn: fvt = Mt(D/2)/Ip'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 1.55, 3.7, -1.55], axis: false, grid: false, ratio: 0.62, maxH: 420,
      hint: 'Trái: tiết diện ống, mũi tên tím là ứng suất tiếp do V (lớn nhất ở hai thành bên). Phải: tỉ số sử dụng của kéo, cắt, xoắn.', aria: 'Tiết diện ống tròn và tỉ số sử dụng' });
    var cur;
    function calc() {
      var t = Math.min(st.t, st.D / 2 - 1), s = O.tube(st.D, t), Fy = st.Fy;
      var fa = st.N * 1e3 / s.A, fv = st.V * 1e3 / (0.5 * s.A), fvt = st.Mt * 1e6 * (st.D / 2) / s.J;
      var Ft = O.api.Ft(Fy), Fv = O.api.Fv(Fy);
      return { s: s, t: t, fa: fa, fv: fv, fvt: fvt, Ft: Ft, Fv: Fv, ut: fa / Ft, uv: fv / Fv, uvt: fvt / Fv };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), c = cur, tr = Math.max(c.t / (st.D / 2), 0.025);
      L4.tubeSection(M, board, C, 0, 0, 2, Math.min(tr, 0.98));
      M.line([-1.25, 0], [1.25, 0], { color: C.muted, width: 1, dash: 2 });
      M.line([0, -1.25], [0, 1.25], { color: C.muted, width: 1, dash: 2 });
      // ứng suất tiếp do lực cắt đứng V: tỉ lệ |cos φ| (φ đo từ trục ngang), chạy dọc thành ống
      if (st.V > 0) {
        for (var k = 0; k < 16; k++) {
          var ph = (k + 0.5) * 2 * Math.PI / 16, rm = 1 - tr / 2, mag = Math.abs(Math.cos(ph)) * 0.32;
          if (mag < 0.05) continue;
          var p = [rm * Math.cos(ph), rm * Math.sin(ph)], tg = [-Math.sin(ph), Math.cos(ph)];
          if (tg[1] > 0) tg = [-tg[0], -tg[1]];   // ứng suất tiếp cùng chiều V (hướng xuống) ở hai thành bên
          var a = [p[0] - tg[0] * mag / 2, p[1] - tg[1] * mag / 2], b = [p[0] + tg[0] * mag / 2, p[1] + tg[1] * mag / 2];
          M.force(a, b, null, { color: C.purple, width: 2 });
        }
        M.force([0, 0.75], [0, 0.2], 'V', { color: C.red, labelAt: [0.13, 0.62] });
      }
      M.dim([-1, -1], [1, -1], 'D = ' + fmt(st.D, 0) + ' mm', [0, -0.3], { ty: -0.12 });
      M.text([1.08, 0.86], 't = ' + fmt(c.t, 1), { size: 13, ax: 'left' });
      // thanh UC
      var x0 = 2.0, w = 0.32, base = -1.15, h = 2.2 / 1.2;   // 1,2 ứng với chiều cao 2,2
      M.line([1.75, base], [3.6, base], { color: C.muted, width: 1.2 });
      M.line([1.75, base + h], [3.6, base + h], { color: C.red, width: 1.2, dash: 2 });
      M.text([3.62, base + h], 'UC = 1', { size: 12, color: C.red, ax: 'left' });
      [['Kéo', c.ut], ['Cắt', c.uv], ['Xoắn', c.uvt]].forEach(function (b, i) {
        var x = x0 + i * 0.55, v = Math.min(b[1], 1.2);
        if (v > 0.002) M.poly([[x, base], [x + w, base], [x + w, base + v * h], [x, base + v * h]], { fill: L4.ucColor(C, b[1]), color: L4.ucColor(C, b[1]), width: 1, opacity: 0.8 });
        M.text([x + w / 2, base - 0.13], b[0], { size: 12 });
        M.text([x + w / 2, base + v * h + 0.12], fmt(b[1], 2), { size: 12 });
      });
    }
    function redraw() {
      cur = calc(); var c = cur, s = c.s;
      out('A', fmt(s.A, 0) + ' mm² ; ' + fmt(s.m, 1) + ' kg/m');
      out('I', fmt(s.I / 1e6, 1) + '·10⁶ mm⁴ ; ' + fmt(s.S / 1e3, 0) + '·10³ mm³');
      out('r', fmt(s.r, 1) + ' mm ; ' + fmt(s.D / c.t, 1));
      out('ft', fmt(c.fa, 1) + ' / ' + fmt(c.Ft, 0) + ' MPa → ' + L4.ucText(c.ut));
      out('fv', fmt(c.fv, 1) + ' / ' + fmt(c.Fv, 0) + ' MPa → ' + L4.ucText(c.uv));
      out('fvt', fmt(c.fvt, 1) + ' / ' + fmt(c.Fv, 0) + ' MPa → ' + L4.ucText(c.uvt));
      var mx = Math.max(c.ut, c.uv, c.uvt);
      out('kl', mx <= 1 ? 'đạt cả ba kiểm tra ✓ (lớn nhất ' + fmt(mx, 2) + ')' : '✗ không đạt (lớn nhất ' + fmt(mx, 2) + ')');
      L4.view(ui, B, [-1.5, 1.55, 3.85, -1.55], 0.62, 420, draw);
    }
    redraw();
    el.__debug = function () { return { A: cur.s.A, I: cur.s.I, r: cur.s.r, fa: cur.fa, ut: cur.ut, fv: cur.fv, uv: cur.uv, fvt: cur.fvt, uvt: cur.uvt }; };
  });
})();
