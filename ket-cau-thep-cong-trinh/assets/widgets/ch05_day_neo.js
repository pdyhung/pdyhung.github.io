/* ch05 bài 6: dây néo chịu trọng lượng bản thân — độ võng, môđun đàn hồi tương đương (Ernst), độ cứng ngang của gối dây theo lực căng ban đầu */
(function () {
  'use strict';
  GeoWidget.register('ch05_day_neo', function (ui, el) {
    var fmt = GeoWidget.fmt, L5 = GeoWidget.ch05, E = 1.6e8, gam = 85;   // kN/m² (1,6·10⁵ MPa), kN/m³ — giá trị minh họa
    var D = { h: 40, al: 50, A: 1.5, T: 20, n: 3 };
    var st = Object.assign({}, D), S = {};
    S.h = ui.slider({ label: 'Cao độ điểm treo dây h', min: 10, max: 80, step: 1, value: st.h, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    S.al = ui.slider({ label: 'Góc dây với mặt đất α', min: 35, max: 65, step: 1, value: st.al, unit: '°', onInput: function (v) { st.al = v; redraw(); } });
    S.A = ui.slider({ label: 'Diện tích kim loại của cáp A', min: 0.5, max: 4, step: 0.1, value: st.A, decimals: 1, unit: 'cm²', onInput: function (v) { st.A = v; redraw(); } });
    S.T = ui.slider({ label: 'Lực căng ban đầu T₀', min: 2, max: 60, step: 0.5, value: st.T, decimals: 1, unit: 'kN', onInput: function (v) { st.T = v; redraw(); } });
    S.n = ui.slider({ label: 'Số dây ở một tầng (đều quanh thân)', min: 3, max: 4, step: 1, value: st.n, onInput: function (v) { st.n = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'Hình học và trọng lượng dây'], ['f', 'Lực ngang H và độ võng giữa nhịp f = q_h l²/(8H)'], ['e', 'Môđun tương đương Eₜđ/E (Ernst)'], ['k', 'Độ cứng dọc một dây / ngang một dây'], ['K', 'Độ cứng ngang của gối dây (cả tầng)'], ['v', 'Thành phần đứng ép lên thân trụ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 9.6, 22.5, -1.6], axis: false, grid: false, ratio: 0.5, maxH: 420,
      hint: 'Trái: thân trụ và một dây néo, độ võng vẽ phóng đại · Phải: độ cứng ngang của một dây theo lực căng ban đầu (đường liền), so với dây không võng (nét đứt)', aria: 'Dây néo võng do trọng lượng và đồ thị độ cứng theo lực căng' });
    var cur = null;
    function calc(T) {
      var a = st.al * Math.PI / 180, l = st.h / Math.tan(a), L = st.h / Math.sin(a), Am = st.A * 1e-4, q = gam * Am;
      var H = T * Math.cos(a), f = q / Math.cos(a) * l * l / (8 * H);
      var r = 1 / (1 + Math.pow(q * l, 2) * E * Am / (12 * T * T * T));
      var ka = r * E * Am / L, kh = ka * Math.cos(a) * Math.cos(a), k0 = E * Am / L * Math.cos(a) * Math.cos(a);
      return { a: a, l: l, L: L, q: q, H: H, f: f, r: r, ka: ka, kh: kh, k0: k0, K: st.n / 2 * kh, Vv: st.n * T * Math.sin(a) };
    }
    function draw(board, C) {
      var c = cur, M = GeoWidget.mech(board, C), s = 8 / Math.max(st.h, c.l), x0 = 1;
      var top = [x0, st.h * s], anc = [x0 + c.l * s, 0];
      M.line([x0, 0], [x0, st.h * s + 0.6], { color: C.text, width: 4 });
      M.pin([x0, 0], 0.3);
      M.line([-0.3, 0], [x0 + c.l * s + 0.8, 0], { color: C.muted, width: 1.5 });
      var amp = Math.max(1, Math.min(200, Math.round(0.06 * c.L / c.f)));
      var xs = [], ys = [];
      for (var i = 0; i <= 60; i++) {
        var t = i / 60, x = t * c.l, sag = 4 * c.f * t * (1 - t) * amp;   // võng parabol theo phương đứng
        xs.push(x0 + x * s); ys.push((st.h - st.h * t - sag) * s);
      }
      board.create('curve', [xs, ys], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      M.line(top, anc, { color: C.border, width: 1, dash: 2 });
      M.dot(top, { size: 3 }); M.dot(anc, { size: 3, color: C.green });
      M.text([anc[0], -0.6], 'neo', { color: C.green, size: 12 });
      M.text([x0 + c.l * s * 0.55, (st.h * 0.45) * s + 0.5], 'võng ×' + amp, { color: C.orange, size: 12, ax: 'left' });
      M.text([x0 + 0.3, st.h * s + 0.5], 'h = ' + fmt(st.h, 0) + ' m', { size: 12, ax: 'left' });
      var ax = [], ay = []; for (var u = 0; u <= 20; u++) { var th = Math.PI - c.a * u / 20; ax.push(anc[0] + 0.9 * Math.cos(th)); ay.push(0.9 * Math.sin(th)); }
      board.create('curve', [ax, ay], { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false });
      M.text([anc[0] - 1.5, 0.35], 'α = ' + st.al + '°', { color: C.blue, size: 12, ax: 'right' });
      // đồ thị k_h theo T₀
      var gx = 12.5, gw = 9.3, gh = 7.6, Tm = 60, km = c.k0 * 1.08;
      function P(T, k) { return [gx + gw * T / Tm, gh * k / km]; }
      M.line(P(0, 0), P(Tm, 0), { color: C.text, width: 1.5 }); M.line(P(0, 0), [gx, gh + 0.4], { color: C.text, width: 1.5 });
      [0, 20, 40, 60].forEach(function (T) { var p = P(T, 0); M.line(p, [p[0], -0.12], { color: C.muted, width: 1 }); M.text([p[0], -0.5], String(T), { color: C.muted, size: 11 }); });
      M.text([gx + gw, -1.05], 'T₀ (kN)', { size: 12, ax: 'right' });
      M.text([gx + 0.2, gh + 0.75], 'k ngang một dây (kN/m)', { size: 12, ax: 'left' });
      var p0 = P(0, c.k0), p1 = P(Tm, c.k0);
      M.line(p0, p1, { color: C.muted, width: 1.2, dash: 3 });
      M.text([p1[0], p1[1] + 0.35], 'không võng: ' + fmt(c.k0, 0), { color: C.muted, size: 11, ax: 'right' });
      var X = [], Y = [];
      for (var T = 0.5; T <= Tm + 1e-9; T += 0.5) { var q = P(T, calc(T).kh); X.push(q[0]); Y.push(q[1]); }
      board.create('curve', [X, Y], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      var pc = P(st.T, c.kh);
      M.line([pc[0], 0], pc, { color: C.red, width: 1, dash: 2 });
      M.dot(pc, { size: 4, color: C.red });
      M.text([pc[0] + 0.25, pc[1] - 0.45], fmt(c.kh, 0) + ' kN/m', { color: C.red, size: 12, ax: 'left' });
    }
    function redraw() {
      cur = calc(st.T);
      var c = cur;
      out('g', 'l = ' + fmt(c.l, 2) + ' m ; L = ' + fmt(c.L, 2) + ' m ; q = γA = ' + fmt(c.q * 1000, 2) + ' N/m');
      out('f', 'H = T₀cosα = ' + fmt(c.H, 2) + ' kN ; f = ' + fmt(c.f, 3) + ' m (f/L = 1/' + fmt(c.L / c.f, 0) + ')');
      out('e', fmt(c.r, 3) + (c.r < 0.8 ? ' — dây chùng, độ cứng giảm mạnh' : ''));
      out('k', fmt(c.ka, 1) + ' kN/m ; ' + fmt(c.kh, 1) + ' kN/m (= k·cos²α)');
      out('K', 'K = (n/2)·k ngang = ' + fmt(c.K, 1) + ' kN/m');
      out('v', 'n·T₀·sinα = ' + fmt(c.Vv, 1) + ' kN (lực nén vào thân trụ do dây)');
      L5.view(ui, B, [-0.5, 9.6, 22.5, -1.6], 0.5, 420, draw);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
