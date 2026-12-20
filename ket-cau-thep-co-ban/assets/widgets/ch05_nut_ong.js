/* ch05 bài 7: dàn thép ống — nút chữ K hàn trực tiếp ống bụng vào ống cánh, kiểm tra cắt thủng thành ống cánh (mức khái niệm)
   và ổn định của ống bụng chịu nén. Đơn vị vẽ: mm. */
(function () {
  'use strict';
  GeoWidget.register('ch05_nut_ong', function (ui, el) {
    var S = GeoWidget.Steel, L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { D0: 168.3, t0: 6, d: 127, t: 5, th: 39.8, N: 196.8, l: 3.905, g: 30 };
    var st = Object.assign({}, D), ctl = {};
    ctl.D0 = ui.slider({ label: 'Ống cánh: đường kính D₀', min: 60, max: 273, step: 0.1, value: st.D0, decimals: 1, unit: 'mm', onInput: function (v) { st.D0 = v; redraw(); } });
    ctl.t0 = ui.slider({ label: 'Ống cánh: chiều dày t₀', min: 3, max: 12, step: 0.5, value: st.t0, decimals: 1, unit: 'mm', onInput: function (v) { st.t0 = v; redraw(); } });
    ctl.d = ui.slider({ label: 'Ống bụng: đường kính d', min: 30, max: 220, step: 0.1, value: st.d, decimals: 1, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Ống bụng: chiều dày t', min: 2, max: 10, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.th = ui.slider({ label: 'Góc ống bụng với ống cánh θ', min: 30, max: 90, step: 0.1, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực nén trong ống bụng N', min: 0, max: 600, step: 0.1, value: st.N, decimals: 1, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    ctl.l = ui.slider({ label: 'Chiều dài ống bụng l (lấy l₀ = l)', min: 1, max: 6, step: 0.005, value: st.l, decimals: 3, unit: 'm', onInput: function (v) { st.l = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Phương án ống của dàn mẫu', function () { st = Object.assign({}, D); Object.keys(D).forEach(function (k) { if (ctl[k]) ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['geo', 'β = d/D₀ ; D₀/t₀ ; t/t₀'], ['np', 'Cắt thủng: N_p = f_v t₀ π d (1+sinθ)/(2sin²θ)'], ['up', 'N / N_p'], ['br', 'Ống bụng: A ; i ; λ'], ['ub', 'Ổn định ống bụng N/(φ A f)'], ['cmp', 'So với 2L 125×80×7 (27,72 cm²)'], ['kl', 'Điều kiện hình học']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-450, 450, 450, -200], axis: false, grid: false, ratio: 0.7, maxH: 450,
      hint: 'Mặt đứng nút chữ K · Xanh: ống cánh · Xanh lá: ống bụng · Đỏ: giao tuyến (đường hàn) trên thành ống cánh', aria: 'Nút chữ K của dàn thép ống' });
    var g = S.grade('CCT38', 10), cur = null;
    function calc() {
      var s = Math.sin(st.th * Math.PI / 180), fv = 0.58 * g.f;
      var Np = fv * st.t0 * Math.PI * st.d * (1 + s) / (2 * s * s) / 1e3;
      var tb = S.tube(st.d, Math.min(st.t, st.d / 2 - 1)), lam = st.l * 1000 / tb.i, phi = S.phi(lam, g.f), ub = st.N * 1e3 / (phi * tb.A * g.f);
      var beta = st.d / st.D0, g0 = st.D0 / st.t0, rt = st.t / st.t0;
      var ok = beta >= 0.2 && beta <= 1 && g0 <= 50 && rt <= 1 && st.th >= 30;
      return { s: s, fv: fv, Np: Np, up: st.N / Np, tb: tb, lam: lam, phi: phi, ub: ub, beta: beta, g0: g0, rt: rt, ok: ok };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), R0 = st.D0 / 2, r = st.d / 2, th = st.th * Math.PI / 180, Lb = 340;
      // ống cánh nằm ngang, mép trên tại y = R0
      M.poly([[-430, R0], [430, R0], [430, -R0], [-430, -R0]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.line([-430, 0], [430, 0], { color: C.muted, width: 1, dash: 2 });
      // hai ống bụng đối xứng, chân cách nhau khe g trên mặt ống cánh; trục gặp nhau gần trục ống cánh
      [-1, 1].forEach(function (sg) {
        var dir = [sg * Math.cos(th), Math.sin(th)], n = [-dir[1], dir[0]];
        var half = r / Math.sin(th);                // nửa chiều dài vết giao tuyến dọc ống cánh
        var x0 = sg * (st.g / 2 + half);          // tâm vết giao tuyến trên mặt ống cánh
        var p0 = [x0, R0];
        var a = [p0[0] - n[0] * r, p0[1] - n[1] * r], b = [p0[0] + n[0] * r, p0[1] + n[1] * r];
        // điểm chân hai đường sinh trên mặt ống cánh (y = R0)
        var ta = (R0 - a[1]) / dir[1], tb2 = (R0 - b[1]) / dir[1];
        var A0 = [a[0] + dir[0] * ta, R0], B0 = [b[0] + dir[0] * tb2, R0];
        var A1 = [A0[0] + dir[0] * Lb, A0[1] + dir[1] * Lb], B1 = [B0[0] + dir[0] * Lb, B0[1] + dir[1] * Lb];
        M.poly([A0, A1, B1, B0], { fill: C.fillGreen, color: C.green, width: 1.5 });
        var c0 = [(A0[0] + B0[0]) / 2, R0], c1 = [c0[0] + dir[0] * (Lb + 50), c0[1] + dir[1] * (Lb + 50)];
        M.line([c0[0] - dir[0] * R0 / dir[1], 0], c1, { color: C.muted, width: 1, dash: 2 });
        // giao tuyến: elip trên mặt ống cánh (vẽ dẹt trong mặt đứng)
        var xs = [], ys = [];
        for (var k = 0; k <= 40; k++) { var q = Math.PI * k / 40; xs.push(c0[0] + half * Math.cos(q)); ys.push(R0 - 0.18 * r * Math.sin(q)); }
        board.create('curve', [xs, ys], { strokeColor: C.red, strokeWidth: 3, fixed: true, highlight: false });
        M.line([c0[0] - half, R0], [c0[0] + half, R0], { color: C.red, width: 3 });
        var lab = [c1[0] + dir[0] * 20, c1[1] + 20];
        M.text(lab, sg < 0 ? 'nén N' : 'kéo', { size: 12, color: sg < 0 ? C.blue : C.orange });
      });
      M.dim([-st.g / 2, R0], [st.g / 2, R0], 'g = ' + st.g, [0, -R0 - 60], { ty: -14 });
      M.text([0, -R0 - 115], 'ống cánh ' + fmt(st.D0, 1) + '×' + fmt(st.t0, 1) + ' ; ống bụng ' + fmt(st.d, 1) + '×' + fmt(st.t, 1) + ' ; θ = ' + fmt(st.th, 1) + '°', { size: 12 });
    }
    function redraw() {
      cur = calc();
      var c = cur;
      out('geo', fmt(c.beta, 2) + ' ; ' + fmt(c.g0, 1) + ' ; ' + fmt(c.rt, 2));
      out('np', fmt(c.Np, 0) + ' kN (f_v = ' + fmt(c.fv, 0) + ' MPa)');
      out('up', fmt(c.up, 2) + (c.up <= 1 ? ' ✓' : ' ✗'));
      out('br', fmt(c.tb.A / 100, 2) + ' cm² ; ' + fmt(c.tb.i / 10, 2) + ' cm ; ' + fmt(c.lam, 1) + (c.lam <= 120 ? '' : ' (> 120)'));
      out('ub', fmt(c.ub, 3) + (c.ub <= 1 && c.lam <= 120 ? ' ✓' : ' ✗') + ' (φ = ' + fmt(c.phi, 3) + ')');
      out('cmp', 'diện tích bằng ' + fmt(100 * c.tb.A / 2772, 0) + ' %');
      out('kl', c.ok ? 'trong phạm vi thường dùng ✓' : 'ngoài phạm vi (cần 0,2 ≤ β ≤ 1; D₀/t₀ ≤ 50; t ≤ t₀; θ ≥ 30°)');
      var R0 = st.D0 / 2, top = R0 + 360 * Math.sin(st.th * Math.PI / 180) + 90;
      L5.view(ui, Bd, [-460, top, 460, -R0 - 140], 0.7, 450, draw);
    }
    redraw();
    el.__debug = function () { return { Np: cur.Np, up: cur.up, lam: cur.lam, phi: cur.phi, ub: cur.ub, A: cur.tb.A }; };
  });
})();
