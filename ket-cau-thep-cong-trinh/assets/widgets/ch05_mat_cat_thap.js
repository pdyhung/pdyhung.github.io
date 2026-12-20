/* ch05 bài 3: mặt cắt qua một khoang của mặt tháp thu hẹp (hệ thanh bụng tam giác) — tâm mômen, đỉnh ảo, lực ba thanh bị cắt, so với lời giải độ cứng */
(function () {
  'use strict';
  GeoWidget.register('ch05_mat_cat_thap', function (ui, el) {
    var L5 = GeoWidget.ch05, fmt = GeoWidget.fmt, N = 4, H = 16;
    var D = { k: 1, b0: 2.4, bt: 1.2, P: 3, G: 10 };
    var st = Object.assign({}, D), S = {};
    S.k = ui.slider({ label: 'Cắt qua khoang thứ (từ chân)', min: 1, max: N, step: 1, value: st.k, onInput: function (v) { st.k = v; redraw(); } });
    S.b0 = ui.slider({ label: 'Bề rộng chân b₀', min: 1.2, max: 3.6, step: 0.1, value: st.b0, decimals: 1, unit: 'm', onInput: function (v) { st.b0 = v; redraw(); } });
    S.bt = ui.slider({ label: 'Bề rộng đỉnh bₜ', min: 0.8, max: 2.4, step: 0.1, value: st.bt, decimals: 1, unit: 'm', onInput: function (v) { st.bt = v; redraw(); } });
    S.P = ui.slider({ label: 'Lực gió ở mỗi mức nút P', min: 0, max: 10, step: 0.5, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    S.G = ui.slider({ label: 'Lực đứng ở mỗi nút đỉnh G', min: 0, max: 30, step: 1, value: st.G, unit: 'kN', onInput: function (v) { st.G = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (q) { S[q].set(st[q]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['e0', '1 · Cánh đón gió (trái)'], ['e1', '2 · Cánh khuất gió (phải)'], ['e2', '3 · Thanh xiên'], ['vh', 'Lực cắt khoang chia cho ba thanh'], ['chk', 'So với giải cả mặt dàn']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 18.6, 5, -1.2], axis: false, grid: false, ratio: 1.0, maxH: 600,
      hint: 'Phần trên mặt cắt được giữ lại · 1, 2, 3: thanh bị cắt (mũi tên ra xa phần trên = kéo) · Chấm vàng: tâm lấy mômen · O: đỉnh ảo của hai thanh cánh', aria: 'Mặt tháp thu hẹp bị cắt qua một khoang' });
    var cur = null, COLS = ['orange', 'blue', 'green'];
    function cross(a, b) { return a[0] * b[1] - a[1] * b[0]; }
    function calc() {
      if (st.bt > st.b0) st.bt = st.b0;
      var f = L5.face('tamgiac', N, H, st.b0, st.bt), m = L5.faceModel(f, { P: st.P, G: st.G, EAc: 1e6, EAb: 1e6 }), r = GeoWidget.Frame.solve(m);
      var j = st.k - 1, P = f.nodes, zc = (j + 0.5) * H / N;
      var idx = [2 * j, 2 * j + 1];   // hai thanh cánh của khoang j
      f.kind.forEach(function (q, t) { if (q === 'xien') { var a = P[f.members[t][0]], b = P[f.members[t][1]]; if ((a[1] - zc) * (b[1] - zc) < 0) idx.push(t); } });
      var loads = m.loads.filter(function (l) { return P[l.n][1] > zc; });
      var cut = idx.map(function (t) {
        var mm = f.members[t], a = P[mm[0]], b = P[mm[1]], lo = a[1] < b[1] ? a : b, hi = a[1] < b[1] ? b : a;
        var len = Math.hypot(hi[0] - lo[0], hi[1] - lo[1]), u = [(lo[0] - hi[0]) / len, (lo[1] - hi[1]) / len];   // lực kéo trên phần trên hướng xuống thanh
        return { t: t, lo: lo, hi: hi, u: u };
      });
      cut.forEach(function (c, i) {
        var o = cut.filter(function (q) { return q !== c; });
        var d = cross([o[0].hi[0] - o[0].lo[0], o[0].hi[1] - o[0].lo[1]], [o[1].hi[0] - o[1].lo[0], o[1].hi[1] - o[1].lo[1]]);
        var Mext = 0;
        if (Math.abs(d) > 1e-9) {
          var O = L5.inter(o[0].lo, o[0].hi, o[1].lo, o[1].hi); c.O = O;
          loads.forEach(function (l) { var p = P[l.n]; Mext += cross([p[0] - O[0], p[1] - O[1]], [l.Fx || 0, l.Fy || 0]); });
          var arm = cross([c.hi[0] - O[0], c.hi[1] - O[1]], c.u);
          c.F = -Mext / arm; c.arm = Math.abs(arm); c.M = Math.abs(Mext);
        } else {   // hai thanh còn lại song song (đứng): chiếu ngang
          var Fx = 0; loads.forEach(function (l) { Fx += l.Fx || 0; });
          c.O = null; c.F = -Fx / c.u[0]; c.M = NaN;
        }
        c.Fs = r.ok ? r.mem[c.t].N(0) : NaN;
      });
      var V = 0; loads.forEach(function (l) { V += l.Fx || 0; });
      return { f: f, r: r, zc: zc, cut: cut, loads: loads, V: V, zO: st.b0 > st.bt ? H * st.b0 / (st.b0 - st.bt) : Infinity };
    }
    function draw(board, C) {
      var c = cur, f = c.f, P = f.nodes, M = GeoWidget.mech(board, C), col = function (i) { return C[COLS[i]]; };
      f.members.forEach(function (mm, t) {
        if (c.cut.some(function (q) { return q.t === t; })) return;
        var a = P[mm[0]], b = P[mm[1]], up = Math.min(a[1], b[1]) > c.zc;
        M.line(a, b, { color: up ? C.text : C.border, width: up ? 2.5 : 1.5, dash: up ? 0 : 2 });
      });
      c.cut.forEach(function (q, i) {
        var t = (c.zc - q.lo[1]) / (q.hi[1] - q.lo[1]), X = [q.lo[0] + t * (q.hi[0] - q.lo[0]), c.zc];
        M.line(X, q.hi, { color: col(i), width: 4 });
        M.line(q.lo, X, { color: C.border, width: 1.5, dash: 2 });
        if (Math.abs(q.F) > 1e-6) { var len = 1.6, tip = q.F > 0 ? [X[0] + q.u[0] * len, X[1] + q.u[1] * len] : X, tail = q.F > 0 ? X : [X[0] + q.u[0] * len, X[1] + q.u[1] * len]; M.force(tail, tip, null, { color: col(i), width: 2.5 }); }
        var lx = i === 0 ? X[0] - 0.9 : i === 1 ? X[0] + 0.9 : X[0] + (q.u[0] > 0 ? -0.75 : 0.75);
        M.text([lx, c.zc + (i === 2 ? -0.7 : 0.5)], String(i + 1), { color: col(i), size: 14 });
        if (q.O && q.O[1] < 18.6 && q.O[1] > -1.4) {
          board.create('point', q.O, { fixed: true, highlight: false, name: '', size: 6, strokeColor: C.yellow, fillColor: 'none', strokeWidth: 2.5 });
          M.text([q.O[0] + (q.O[0] < 0 ? -1.0 : 1.0), q.O[1] + 0.35], 'O' + (i + 1), { color: C.yellow, size: 13 });
        }
      });
      M.line([-3.2, c.zc], [3.2, c.zc], { color: C.red, width: 1.5, dash: 3 });
      if (isFinite(c.zO)) {
        var top = P[f.L[N]];
        M.text([0, H + 2.0], 'O ở z = ' + fmt(c.zO, 1) + ' m', { color: C.yellow, size: 12 });
        [[f.L[N], 1], [f.R[N], -1]].forEach(function (e) { var p = P[e[0]], d = [e[1] * (st.b0 - st.bt) / 2, H], l = Math.hypot(d[0], d[1]); M.line(p, [p[0] + d[0] / l * 1.5, p[1] + d[1] / l * 1.5], { color: C.yellow, width: 1.2, dash: 2 }); });
      }
      M.pin(P[f.L[0]], 0.32); M.pin(P[f.R[0]], 0.32);
      c.loads.forEach(function (l) {
        var p = P[l.n];
        if (l.Fx) { M.force([p[0] - 0.4 - 0.18 * l.Fx, p[1]], [p[0] - 0.1, p[1]], null, { color: C.red, width: 2 }); }
        if (l.Fy) { M.force([p[0], p[1] + 0.25 + 0.06 * Math.abs(l.Fy)], [p[0], p[1] + 0.1], null, { color: C.red, width: 2 }); }
      });
      for (var j = 1; j <= N; j++) { var p = P[f.L[j]]; if (p[1] <= c.zc && st.P > 0) M.force([p[0] - 0.4 - 0.18 * st.P, p[1]], [p[0] - 0.1, p[1]], null, { color: C.border, width: 1.5 }); }
      M.text([-3.4, H], 'z = 16', { color: C.muted, size: 11, ax: 'right' }); M.text([-3.4, 0], 'z = 0', { color: C.muted, size: 11, ax: 'right' });
    }
    function redraw() {
      cur = calc();
      var ok = true, Vsh = [];
      cur.cut.forEach(function (q, i) {
        var F = Math.abs(q.F) < 1e-9 ? 0 : q.F, how = q.O ? 'ΣM quanh O' + (i + 1) + ' (' + fmt(q.O[0], 2) + '; ' + fmt(q.O[1], 2) + '): ' + fmt(q.M, 2) + ' kN·m / tay đòn ' + fmt(q.arm, 3) + ' m' : 'hai thanh cánh song song → ΣFₓ = 0';
        out('e' + i, fmt(Math.abs(F), 2) + ' kN ' + (F > 0 ? '(kéo)' : F < 0 ? '(nén)' : '(không lực)') + ' · ' + how);
        if (!(Math.abs(q.F - q.Fs) < 1e-4 * (1 + Math.abs(q.Fs)))) ok = false;
        Vsh.push(-q.F * q.u[0]);
      });
      out('vh', 'V = ' + fmt(cur.V, 2) + ' kN = cánh trái ' + fmt(Vsh[0], 2) + ' + cánh phải ' + fmt(Vsh[1], 2) + ' + thanh xiên ' + fmt(Vsh[2], 2));
      out('chk', ok ? 'khớp ✓' : 'lệch, kiểm tra lại');
      B && B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, cut: cur.cut.map(function (q) { return [q.t, q.F, q.Fs]; }) }; };
  });
})();
