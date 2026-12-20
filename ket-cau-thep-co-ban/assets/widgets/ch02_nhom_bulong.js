/* ch02 bài 9: tính nhóm bulông thường.
   Chế độ 'truc': chịu lực trục (bulông chịu cắt): n ≥ N / (γ_c [N]_min).
   Chế độ 'mv':   mối nối bản bụng dầm chịu M và V: N_max = M l_max / (m Σ l_i²) (l_i: khoảng cách giữa hai bulông đối xứng của một dãy,
                  m: số dãy đứng ở một nửa bản ghép), V chia đều cho n bulông; hợp lực √(N_max² + (V/n)²) ≤ γ_c [N]_min.
   Chế độ 'keo':  mặt bích chịu mômen, quay quanh hàng bulông dưới cùng: N_max = M l_1 / (m Σ l_i²) ≤ [N]_tb. */
(function () {
  'use strict';
  GeoWidget.register('ch02_nhom_bulong', function (ui, el) {
    var L = GeoWidget.ch02, S = GeoWidget.Steel, fmt = GeoWidget.fmt;
    var D = { mode: 'mv', cls: '5.6', d: 20, grade: 'CCT38', nv: 2, st: 10, N: 360, nr: 5, p: 80, m: 2, g: 80, Mo: 40, V: 180, gc: 1, nrk: 4, pk: 90, mk: 2 };
    var st = Object.assign({}, D), ctl = {};
    var sM = ui.select({ label: 'Bài toán', value: st.mode, options: [['truc', 'Chịu lực trục: tìm số bulông'], ['mv', 'Mối nối bụng dầm: M + V'], ['keo', 'Mặt bích chịu mômen: bulông chịu kéo']], onChange: function (v) { st.mode = v; redraw(); } });
    var sC = ui.select({ label: 'Cấp độ bền', value: st.cls, options: ['4.6', '5.6', '6.6', '8.8'].map(function (c) { return [c, 'Lớp ' + c]; }), onChange: function (v) { st.cls = v; redraw(); } });
    var sD = ui.select({ label: 'Đường kính', value: String(st.d), options: [16, 20, 22, 24].map(function (d) { return [String(d), 'M' + d]; }), onChange: function (v) { st.d = +v; redraw(); } });
    var sN = ui.select({ label: 'Số mặt cắt n_v', value: String(st.nv), options: [['1', '1 mặt cắt'], ['2', '2 mặt cắt (hai bản ghép)']], onChange: function (v) { st.nv = +v; redraw(); } });
    ctl.st = ui.slider({ label: 'Σt nhỏ nhất ép mặt về một phía', min: 4, max: 30, step: 1, value: st.st, unit: 'mm', onInput: function (v) { st.st = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực trục N', min: 20, max: 1500, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    ctl.nr = ui.slider({ label: 'Số hàng bulông (đứng)', min: 2, max: 10, step: 1, value: st.nr, onInput: function (v) { st.nr = v; redraw(); } });
    ctl.p = ui.slider({ label: 'Bước hàng p', min: 50, max: 150, step: 5, value: st.p, unit: 'mm', onInput: function (v) { st.p = v; redraw(); } });
    ctl.m = ui.slider({ label: 'Số dãy đứng m (một nửa bản ghép)', min: 1, max: 3, step: 1, value: st.m, onInput: function (v) { st.m = v; redraw(); } });
    ctl.Mo = ui.slider({ label: 'Mômen M truyền qua nhóm', min: 0, max: 200, step: 1, value: st.Mo, unit: 'kN·m', onInput: function (v) { st.Mo = v; redraw(); } });
    ctl.V = ui.slider({ label: 'Lực cắt V', min: 0, max: 600, step: 5, value: st.V, unit: 'kN', onInput: function (v) { st.V = v; redraw(); } });
    ctl.nrk = ui.slider({ label: 'Số hàng bulông chịu kéo (trên trục quay)', min: 1, max: 8, step: 1, value: st.nrk, onInput: function (v) { st.nrk = v; redraw(); } });
    ctl.pk = ui.slider({ label: 'Bước hàng (trục quay ở hàng dưới cùng)', min: 50, max: 200, step: 5, value: st.pk, unit: 'mm', onInput: function (v) { st.pk = v; redraw(); } });
    ctl.mk = ui.slider({ label: 'Số bulông mỗi hàng m', min: 1, max: 4, step: 1, value: st.mk, onInput: function (v) { st.mk = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { var m = st.mode; st = Object.assign({}, D, { mode: m }); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sC.value = st.cls; sD.value = String(st.d); sN.value = String(st.nv); redraw(); }, 'btn secondary');
    var out = ui.readout([['cap', 'Khả năng một bulông'], ['a', '—'], ['b', '—'], ['c', '—'], ['u', 'Tỉ số sử dụng']]);
    var dts = ui.side.querySelectorAll('dl.readout dt');
    function lab(i, s) { dts[i].textContent = s; }
    var B = GeoWidget.board2d(ui, { bbox: [-300, 300, 300, -300], axis: false, grid: false, ratio: 0.66, maxH: 460,
      hint: 'Mặt bằng nhóm bulông · đỏ: bulông chịu lực lớn nhất và vectơ lực của nó', aria: 'Nhóm bulông chịu lực trục, mômen và lực cắt' });
    var r = {};
    function calc() {
      var c = L.boltCap({ cls: st.cls, d: st.d, grade: st.grade, nv: st.nv, st: st.st, gb: 0.9 });
      r = { c: c };
      if (st.mode === 'truc') {
        var n = Math.ceil(st.N / (st.gc * c.min) - 1e-9), nr = n <= 3 ? 1 : n <= 8 ? 2 : 3, ncol = Math.ceil(n / nr);
        r.truc = { nreq: st.N / (st.gc * c.min), n: n, nr: nr, ncol: ncol, nuse: nr * ncol, per: st.N / (nr * ncol) };
        r.u = r.truc.per / c.min;
      } else if (st.mode === 'mv') {
        var ys = [], ls = [], sum = 0;
        for (var i = 0; i < st.nr; i++) ys.push((i - (st.nr - 1) / 2) * st.p);
        for (var k = 0; k < Math.floor(st.nr / 2); k++) { var l = 2 * Math.abs(ys[k]); ls.push(l); sum += l * l; }
        var lmax = ls.length ? ls[0] : 0, n = st.nr * st.m, Nm = sum > 0 ? st.Mo * 1e3 * lmax / (st.m * sum) : 0, Nv = st.V / n, R = Math.hypot(Nm, Nv);
        // so sánh với phương pháp cực (kể cả khoảng cách ngang giữa các dãy, bước 80 mm)
        var xs = [], s2 = 0, rmax = 0;
        for (var j = 0; j < st.m; j++) xs.push((j - (st.m - 1) / 2) * 80);
        xs.forEach(function (x) { ys.forEach(function (y) { s2 += x * x + y * y; rmax = Math.max(rmax, Math.hypot(x, y)); }); });
        r.mv = { ys: ys, xs: xs, ls: ls, sum: sum, lmax: lmax, n: n, Nm: Nm, Nv: Nv, R: R, polar: s2 > 0 ? st.Mo * 1e3 * rmax / s2 : 0 };
        r.u = R / (st.gc * c.min);
      } else {
        var li = [], s = 0;
        for (var q = 1; q <= st.nrk; q++) { li.push(q * st.pk); s += Math.pow(q * st.pk, 2); }
        var l1 = li[li.length - 1], Nt = st.Mo * 1e3 * l1 / (st.mk * s);
        r.keo = { li: li, sum: s, l1: l1, Nt: Nt };
        r.u = Nt / c.tb;
      }
    }
    function bolt(board, C, x, y, hot) {
      board.create('circle', [[x, y], (st.d + 2) / 2], { strokeColor: hot ? C.red : C.text, fillColor: hot ? C.fillOrange : C.bg, strokeWidth: hot ? 2.5 : 1.5, fixed: true, highlight: false });
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C);
      if (st.mode === 'truc') {
        var t = r.truc, a = 70, b = 70, W = (t.nr - 1) * b + 100, hx = (t.ncol - 1) * a + 100;
        M.poly([[-hx - 120, -W / 2], [-5, -W / 2], [-5, W / 2], [-hx - 120, W / 2]], { fill: C.bg, color: C.text });
        M.poly([[5, -W / 2], [hx + 120, -W / 2], [hx + 120, W / 2], [5, W / 2]], { fill: C.bg, color: C.text });
        M.poly([[-hx - 5, -W / 2], [hx + 5, -W / 2], [hx + 5, W / 2], [-hx - 5, W / 2]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
        [-1, 1].forEach(function (s) { for (var j = 0; j < t.ncol; j++) for (var i = 0; i < t.nr; i++) bolt(board, C, s * (55 + j * a), -W / 2 + 50 + i * b, false); });
        M.force([-hx - 115, 0], [-hx - 190, 0], fmt(st.N, 0) + ' kN', { color: C.red, labelAt: [-hx - 150, 20] });
        M.force([hx + 115, 0], [hx + 190, 0], fmt(st.N, 0) + ' kN', { color: C.red, labelAt: [hx + 150, 20] });
        M.text([0, W / 2 + 22], 'mỗi bên mối nối: ' + t.nr + ' × ' + t.ncol + ' = ' + t.nuse + ' bulông', { color: C.blue, size: 13 });
        return;
      }
      if (st.mode === 'mv') {
        var q = r.mv, H = (st.nr - 1) * st.p + 100, X = (st.m - 1) * 40 + 60;
        M.poly([[-X - 40, -H / 2], [X + 40, -H / 2], [X + 40, H / 2], [-X - 40, H / 2]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
        q.xs.forEach(function (x) { q.ys.forEach(function (y) { bolt(board, C, x, y, Math.abs(y) === Math.abs(q.ys[0])); }); });
        var P = [q.xs[q.xs.length - 1], q.ys[q.ys.length - 1]], k = 130 / Math.max(q.R, 1e-6);
        M.force(P, [P[0] + k * q.Nm, P[1]], 'N_M', { color: C.blue, labelAt: [P[0] + k * q.Nm + 10, P[1] + 12], anchorX: 'left' });
        M.force(P, [P[0], P[1] - k * q.Nv], 'V/n', { color: C.green, labelAt: [P[0] - 10, P[1] - k * q.Nv], anchorX: 'right' });
        M.force(P, [P[0] + k * q.Nm, P[1] - k * q.Nv], fmt(q.R, 1) + ' kN', { color: C.red, labelAt: [P[0] + k * q.Nm + 10, P[1] - k * q.Nv - 10], anchorX: 'left' });
        if (q.ls.length) M.dim([-X - 40, q.ys[0]], [-X - 40, q.ys[q.ys.length - 1]], 'l_max = ' + fmt(q.lmax, 0), [-30, 0], { ty: 0, tx: -50, size: 12 });
        M.text([0, H / 2 + 20], 'nửa bản ghép bụng: ' + st.nr + ' hàng × ' + st.m + ' dãy', { color: C.blue, size: 13 });
        return;
      }
      var kq = r.keo, Hk = st.nrk * st.pk + 80, Wk = 60 + (st.mk - 1) * 70;
      M.poly([[-Wk - 30, -40], [Wk + 30, -40], [Wk + 30, Hk], [-Wk - 30, Hk]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.line([-Wk - 60, 0], [Wk + 60, 0], { color: C.purple, width: 2, dash: 3 });
      M.text([Wk + 66, 0], 'trục quay', { color: C.purple, size: 12, ax: 'left' });
      for (var qq = 0; qq <= st.nrk; qq++) {
        for (var j2 = 0; j2 < st.mk; j2++) bolt(board, C, -((st.mk - 1) * 70) / 2 + j2 * 70, qq * st.pk, qq === st.nrk);
        if (qq > 0) { var f = kq.Nt * qq * st.pk / kq.l1, len = 110 * f / Math.max(kq.Nt, 1e-6); M.force([Wk + 40 + 30, qq * st.pk], [Wk + 70 + len, qq * st.pk], fmt(f, 1), { color: qq === st.nrk ? C.red : C.orange, labelAt: [Wk + 80 + len, qq * st.pk + 14], anchorX: 'left' }); }
      }
      M.text([0, Hk + 18], 'lực kéo mỗi bulông ∝ khoảng cách tới trục quay', { color: C.blue, size: 13 });
    }
    function redraw() {
      calc();
      var md = st.mode, c = r.c;
      L.show(ctl.N, md === 'truc'); ['nr', 'p', 'm', 'V'].forEach(function (k) { L.show(ctl[k], md === 'mv'); }); L.show(ctl.Mo, md !== 'truc');
      ['nrk', 'pk', 'mk'].forEach(function (k) { L.show(ctl[k], md === 'keo'); }); L.show(sN, md !== 'keo'); L.show(ctl.st, md !== 'keo');
      out('cap', md === 'keo' ? '[N]_tb = ' + fmt(c.tb, 1) + ' kN' : '[N]_vb = ' + fmt(c.vb, 1) + ' ; [N]_cb = ' + fmt(c.cb, 1) + ' → [N]_min = ' + fmt(c.min, 1) + ' kN');
      if (md === 'truc') {
        var t = r.truc;
        lab(1, 'n cần = N / (γ_c [N]_min)'); out('a', fmt(t.nreq, 2) + ' → ' + t.n + ' bulông');
        lab(2, 'Bố trí mỗi bên'); out('b', t.nr + ' hàng × ' + t.ncol + ' dãy = ' + t.nuse);
        lab(3, 'Lực mỗi bulông'); out('c', fmt(t.per, 1) + ' kN');
        L.view(ui, B, [-(t.ncol - 1) * 70 - 330, (t.nr - 1) * 35 + 110, (t.ncol - 1) * 70 + 330, -(t.nr - 1) * 35 - 80], 0.66, 460, draw);
      } else if (md === 'mv') {
        var q = r.mv;
        lab(1, 'Σl_i² ; l_max'); out('a', fmt(q.sum, 0) + ' mm² ; ' + fmt(q.lmax, 0) + ' mm');
        lab(2, 'N_max = M l_max/(m Σl_i²) ; V/n'); out('b', fmt(q.Nm, 1) + ' kN ; ' + fmt(q.Nv, 1) + ' kN');
        lab(3, 'Hợp lực (so sánh: phương pháp cực, dãy cách 80 mm)'); out('c', fmt(q.R, 1) + ' kN (N_M cực = ' + fmt(q.polar, 1) + ' kN)');
        var H = (st.nr - 1) * st.p / 2;
        L.view(ui, B, [-260, H + 100, 340, -H - 70], 0.66, 460, draw);
      } else {
        var kq = r.keo;
        lab(1, 'Σl_i² ; l_1 (hàng xa nhất)'); out('a', fmt(kq.sum, 0) + ' mm² ; ' + fmt(kq.l1, 0) + ' mm');
        lab(2, 'N_max = M l_1/(m Σl_i²)'); out('b', fmt(kq.Nt, 1) + ' kN');
        lab(3, 'Điều kiện'); out('c', 'N_max ≤ [N]_tb = ' + fmt(c.tb, 1) + ' kN');
        var Hk = st.nrk * st.pk;
        L.view(ui, B, [-260, Hk + 140, 360, -70], 0.66, 460, draw);
      }
      out('u', L.ok(r.u));
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
