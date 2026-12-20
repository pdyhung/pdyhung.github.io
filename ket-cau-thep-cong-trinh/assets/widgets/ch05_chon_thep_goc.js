/* ch05 bài 4: chọn và kiểm tra thép góc chịu nén của tháp — λ theo i_v hoặc i_x, hệ số φ(λ̄), ứng suất, độ mảnh giới hạn */
(function () {
  'use strict';
  GeoWidget.register('ch05_chon_thep_goc', function (ui, el) {
    var L5 = GeoWidget.ch05, fmt = GeoWidget.fmt, E = 2.1e5;
    var ANG = L5.ANGLES.map(function (a) { return L5.angle(a[0], a[1]); });
    var ROLE = { canh: { t: 'Thanh cánh (γc = 1; [λ] = 120)', gc: 1, lim: 120 }, bung: { t: 'Thanh bụng chính, liên kết một cánh (γc = 0,75; [λ] = 150)', gc: 0.75, lim: 150 }, phu: { t: 'Thanh phụ (γc = 0,75; [λ] = 200)', gc: 0.75, lim: 200 } };
    var D = { a: 6, role: 'canh', ax: 'v', N: 250.5, l: 2.5, mu: 1, f: 210 };
    var st = Object.assign({}, D), S = {};
    var sA = ui.select({ label: 'Thép góc đều cạnh', value: String(st.a), options: ANG.map(function (a, i) { return [String(i), a.name + ' (A = ' + fmt(a.A, 2) + ' cm², i_v = ' + fmt(a.iv, 2) + ' cm)']; }), onChange: function (v) { st.a = +v; redraw(); } });
    var sR = ui.select({ label: 'Vai trò thanh (giá trị minh họa)', value: st.role, options: Object.keys(ROLE).map(function (k) { return [k, ROLE[k].t]; }), onChange: function (v) { st.role = v; redraw(); } });
    var sX = ui.select({ label: 'Trục mất ổn định', value: st.ax, options: [['v', 'trục nhỏ nhất v (i_v)'], ['x', 'trục song song cánh (i_x)']], onChange: function (v) { st.ax = v; redraw(); } });
    var sF = ui.select({ label: 'Thép', value: String(st.f), options: [['210', 'CCT34, f = 210 MPa'], ['230', 'CCT38, f = 230 MPa']], onChange: function (v) { st.f = +v; redraw(); } });
    S.N = ui.slider({ label: 'Lực nén tính toán N', min: 5, max: 600, step: 0.5, value: st.N, decimals: 1, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    S.l = ui.slider({ label: 'Chiều dài hình học l (giữa hai điểm giữ)', min: 0.5, max: 8, step: 0.01, value: st.l, decimals: 2, unit: 'm', onInput: function (v) { st.l = v; redraw(); } });
    S.mu = ui.slider({ label: 'Hệ số chiều dài tính toán μ', min: 0.5, max: 1, step: 0.05, value: st.mu, decimals: 2, onInput: function (v) { st.mu = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sA.value = String(st.a); sR.value = st.role; sX.value = st.ax; sF.value = String(st.f); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); redraw(); }, 'btn secondary');
    ui.button(row, 'Chọn cỡ nhẹ nhất đạt', function () { var k = best(); if (k >= 0) { st.a = k; sA.value = String(k); redraw(); } }, 'btn');
    var out = ui.readout([['lam', 'Độ mảnh λ = μl/i'], ['lb', 'Độ mảnh quy ước λ̄ = λ√(f/E)'], ['phi', 'Hệ số uốn dọc φ'], ['sig', 'Ứng suất N/(φA) so với γc·f'], ['kq', 'Kết luận'], ['best', 'Cỡ nhẹ nhất trong danh sách đạt cả hai điều kiện']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.7, 1.12, 7.4, -0.17], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 440,
      hint: 'Đường cong φ(λ̄) của thép f = 210 MPa (đậm) và 230 MPa (mờ) · Chấm đỏ: thanh đang xét · Vùng xám: λ vượt độ mảnh giới hạn', aria: 'Đồ thị hệ số uốn dọc theo độ mảnh quy ước' });
    var cur = null;
    function check(a, s) {
      var i = s.ax === 'v' ? a.iv : a.ix, lam = s.mu * s.l * 100 / i, lb = lam * Math.sqrt(s.f / E), ph = L5.phi(lb, s.f / E), R = ROLE[s.role];
      var sig = s.N * 10 / (ph * a.A), lim = R.gc * s.f;   // kN/cm² → MPa: ×10
      return { i: i, lam: lam, lb: lb, phi: ph, sig: sig, lim: lim, okL: lam <= R.lim, okS: sig <= lim, R: R };
    }
    function best() {
      var k = -1;
      ANG.forEach(function (a, j) { var c = check(a, st); if (c.okL && c.okS && (k < 0 || a.m < ANG[k].m)) k = j; });
      return k;
    }
    function draw(board, C) {
      var c = cur, M = GeoWidget.mech(board, C), fE = st.f / E;
      M.line([0, 0], [7, 0], { color: C.text, width: 1.5 }); M.line([0, 0], [0, 1.05], { color: C.text, width: 1.5 });
      for (var x = 1; x <= 7; x++) { M.line([x, 0], [x, -0.02], { color: C.muted, width: 1 }); M.text([x, -0.06], String(x), { color: C.muted, size: 11 }); }
      for (var y = 0.2; y <= 1.001; y += 0.2) { M.line([0, y], [7, y], { color: C.border, width: 0.8, dash: 2 }); M.text([-0.2, y], fmt(y, 1), { color: C.muted, size: 11, ax: 'right' }); }
      M.text([6.9, -0.12], 'λ̄', { size: 14, ax: 'right' }); M.text([0.15, 1.08], 'φ', { size: 14, ax: 'left' });
      var limLb = c.R.lim * Math.sqrt(fE);
      if (limLb < 7) M.poly([[limLb, 0], [7, 0], [7, 1.0], [limLb, 1.0]], { fill: C.dark ? 'rgba(160,160,160,0.18)' : 'rgba(120,120,120,0.12)', color: C.border, width: 0.5 });
      if (limLb < 7) M.text([Math.min(limLb + 0.08, 6.2), 0.93], '[λ] = ' + c.R.lim, { color: C.muted, size: 12, ax: 'left' });
      [[210, 3, C.blue], [230, 1.5, C.purple]].forEach(function (q) {
        var e = q[0] / E, xs = [], ys = [];
        for (var t = 0.02; t <= 7.0001; t += 0.05) { xs.push(t); ys.push(L5.phi(t, e)); }
        board.create('curve', [xs, ys], { strokeColor: q[2], strokeWidth: q[0] === st.f ? q[1] + 0.5 : 1.2, strokeOpacity: q[0] === st.f ? 1 : 0.45, fixed: true, highlight: false });
      });
      var lbp = Math.min(c.lb, 7);
      M.line([lbp, 0], [lbp, c.phi], { color: C.red, width: 1.2, dash: 2 }); M.line([0, c.phi], [lbp, c.phi], { color: C.red, width: 1.2, dash: 2 });
      M.dot([lbp, c.phi], { size: 4, color: C.red });
      M.text([lbp + 0.12, c.phi + 0.06], ANG[st.a].name + ': λ = ' + fmt(c.lam, 1) + ', φ = ' + fmt(c.phi, 3), { color: C.red, size: 12, ax: 'left' });
    }
    function redraw() {
      var a = ANG[st.a]; cur = check(a, st);
      out('lam', fmt(st.mu, 2) + '·' + fmt(st.l * 100, 0) + '/' + fmt(cur.i, 2) + ' = ' + fmt(cur.lam, 1) + (cur.okL ? ' ≤ ' : ' > ') + cur.R.lim + (cur.okL ? ' ✓' : ' ✗'));
      out('lb', fmt(cur.lb, 3));
      out('phi', fmt(cur.phi, 3) + (cur.lb <= 2.5 ? ' (công thức đoạn λ̄ ≤ 2,5)' : cur.lb <= 4.5 ? ' (đoạn 2,5 < λ̄ ≤ 4,5)' : ' (đoạn λ̄ > 4,5)'));
      out('sig', fmt(st.N, 1) + '·10/(' + fmt(cur.phi, 3) + '·' + fmt(a.A, 2) + ') = ' + fmt(cur.sig, 1) + ' MPa ' + (cur.okS ? '≤ ' : '> ') + fmt(cur.lim, 1) + ' MPa (sử dụng ' + fmt(cur.sig / cur.lim * 100, 0) + ' %)');
      out('kq', cur.okL && cur.okS ? 'Đạt ✓' : !cur.okL && !cur.okS ? 'Không đạt: quá mảnh và quá ứng suất' : !cur.okL ? 'Không đạt: quá mảnh (độ mảnh khống chế)' : 'Không đạt: quá ứng suất');
      var k = best();
      out('best', k >= 0 ? ANG[k].name + ' (' + fmt(ANG[k].m, 2) + ' kg/m)' : 'không có cỡ nào trong danh sách đạt: giảm chiều dài tính toán bằng thanh phụ');
      B && B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, c: cur, best: best() }; };
  });
})();
