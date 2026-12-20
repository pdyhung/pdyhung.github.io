/* ch02 bài 10: liên kết đinh tán. Thân đinh sau khi tán lấp đầy lỗ nên tính theo đường kính lỗ d0.
   [N]_vđ = f_vđ π d0²/4 n_v ; [N]_cđ = f_cđ d0 Σt ; số đinh n = N / (γ_c [N]_min).
   f_vđ, f_cđ là GIÁ TRỊ MINH HỌA (thanh trượt), khi thiết kế tra bảng cường độ đinh tán của tiêu chuẩn.
   Chiều dài thân đinh đầu tròn theo công thức kinh nghiệm thông dụng l ≈ 1,12 Σt_tập + 1,4 d. */
(function () {
  'use strict';
  GeoWidget.register('ch02_dinh_tan', function (ui, el) {
    var L = GeoWidget.ch02, fmt = GeoWidget.fmt;
    var D = { d: 20, d0: 21, nv: 2, tm: 14, tc: 8, fv: 180, fc: 400, N: 500, head: 'tron' };
    var st = Object.assign({}, D), ctl = {};
    ctl.d = ui.slider({ label: 'Đường kính đinh trước khi tán d', min: 12, max: 30, step: 1, value: st.d, unit: 'mm', onInput: function (v) { st.d = v; st.d0 = v + 1; ctl.d0.set(st.d0); redraw(); } });
    ctl.d0 = ui.slider({ label: 'Đường kính lỗ d₀', min: 13, max: 32, step: 0.5, value: st.d0, decimals: 1, unit: 'mm', onInput: function (v) { st.d0 = v; redraw(); } });
    var sN = ui.select({ label: 'Sơ đồ', value: String(st.nv), options: [['1', 'Ghép chồng hai bản: 1 mặt cắt'], ['2', 'Bản giữa và hai bản ghép: 2 mặt cắt']], onChange: function (v) { st.nv = +v; redraw(); } });
    ctl.tm = ui.slider({ label: 'Chiều dày bản chính (bản giữa)', min: 6, max: 30, step: 1, value: st.tm, unit: 'mm', onInput: function (v) { st.tm = v; redraw(); } });
    ctl.tc = ui.slider({ label: 'Chiều dày bản ghép / bản kia', min: 4, max: 20, step: 1, value: st.tc, unit: 'mm', onInput: function (v) { st.tc = v; redraw(); } });
    ctl.fv = ui.slider({ label: 'f_vđ chịu cắt (minh họa)', min: 120, max: 260, step: 5, value: st.fv, unit: 'MPa', onInput: function (v) { st.fv = v; redraw(); } });
    ctl.fc = ui.slider({ label: 'f_cđ ép mặt (minh họa)', min: 250, max: 550, step: 5, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực truyền qua mối nối N', min: 50, max: 1500, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    var sH = ui.select({ label: 'Kiểu đầu đinh', value: st.head, options: [['tron', 'Đầu tròn (hai phía)'], ['chim', 'Một đầu chìm (mặt phẳng)']], onChange: function (v) { st.head = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sN.value = String(st.nv); sH.value = st.head; redraw(); }, 'btn secondary');
    var out = ui.readout([['v', '[N]_vđ = f_vđ π d₀²/4 · n_v'], ['c', '[N]_cđ = f_cđ d₀ Σt'], ['m', '[N]_min'], ['n', 'Số đinh n = N/[N]_min'], ['g', 'Chiều dày tập bản và điều kiện Σ ≤ 5d'], ['l', 'Chiều dài thân đinh đầu tròn ≈ 1,12Σ + 1,4d']]);
    var B = GeoWidget.board2d(ui, { bbox: [-60, 50, 60, -50], axis: false, grid: false, ratio: 0.62, maxH: 420,
      hint: 'Mặt cắt dọc qua đinh tán · đỏ đứt: mặt cắt thân đinh · thân đinh lấp đầy lỗ d₀', aria: 'Liên kết đinh tán' });
    var r = {};
    function calc() {
      var A0 = Math.PI * st.d0 * st.d0 / 4, stmin = st.nv === 1 ? Math.min(st.tm, st.tc) : Math.min(st.tm, 2 * st.tc);
      var grip = st.nv === 1 ? st.tm + st.tc : st.tm + 2 * st.tc;
      var v = st.fv * A0 * st.nv / 1000, c = st.fc * st.d0 * stmin / 1000, mn = Math.min(v, c), nreq = st.N / mn;
      r = { A0: A0, stmin: stmin, grip: grip, v: v, c: c, mn: mn, gov: v <= c ? 'cắt' : 'ép mặt', nreq: nreq, n: Math.ceil(nreq - 1e-9), l: 1.12 * grip + 1.4 * st.d };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), d0 = st.d0, P = st.nv === 1 ? [st.tc, st.tm] : [st.tc, st.tm, st.tc], T = r.grip, y = T / 2, W = 55;
      P.forEach(function (t, i) {
        var mid = st.nv === 2 ? i === 1 : i === 1;
        M.poly([[mid ? -W : -W * 0.3, y - t], [mid ? W * 0.3 : W, y - t], [mid ? W * 0.3 : W, y], [mid ? -W : -W * 0.3, y]], { fill: mid ? C.fillOrange : C.fillBlue, color: C.text, width: 1.2 });
        y -= t;
      });
      M.poly([[-d0 / 2, -T / 2], [d0 / 2, -T / 2], [d0 / 2, T / 2], [-d0 / 2, T / 2]], { fill: C.bg, color: C.text, width: 1.5 });
      function dome(yb, s) { var pts = [], R = 0.85 * st.d, h = 0.65 * st.d; for (var k = 0; k <= 16; k++) { var a = Math.PI * k / 16; pts.push([R * Math.cos(a), yb + s * h * Math.sin(a)]); } return pts; }
      M.poly(dome(T / 2, 1), { fill: C.bg, color: C.text, width: 1.5 });
      if (st.head === 'tron') M.poly(dome(-T / 2, -1), { fill: C.bg, color: C.text, width: 1.5 });
      else { var hc = Math.min(0.5 * st.d, 0.8 * P[P.length - 1]); M.poly([[-0.85 * st.d, -T / 2], [0.85 * st.d, -T / 2], [d0 / 2, -T / 2 + hc], [-d0 / 2, -T / 2 + hc]], { fill: C.bg, color: C.text, width: 1.5 }); }
      var yy = T / 2;
      for (var i = 0; i < P.length - 1; i++) { yy -= P[i]; M.line([-d0 * 1.5, yy], [d0 * 1.5, yy], { color: C.red, width: 2.5, dash: 2 }); }
      M.dim([W + 3, T / 2], [W + 3, -T / 2], 'Σ = ' + fmt(T, 0), [8, 0], { ty: 0, tx: 16, size: 12 });
      M.text([0, T / 2 + 0.65 * st.d + 6], 'd₀ = ' + fmt(d0, 1), { color: C.text, size: 13 });
    }
    function redraw() {
      calc();
      out('v', fmt(r.v, 1) + ' kN'); out('c', fmt(r.c, 1) + ' kN (Σt = ' + r.stmin + ' mm)');
      out('m', fmt(r.mn, 1) + ' kN · ' + r.gov);
      out('n', fmt(r.nreq, 2) + ' → ' + r.n + ' đinh mỗi bên mối nối');
      out('g', fmt(r.grip, 0) + ' mm ' + (r.grip <= 5 * st.d ? '≤' : '>') + ' 5d = ' + 5 * st.d + ' mm ' + (r.grip <= 5 * st.d ? '✓' : '✗'));
      out('l', fmt(r.l, 1) + ' mm');
      L.view(ui, B, [-62, r.grip / 2 + 0.65 * st.d + 14, 90, -r.grip / 2 - 0.65 * st.d - 6], 0.62, 420, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
