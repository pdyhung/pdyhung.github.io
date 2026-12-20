/* ch05 bài 2: một mặt tháp dàn thu hẹp dần, ba hệ thanh bụng (tam giác, chữ X, chữ K) giải cạnh nhau bằng bộ giải độ cứng */
(function () {
  'use strict';
  GeoWidget.register('ch05_mat_thap', function (ui, el) {
    var L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { n: 6, H: 24, b0: 3, bt: 1.2, P: 4, Ptop: 6 };
    var st = Object.assign({}, D), S = {};
    var TYPES = [['tamgiac', 'Tam giác'], ['X', 'Chữ X'], ['K', 'Chữ K']];
    S.n = ui.slider({ label: 'Số khoang', min: 4, max: 8, step: 1, value: st.n, onInput: function (v) { st.n = v; redraw(); } });
    S.H = ui.slider({ label: 'Chiều cao mặt tháp H', min: 12, max: 36, step: 1, value: st.H, unit: 'm', onInput: function (v) { st.H = v; redraw(); } });
    S.b0 = ui.slider({ label: 'Bề rộng chân b₀', min: 1.5, max: 5, step: 0.1, value: st.b0, decimals: 1, unit: 'm', onInput: function (v) { st.b0 = v; redraw(); } });
    S.bt = ui.slider({ label: 'Bề rộng đỉnh bₜ', min: 0.8, max: 2.5, step: 0.1, value: st.bt, decimals: 1, unit: 'm', onInput: function (v) { st.bt = v; redraw(); } });
    S.P = ui.slider({ label: 'Lực gió ở mỗi mức nút P', min: 0, max: 10, step: 0.5, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    S.Ptop = ui.slider({ label: 'Lực gió thêm ở đỉnh (anten)', min: 0, max: 15, step: 0.5, value: st.Ptop, decimals: 1, unit: 'kN', onInput: function (v) { st.Ptop = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['tamgiac', 'Tam giác'], ['X', 'Chữ X'], ['K', 'Chữ K'], ['mb', 'So sánh: M chân / b₀'], ['note', 'Ghi chú']]);
    var B = GeoWidget.board2d(ui, { bbox: [-11, 27, 10, -3], axis: false, grid: false, ratio: 0.9, maxH: 580,
      hint: 'Cam: thanh kéo · Xanh: thanh nén · Độ dày nét tỉ lệ với lực · Số ghi: lực hai thanh cánh ở khoang chân và thanh bụng chịu lực lớn nhất (kN)', aria: 'Ba mặt tháp dàn với ba hệ thanh bụng khác nhau, tô màu theo lực dọc' });
    var cur = null;
    function calc() {
      if (st.bt > st.b0) st.bt = st.b0;
      var gap = st.b0 + 5.5;
      return TYPES.map(function (t, i) {
        var f = L5.face(t[0], st.n, st.H, st.b0, st.bt), m = L5.faceModel(f, { P: st.P, Ptop: st.Ptop }), r = GeoWidget.Frame.solve(m);
        var F = r.ok ? r.mem.map(function (o) { return o.N(0); }) : [];
        var res = { t: t, f: f, m: m, r: r, F: F, dx: (i - 1) * gap, cmin: 0, cmax: 0, wmax: 0, wk: -1, web: 0 };
        f.kind.forEach(function (k, j) {
          if (k === 'canh') { res.cmin = Math.min(res.cmin, F[j]); res.cmax = Math.max(res.cmax, F[j]); }
          else { res.web += r.ok ? r.mem[j].L : 0; if (Math.abs(F[j]) > Math.abs(res.wmax)) { res.wmax = F[j]; res.wk = j; } }
        });
        res.ux = r.ok ? r.d[f.L[st.n]][0] * 1000 : NaN;
        return res;
      });
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), big = 0;
      cur.forEach(function (c) { c.F.forEach(function (v) { big = Math.max(big, Math.abs(v)); }); });
      big = big || 1;
      cur.forEach(function (c) {
        var f = c.f, sh = function (p) { return [p[0] + c.dx, p[1]]; };
        f.members.forEach(function (mm, j) {
          var v = c.F[j] || 0, tiny = Math.abs(v) < 1e-6 * big;
          M.line(sh(f.nodes[mm[0]]), sh(f.nodes[mm[1]]), { color: tiny ? C.muted : v > 0 ? C.orange : C.blue, width: 1.2 + 4.5 * Math.abs(v) / big, dash: tiny ? 2 : 0 });
        });
        f.nodes.forEach(function (p) { M.dot(sh(p), { size: 1.5, fill: C.bg, color: C.text }); });
        M.pin(sh(f.nodes[f.L[0]]), 0.35); M.pin(sh(f.nodes[f.R[0]]), 0.35);
        // lực gió
        for (var j = 1; j <= f.n; j++) {
          var p = sh(f.nodes[f.L[j]]), P = st.P + (j === f.n ? st.Ptop : 0);
          if (P > 0) M.force([p[0] - 0.6 - 0.25 * P, p[1]], [p[0] - 0.15, p[1]], null, { color: C.red, width: 2 });
        }
        // giá trị: hai thanh cánh khoang chân, thanh bụng lớn nhất
        var a = sh(f.nodes[f.L[0]]), a1 = sh(f.nodes[f.L[1]]), b = sh(f.nodes[f.R[0]]), b1 = sh(f.nodes[f.R[1]]), hh = st.H / st.n;
        M.text([(a[0] + a1[0]) / 2 - 0.25, hh * 0.45], fmt(c.F[0], 1), { color: c.F[0] >= 0 ? C.orange : C.blue, size: 11, ax: 'right' });
        M.text([(b[0] + b1[0]) / 2 + 0.25, hh * 0.45], fmt(c.F[1], 1), { color: c.F[1] >= 0 ? C.orange : C.blue, size: 11, ax: 'left' });
        if (c.wk >= 0) {
          var mm = f.members[c.wk], q1 = sh(f.nodes[mm[0]]), q2 = sh(f.nodes[mm[1]]), mid = [(q1[0] + q2[0]) / 2, (q1[1] + q2[1]) / 2];
          M.dot(mid, { size: 3, color: C.yellow });
          M.text([c.dx, -1.4], 'bụng max ' + fmt(Math.abs(c.wmax), 1), { color: C.yellow, size: 11 });
        }
        M.text([c.dx, st.H + 1.4], c.t[1], { size: 14 });
      });
    }
    function redraw() {
      cur = calc();
      cur.forEach(function (c) {
        if (!c.r.ok) { out(c.t[0], 'hệ biến hình, kiểm tra lại'); return; }
        out(c.t[0], 'cánh nén ' + fmt(-c.cmin, 1) + ' · cánh kéo ' + fmt(c.cmax, 1) + ' · bụng lớn nhất ' + fmt(Math.abs(c.wmax), 1) + ' kN · tổng dài thanh bụng ' + fmt(c.web, 1) + ' m · đỉnh lệch ' + fmt(c.ux, 1) + ' mm');
      });
      var M0 = 0; for (var j = 1; j <= st.n; j++) M0 += (st.P + (j === st.n ? st.Ptop : 0)) * j * st.H / st.n;
      out('mb', 'M₀ = ' + fmt(M0, 1) + ' kN·m ; M₀/b₀ = ' + fmt(M0 / st.b0, 1) + ' kN');
      out('note', 'Chuyển vị đỉnh tính với EA thanh cánh 4·10⁵ kN, thanh bụng 1,5·10⁵ kN. Hệ chữ X: cả hai thanh xiên cùng làm việc (thanh nén đủ cứng).');
      var gap = st.b0 + 5.5;
      L5.view(ui, B, [-gap - st.b0 / 2 - 3.6, st.H + 2.6, gap + st.b0 / 2 + 2.4, -2.4], 0.9, 580, draw);
    }
    redraw();
    el.__debug = function () { return cur.map(function (c) { return [c.t[0], c.cmin, c.cmax, c.wmax, c.web, c.ux]; }); };
  });
})();
