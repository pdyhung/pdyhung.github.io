/* ch05 bài 5: chọn và kiểm tra tiết diện các thanh của dàn mẫu (hai thép góc ghép, bản mã dày tg).
   Lực thiết kế: bao của ba trường hợp (tĩnh tải 1,6 kN/m² + hoạt tải 0,4 kN/m² cả nhịp / nửa trái / nửa phải), giải bằng GeoWidget.Frame.solve. */
(function () {
  'use strict';
  GeoWidget.register('ch05_chon_thanh', function (ui, el) {
    var L5 = GeoWidget.ch05, S = GeoWidget.Steel, fmt = GeoWidget.fmt;
    // tên, loại (canh|dau|bung), l_y/l, tiết diện đề xuất [kiểu, B, b, t], γc gợi ý
    var MEM = [
      ['T3', 'T4', 'canh', 1, ['deu', 90, 90, 7], 1, 'Cánh trên T3–T4'],
      ['T1', 'T2', 'canh', 1, ['deu', 90, 90, 7], 1, 'Cánh trên T1–T2'],
      ['B2', 'B4', 'canh', 2, ['deu', 70, 70, 5], 1, 'Cánh dưới B2–B4 (l_y = 12 m)'],
      ['B0', 'B2', 'canh', 2, ['deu', 70, 70, 5], 1, 'Cánh dưới B0–B2 (l_y = 12 m)'],
      ['T1', 'B0', 'dau', 1, ['dai', 125, 80, 7], 1, 'Xiên đầu dàn T1–B0'],
      ['T1', 'B2', 'bung', 1, ['deu', 50, 50, 5], 1, 'Xiên T1–B2'],
      ['T3', 'B2', 'bung', 1, ['deu', 75, 75, 5], 0.8, 'Xiên T3–B2'],
      ['T3', 'B4', 'bung', 1, ['deu', 75, 75, 5], 0.8, 'Xiên T3–B4'],
      ['B0', 'T0', 'dau', 1, ['deu', 63, 63, 5], 1, 'Đứng đầu dàn B0–T0'],
      ['B2', 'T2', 'bung', 1, ['deu', 50, 50, 5], 0.8, 'Đứng B2–T2'],
      ['B4', 'T4', 'bung', 1, ['deu', 50, 50, 5], 1, 'Đứng đỉnh B4–T4']
    ];
    var t = L5.mau();
    var cases = [L5.loads(t, 12), L5.loads(t, 9.6).concat(L5.loads(t, 2.4, 0, 12)), L5.loads(t, 9.6).concat(L5.loads(t, 2.4, 12, 24))].map(function (ld) {
      var acc = {}; ld.forEach(function (l) { acc[l.n] = (acc[l.n] || 0) + l.Fy; });
      return GeoWidget.Frame.solve(L5.model(t, Object.keys(acc).map(function (n) { return { n: +n, Fy: acc[n] }; })));
    });
    var st = { m: 4, kind: 'dai', B: 125, b: 80, t: 7, tg: 10, gr: 'CCT38', gc: 1 }, ctl = {};
    ctl.m = ui.select({ label: 'Thanh của dàn mẫu', value: String(st.m), options: MEM.map(function (q, i) { return [String(i), q[6]]; }), onChange: function (v) { pick(+v); } });
    ctl.kind = ui.select({ label: 'Kiểu ghép', value: st.kind, options: [['deu', 'Hai góc đều cạnh'], ['ngan', 'Không đều cạnh, ghép cạnh ngắn'], ['dai', 'Không đều cạnh, ghép cạnh dài']], onChange: function (v) { st.kind = v; redraw(); } });
    ctl.B = ui.slider({ label: 'Cạnh dài B (đều cạnh: cạnh b)', min: 40, max: 160, step: 1, value: st.B, unit: 'mm', onInput: function (v) { st.B = v; redraw(); } });
    ctl.b = ui.slider({ label: 'Cạnh ngắn (không đều cạnh)', min: 25, max: 100, step: 1, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày t', min: 4, max: 14, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.tg = ui.slider({ label: 'Bản mã', min: 6, max: 16, step: 1, value: st.tg, unit: 'mm', onInput: function (v) { st.tg = v; redraw(); } });
    ctl.gr = ui.select({ label: 'Mác thép', value: st.gr, options: S.GRADES.map(function (g) { return [g, g]; }), onChange: function (v) { st.gr = v; redraw(); } });
    ctl.gc = ui.select({ label: 'Hệ số điều kiện làm việc γ_c', value: String(st.gc), options: [['1', '1,0'], ['0.95', '0,95'], ['0.8', '0,8 (bụng nén chữ T, λ ≥ 60)']], onChange: function (v) { st.gc = +v; redraw(); } });
    var out = ui.readout([['N', 'N kéo lớn nhất ; N nén lớn nhất'], ['l', 'l ; l_x ; l_y'], ['A', 'A ; i_x ; i_y'], ['lam', 'λ_x ; λ_y ; [λ]'], ['phi', 'φ (theo λ_max)'], ['c', 'Nén: N / (φ A f γ_c)'], ['k', 'Kéo: N / (A_n f γ_c)'], ['bd', 'Khoảng cách bản đệm lớn nhất'], ['kl', 'Kết luận']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-15, 1.15, 210, -0.18], axis: false, grid: false, keepAspect: false, ratio: 0.55, maxH: 380,
      hint: 'Đường cong φ(λ) của mác thép đã chọn · Chấm xanh: λ_x · Chấm cam: λ_y · Vạch đỏ: độ mảnh giới hạn', aria: 'Đường cong hệ số uốn dọc và độ mảnh của thanh' });
    var cur = null;
    function pick(i) {
      st.m = i; var q = MEM[i], s = q[4];
      st.kind = s[0]; st.B = s[1]; st.b = s[2]; st.t = s[3]; st.gc = q[5];
      ctl.kind.value = st.kind; ctl.gc.value = String(st.gc); ['B', 'b', 't'].forEach(function (k) { ctl[k].set(st[k]); });
      redraw();
    }
    function calc() {
      var q = MEM[st.m], mi = L5.find(t, q[0], q[1]), l = L5.len(t, mi) * 1000;
      var Ns = cases.map(function (r) { return r.mem[mi].N(0); }), Nt = Math.max(0, Math.max.apply(null, Ns)), Nc = Math.min(0, Math.min.apply(null, Ns));
      var lx = q[2] === 'bung' ? 0.8 * l : l, ly = q[3] * l, lim = Nc < -1e-6 ? (q[2] === 'bung' ? 150 : 120) : 400;
      var bb = st.kind === 'deu' ? st.B : Math.min(st.b, st.B), s = L5.twoL(st.kind, st.B, bb, st.t, st.tg), g = S.grade(st.gr, st.t);
      var lax = lx / s.ix, lay = ly / s.iy, lam = Math.max(lax, lay), phi = S.phi(lam, g.f);
      var uc = Nc < 0 ? -Nc * 1e3 / (phi * s.A * g.f * st.gc) : 0, ut = Nt > 0 ? Nt * 1e3 / (s.A * g.f * st.gc) : 0;
      var i1 = s.one.iy;   // bán kính quán tính của một góc đối với trục song song với bản đệm
      return { q: q, l: l, Nt: Nt, Nc: Nc, lx: lx, ly: ly, lim: lim, s: s, g: g, lax: lax, lay: lay, lam: lam, phi: phi, uc: uc, ut: ut, i1: i1 };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), f = cur.g.f, xs = [], ys = [];
      for (var l = 1; l <= 200; l += 1) { xs.push(l); ys.push(S.phi(l, f)); }
      M.line([0, 0], [205, 0], { color: C.muted, width: 1 }); M.line([0, 0], [0, 1.08], { color: C.muted, width: 1 });
      for (var k = 0; k <= 200; k += 40) M.text([k, -0.07], String(k), { size: 11, color: C.muted });
      [0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (v) { M.text([-8, v], fmt(v, 1), { size: 11, color: C.muted }); M.line([0, v], [200, v], { color: C.border, width: 0.6, dash: 2 }); });
      M.text([196, -0.13], 'λ', { size: 13, color: C.muted }); M.text([10, 1.1], 'φ', { size: 13, color: C.muted });
      board.create('curve', [xs, ys], { strokeColor: C.text, strokeWidth: 2, fixed: true, highlight: false });
      M.line([cur.lim > 200 ? 200 : cur.lim, 0], [cur.lim > 200 ? 200 : cur.lim, 1.0], { color: C.red, width: 1.5, dash: 3 });
      if (cur.lim <= 200) M.text([cur.lim + 4, 0.95], '[λ] = ' + cur.lim, { size: 12, color: C.red, ax: 'left' });
      [[cur.lax, C.blue, 'λ_x'], [cur.lay, C.orange, 'λ_y']].forEach(function (p) {
        var x = Math.min(p[0], 200), y = S.phi(Math.max(p[0], 1), f);
        M.dot([x, y], { size: 4, color: p[1] }); M.text([x, y + 0.08], p[2] + ' = ' + fmt(p[0], 1), { size: 12, color: p[1] });
      });
    }
    function redraw() {
      cur = calc();
      var c = cur, okL = c.lam <= c.lim, okC = c.Nc >= 0 || c.uc <= 1, okT = c.Nt <= 0 || c.ut <= 1;
      out('N', fmt(c.Nt, 2) + ' kN ; ' + fmt(c.Nc, 2) + ' kN');
      out('l', fmt(c.l / 1000, 3) + ' m ; ' + fmt(c.lx / 1000, 3) + ' m ; ' + fmt(c.ly / 1000, 3) + ' m');
      out('A', fmt(c.s.A / 100, 2) + ' cm² ; ' + fmt(c.s.ix / 10, 2) + ' cm ; ' + fmt(c.s.iy / 10, 2) + ' cm');
      out('lam', fmt(c.lax, 1) + ' ; ' + fmt(c.lay, 1) + ' ; ' + c.lim + (okL ? ' ✓' : ' ✗'));
      out('phi', fmt(c.phi, 3) + ' (f = ' + c.g.f + ' MPa)');
      out('c', c.Nc < 0 ? fmt(c.uc, 3) + (c.uc <= 1 ? ' ✓' : ' ✗') : 'thanh không chịu nén');
      out('k', c.Nt > 0 ? fmt(c.ut, 3) + (c.ut <= 1 ? ' ✓' : ' ✗') + ' (liên kết hàn: A_n = A)' : 'thanh không chịu kéo');
      out('bd', (c.Nc < 0 ? '40' : '80') + ' i₁ = ' + fmt((c.Nc < 0 ? 40 : 80) * c.i1, 0) + ' mm (i₁ = ' + fmt(c.i1 / 10, 2) + ' cm)');
      out('kl', okL && okC && okT ? 'Đạt ✓' : 'Không đạt ✗' + (!okL ? ' (độ mảnh)' : ''));
      Bd.build(draw);
    }
    pick(4);
    el.__debug = function () { return { m: MEM[st.m][6], Nt: cur.Nt, Nc: cur.Nc, A: cur.s.A, lax: cur.lax, lay: cur.lay, phi: cur.phi, uc: cur.uc, ut: cur.ut }; };
  });
})();
