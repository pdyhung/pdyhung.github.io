/* ch03 bài 4: phương pháp mặt cắt — cắt một khoang của dàn, tô màu ba thanh bị cắt, đánh dấu tâm mômen và viết phương trình */
(function () {
  'use strict';
  GeoWidget.register('ch03_mat_cat', function (ui, el) {
    var L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var D = { type: 'pratt', k: 3, h: 4, P: 20 };
    var st = Object.assign({}, D), N = 6, A = 3;
    var sType = ui.select({ label: 'Dạng dàn (6 khoang × 3 m)', value: st.type, options: [['pratt', 'Dàn Pratt'], ['howe', 'Dàn Howe'], ['mai', 'Dàn mái tam giác']], onChange: function (v) { st.type = v; redraw(); } });
    var sk = ui.slider({ label: 'Cắt qua khoang thứ', min: 1, max: N, step: 1, value: st.k, onInput: function (v) { st.k = v; redraw(); } });
    var sh = ui.slider({ label: 'Chiều cao dàn h', min: 2, max: 6, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var sP = ui.slider({ label: 'Lực P ở mỗi nút biên dưới', min: 0, max: 50, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sType.value = st.type; sk.set(st.k); sh.set(st.h); sP.set(st.P); redraw(); }, 'btn secondary');
    var out = ui.readout([['R', 'Phản lực tại A'], ['e0', 'Thanh 1'], ['e1', 'Thanh 2'], ['e2', 'Thanh 3'], ['chk', 'So với giải cả dàn']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2.2, 8.3, 20.2, -3.4], axis: false, grid: false, ratio: 0.56, maxH: 450,
      hint: 'Phần bên trái được giữ lại · Số 1, 2, 3: các thanh bị cắt (xem bảng bên) · Mũi tên ở mặt cắt: lực trong thanh tác dụng lên phần trái (ra xa = kéo) · Chấm vàng: tâm lấy mômen', aria: 'Dàn bị cắt qua một khoang, ba thanh bị cắt được tô màu' });
    var cur = null, COLS = ['purple', 'orange', 'green'];
    function cross(a, b) { return a[0] * b[1] - a[1] * b[0]; }
    function inter(p1, p2, q1, q2) {
      var r = [p2[0] - p1[0], p2[1] - p1[1]], s = [q2[0] - q1[0], q2[1] - q1[1]], d = cross(r, s);
      if (Math.abs(d) < 1e-9) return null;
      var t = cross([q1[0] - p1[0], q1[1] - p1[1]], s) / d;
      return [p1[0] + t * r[0], p1[1] + t * r[1]];
    }
    function calc() {
      var t = L3.truss(st.type, N, A, st.h), loads = [];
      for (var i = 1; i < N; i++) loads.push({ n: i, Fy: -st.P });
      var m = L3.model(t, loads), r = GeoWidget.Frame.solve(m), xc = (st.k - 0.5) * A, P = t.nodes;
      var RA = (N - 1) * st.P / 2;
      var cut = [];
      t.members.forEach(function (mm, k) {
        var a = P[mm[0]], b = P[mm[1]];
        if ((a[0] - xc) * (b[0] - xc) < 0) { var L = a[0] < b[0] ? mm[0] : mm[1], R = a[0] < b[0] ? mm[1] : mm[0]; cut.push({ k: k, L: L, R: R }); }
      });
      cut.sort(function (u, v) { return P[v.L][1] + P[v.R][1] - P[u.L][1] - P[u.R][1]; });   // trên → dưới
      var leftLoads = loads.filter(function (l) { return P[l.n][0] < xc; });
      cut.forEach(function (c) {
        var p = P[c.L], q = P[c.R], Lm = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / Lm, (q[1] - p[1]) / Lm];
        c.u = u; c.p = p;
        var others = cut.filter(function (o) { return o !== c; }), O = null;
        if (others.length === 2) O = inter(P[others[0].L], P[others[0].R], P[others[1].L], P[others[1].R]);
        else if (others.length === 1) O = P[others[0].R];
        c.O = O;
        if (O) {   // ΣM_O của phần trái = 0
          var Mext = -O[0] * RA, terms = [];
          leftLoads.forEach(function (l) { var x = P[l.n][0]; Mext += (O[0] - x) * st.P; });
          var arm = cross([p[0] - O[0], p[1] - O[1]], u);
          c.F = -Mext / arm; c.arm = Math.abs(arm);
          // Mômen “làm căng thớ dưới” của ngoại lực phần trái quanh O, viết dạng R·x − ΣP·(x − xi)
          terms.push(fmt(RA, 2) + '·' + fmt(O[0], 2));
          leftLoads.forEach(function (l) { var d = O[0] - P[l.n][0]; if (Math.abs(d) > 1e-9) terms.push(fmt(st.P, 0) + '·' + fmt(d, 2)); });
          c.how = 'ΣM quanh ' + nodeName(O, P) + ': M = ' + terms.join(' − ') + ' = ' + fmt(-Mext, 2) + ' kN·m, tay đòn ' + fmt(c.arm, 2) + ' m';
        } else {   // hai thanh còn lại song song: ΣFy = 0
          var Fy = RA - leftLoads.length * st.P;
          c.F = -Fy / u[1];
          c.how = 'Hai thanh biên song song → ΣF_y = 0: lực cắt khoang V = ' + fmt(Fy, 2) + ' kN, sinθ = ' + fmt(Math.abs(u[1]), 3);
        }
        c.Fs = r.ok ? r.mem[c.k].N(0) : NaN;
      });
      return { t: t, m: m, r: r, xc: xc, cut: cut, RA: RA, loads: loads };
    }
    function nodeName(O, P) {
      for (var i = 0; i < P.length; i++) if (Math.hypot(P[i][0] - O[0], P[i][1] - O[1]) < 1e-6) return 'nút ' + L3.name(i);
      return 'điểm (' + fmt(O[0], 2) + '; ' + fmt(O[1], 2) + ')';
    }
    function draw(board, C) {
      var c = cur, M = GeoWidget.mech(board, C), P = c.t.nodes, sz = 0.45;
      var col = function (i) { return C[COLS[i]]; };
      c.t.members.forEach(function (mm, k) {
        var a = P[mm[0]], b = P[mm[1]], isCut = c.cut.some(function (q) { return q.k === k; });
        if (isCut) return;
        var left = a[0] < c.xc && b[0] < c.xc + 1e-9 && Math.max(a[0], b[0]) < c.xc;
        M.line(a, b, { color: left ? C.text : C.border, width: left ? 2.5 : 1.5, dash: left ? 0 : 2 });
      });
      c.cut.forEach(function (q, i) {
        var a = P[q.L], b = P[q.R], t = (c.xc - a[0]) / (b[0] - a[0]), X = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
        M.line(a, X, { color: col(i), width: 4 });
        M.line(X, b, { color: C.border, width: 1.5, dash: 2 });
        var tens = q.F >= 0, len = 1.15, tip = tens ? [X[0] + q.u[0] * len, X[1] + q.u[1] * len] : X, tail = tens ? X : [X[0] + q.u[0] * len, X[1] + q.u[1] * len];
        if (Math.abs(q.F) > 1e-6) M.force(tail, tip, null, { color: col(i), width: 2.5 });
        M.text([c.xc + 0.3, X[1] + (i === 2 ? -0.45 : 0.45)], String(i + 1), { color: col(i), size: 14, ax: 'left' });
        if (q.O && q.O[0] > -3 && q.O[0] < 21 && q.O[1] > -3 && q.O[1] < 9) {
          board.create('point', q.O, { fixed: true, highlight: false, name: '', size: 6, strokeColor: C.yellow, fillColor: 'none', strokeWidth: 2.5 });
          M.text([q.O[0] + 0.45, q.O[1] + (q.O[1] > 0.1 ? 0.6 : 0.5)], 'O' + (i + 1), { color: C.yellow, size: 13, ax: 'left' });
        }
      });
      M.line([c.xc, -1.6], [c.xc, st.h + 1.3], { color: C.red, width: 1.5, dash: 3 });
      M.pin(P[0], sz); M.roller(P[N], sz);
      P.forEach(function (p, i) {
        var left = p[0] < c.xc, sp = i === 0 || i === N, off = sp ? [i === 0 ? -0.95 : 0.95, 0.45] : [left ? -0.45 : 0.45, p[1] > 0.01 ? 0.55 : -0.55];
        M.dot(p, { size: 2.5, fill: C.bg, color: left ? C.text : C.border }); M.text([p[0] + off[0], p[1] + off[1]], L3.name(i), { size: 13, color: left ? C.text : C.muted });
      });
      c.loads.forEach(function (l) { if (st.P > 0) { var p = P[l.n]; M.force([p[0], p[1] - 0.15], [p[0], p[1] - 1.55], null, { color: p[0] < c.xc ? C.red : C.border, width: 2 }); } });
      if (st.P > 0) M.text([P[1][0] + 0.45, -1.35], fmt(st.P, 0), { color: C.red, size: 12, ax: 'left' });
      M.force([0, -2.9], [0, -1.0], fmt(c.RA, 1), { color: C.green, width: 2.5, labelAt: [0.9, -2.6], fontSize: 12 });
    }
    function redraw() {
      cur = calc();
      out('R', 'R_A = ' + fmt(cur.RA, 2) + ' kN (bằng R_B, do đối xứng)');
      var ok = true;
      for (var i = 0; i < 3; i++) {
        var q = cur.cut[i];
        if (!q) { out('e' + i, 'không có (mặt cắt chỉ qua ' + cur.cut.length + ' thanh)'); continue; }
        var F = Math.abs(q.F) < 1e-9 ? 0 : q.F;
        out('e' + i, L3.mname(cur.t, q.k) + ' = ' + fmt(Math.abs(F), 2) + ' kN ' + (F > 0 ? '(kéo)' : F < 0 ? '(nén)' : '(không lực)') + ' · ' + q.how);
        if (!(Math.abs(q.F - q.Fs) < 1e-4 * (1 + Math.abs(q.Fs)))) ok = false;
      }
      out('chk', ok ? 'khớp ✓' : 'lệch, kiểm tra lại');
      L3.view(ui, B, [-2.2, Math.max(st.h, 3) + 2.4, 20.2, -3.4], 0.56, 450, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, cut: cur.cut.map(function (q) { return [L3.mname(cur.t, q.k), q.F, q.Fs]; }) }; };
  });
})();
