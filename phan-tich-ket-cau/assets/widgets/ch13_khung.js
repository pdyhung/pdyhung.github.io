(function () {
  'use strict';
  /* Bài 13.4 — Khung phẳng hai phần tử: phần tử 1 nghiêng từ ngàm A tới nút B, phần tử 2 nằm ngang từ B tới C.
     Hiện k' cục bộ, ma trận biến đổi T, k = Tᵀk'T (6×6, mã số), K_ff ghép, chuyển vị và lực đầu phần tử. */
  GeoWidget.register('ch13_khung', function (ui, el) {
    var X = GeoWidget.MX, f = GeoWidget.fmt, EI = 20000;
    var D = { a: 3, h: 4, L2: 6, EA: 2000000, Fx: 20, Fy: 0, w: 12, eC: 'fixed', show: '0', view: 'M' };
    var st = Object.assign({}, D), S = {};
    S.a = ui.slider({ label: 'Hình chiếu ngang của phần tử 1', min: -3, max: 6, step: 0.5, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    S.h = ui.slider({ label: 'Chiều cao nút B', min: 2, max: 6, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    S.L2 = ui.slider({ label: 'Chiều dài phần tử 2', min: 3, max: 10, step: 0.5, value: st.L2, decimals: 1, unit: 'm', onInput: function (v) { st.L2 = v; redraw(); } });
    S.EA = ui.slider({ label: 'EA (mọi phần tử)', min: 200000, max: 6000000, step: 200000, value: st.EA, decimals: 0, unit: 'kN', onInput: function (v) { st.EA = v; redraw(); } });
    S.Fx = ui.slider({ label: 'Lực ngang Fx tại B', min: -60, max: 60, step: 5, value: st.Fx, decimals: 0, unit: 'kN', onInput: function (v) { st.Fx = v; redraw(); } });
    S.Fy = ui.slider({ label: 'Lực đứng Fy tại B', min: -100, max: 100, step: 5, value: st.Fy, decimals: 0, unit: 'kN', onInput: function (v) { st.Fy = v; redraw(); } });
    S.w = ui.slider({ label: 'Tải đều trên phần tử 2', min: 0, max: 30, step: 1, value: st.w, decimals: 0, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var sC = ui.select({ label: 'Gối C', value: st.eC, options: [['fixed', 'Ngàm'], ['pin', 'Khớp cố định']], onChange: function (v) { st.eC = v; redraw(); } });
    var sel = ui.select({ label: 'Ma trận phần tử hiển thị', value: st.show, options: [['0', 'Phần tử 1 (A → B)'], ['1', 'Phần tử 2 (B → C)']], onChange: function (v) { st.show = v; redraw(); } });
    var sv = ui.select({ label: 'Hiển thị', value: st.view, options: [['M', 'Mômen uốn M'], ['N', 'Lực dọc N'], ['def', 'Hình dạng biến dạng']], onChange: function (v) { st.view = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); sC.value = st.eC; sel.value = st.show; sv.value = st.view; redraw(); }, 'btn secondary');
    var out = ui.readout([['d', 'Chuyển vị B (u ; v ; θ)'], ['n', 'Lực dọc phần tử 1'], ['st', 'Đối chiếu bộ giải']]);
    var panel = X.panel(ui), B = null, mod = null, res = null;
    function redraw() {
      var A = [0, 0], Bp = [st.a, st.h], Cp = [st.a + st.L2, st.h], pinC = st.eC === 'pin';
      /* mã số: B (u, v, θ) = 1, 2, 3; C θ = 4 nếu khớp; còn lại là bậc bị giữ */
      var nfree = pinC ? 4 : 3, cA = [nfree + 1, nfree + 2, nfree + 3], cB = [1, 2, 3], cC = pinC ? [nfree + 4, nfree + 5, 4] : [7, 8, 9];
      var nd = 9;
      var els = [[A, Bp, cA.concat(cB), 0], [Bp, Cp, cB.concat(cC), st.w]].map(function (e) {
        var dx = e[1][0] - e[0][0], dy = e[1][1] - e[0][1], L = Math.hypot(dx, dy), c = dx / L, s = dy / L;
        var kl = X.frameLocal(st.EA, EI, L), T = X.frameT(c, s), kg = X.mul(X.mul(X.T(T), kl), T);
        var w = e[3], qFl = [0, w * L / 2, w * L * L / 12, 0, w * L / 2, -w * L * L / 12];      // phần tử 2 nằm ngang: tải theo −y cục bộ
        return { L: L, c: c, s: s, kl: kl, T: T, k: kg, codes: e[2], qFl: qFl, qF: X.mv(X.T(T), qFl) };
      });
      var K = X.zeros(nd, nd), QF = [], i, j;
      for (i = 0; i < nd; i++) QF.push(0);
      els.forEach(function (o) { X.assemble(K, o.k, o.codes); o.codes.forEach(function (c, a) { QF[c - 1] += o.qF[a]; }); });
      var P = [st.Fx, st.Fy, 0, 0], Kff = [], rhs = [];
      for (i = 0; i < nfree; i++) { Kff.push(K[i].slice(0, nfree)); rhs.push(P[i] - QF[i]); }
      var Df = X.solve(Kff, rhs) || rhs.map(function () { return NaN; }), Dall = [];
      for (i = 0; i < nd; i++) Dall.push(i < nfree ? Df[i] : 0);
      els.forEach(function (o) { var d = o.codes.map(function (c) { return Dall[c - 1]; }); o.q = X.mv(o.kl, X.mv(o.T, d)).map(function (v, a) { return v + o.qFl[a]; }); });
      mod = { nodes: [A, Bp, Cp], members: [{ i: 0, j: 1 }, { i: 1, j: 2 }], supports: [{ n: 0, type: 'fixed', dir: [0, -1] }, pinC ? { n: 2, type: 'pin' } : { n: 2, type: 'fixed', dir: [1, 0] }],
        loads: [{ t: 'P', n: 1, Fx: st.Fx, Fy: st.Fy }].concat(st.w ? [{ t: 'wg', m: 1, w: st.w }] : []), EI: EI, EA: st.EA };
      res = GeoWidget.Frame.solve(mod);
      var ok = res.ok && els.every(function (o, m) { return o.q.every(function (v, a) { return Math.abs(v - res.mem[m].f[a]) < 0.01; }); });
      out('d', f(Df[0] * 1000, 3) + ' mm ; ' + f(Df[1] * 1000, 3) + ' mm ; ' + f(Df[2] * 1000, 3) + '‰');
      out('n', f(-els[0].q[0], 2) + ' kN ' + (-els[0].q[0] >= 0 ? '(kéo)' : '(nén)'));
      out('st', ok ? 'Khớp ✓' : 'Chưa khớp');
      var o = els[+st.show], loc = ["u'ᵢ", "v'ᵢ", 'θᵢ', "u'ⱼ", "v'ⱼ", 'θⱼ'], cl = o.codes.map(String), fc = [];
      for (i = 0; i < nfree; i++) fc.push(String(i + 1));
      panel.innerHTML = '<b>Phần tử ' + (+st.show + 1) + '</b>: L = ' + f(o.L, 3) + ' m, c = ' + f(o.c, 3) + ', s = ' + f(o.s, 3) + ', EA = ' + f(st.EA, 0) + ' kN, EI = 20 000 kN·m². Mã số [' + o.codes.join(', ') + '].<br>' +
        X.table(o.kl, { title: "k' cục bộ", rows: loc, cols: loc, scale: 1000, unit: 'kN, m' }) +
        X.table(o.T, { title: 'T', dec: 3 }) +
        X.table(o.k, { title: 'k = Tᵀ k\' T', rows: cl, cols: cl, scale: 1000, unit: 'kN, m', hl: function (a, b) { return o.codes[a] <= nfree && o.codes[b] <= nfree ? X.HL[0] : ''; } }) +
        '<br>' + X.table(Kff, { title: 'K_ff ghép', rows: fc, cols: fc, scale: 1000, unit: 'kN, m' }) +
        X.vec(rhs, { title: 'P − P_F', rows: fc, dec: 2 }) +
        X.vec(Df.map(function (v) { return v * 1000; }), { title: 'D_f (mm; ‰ rad)', rows: fc, dec: 4 }) +
        X.vec(els[0].q, { title: "q' phần tử 1", rows: loc, dec: 2 }) + X.vec(els[1].q, { title: "q' phần tử 2", rows: loc, dec: 2 }) +
        '<br><span style="color:var(--muted);font-size:14px">q\' = k\'·T·d + q\'_F là lực đầu phần tử theo trục cục bộ (kN, kN·m), tác dụng lên phần tử; θ đầu thanh chính là mômen đầu thanh M_ij, M_ji.</span>';
      var bb = [Math.min(0, st.a) - 2, st.h + 2.6, Math.max(st.a + st.L2, 0) + 2, -1.6];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.62, maxH: 420, hint: 'Biểu đồ từ bộ giải độ cứng · mã số bậc tự do tại nút B: 1 (u), 2 (v), 3 (θ)', aria: 'Khung hai phần tử và biểu đồ nội lực' });
      if (B) {
        var W = bb[2] - bb[0];
        B.build(function (board, C) {
          if (!res.ok) return;
          GeoWidget.drawFrame(board, C, mod, res, { size: W / 40, diagram: st.view, scale: W * 0.08, defScale: W * 0.06, showReactions: false, labels: ['A', 'B', 'C'], labelOff: [[-1.8, 0.6], [-1.2, 1.4], [1.6, 1.4]], memberLabels: ['①', '②'] });
          var M = GeoWidget.mech(board, C);
          M.text([Bp[0] + W * 0.05, Bp[1] + W * 0.09], 'mã 1, 2, 3', { color: C.blue, size: 12 });
        });
        X.fit(B, bb);
      }
      el.__st = { Df: Df, q: els.map(function (q) { return q.q; }), ok: ok };
    }
    redraw();
    el.__debug = function () { return el.__st; };
  });
})();
