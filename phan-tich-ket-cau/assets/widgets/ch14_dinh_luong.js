(function () {
  'use strict';
  /* Đường ảnh hưởng định lượng của dầm liên tục: đặt lực đơn vị lần lượt tại nhiều vị trí, giải bằng bộ giải độ cứng.
     Tung độ, diện tích dương/âm, giá trị lớn nhất/nhỏ nhất dưới tĩnh tải g (toàn dầm) + hoạt tải q (đặt theo dấu ĐAH), lực di động P. */
  GeoWidget.register('ch14_dinh_luong', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { n: cfg.n || 3, L: cfg.L || 6, q: cfg.q || 'M', s: cfg.s != null ? cfg.s : 1, x: cfg.x != null ? cfg.x : 0.5, g: cfg.g != null ? cfg.g : 10, ql: cfg.ql != null ? cfg.ql : 15, P: cfg.P != null ? cfg.P : 50, xr: cfg.xr != null ? cfg.xr : 0.5, ends: cfg.ends || 'pin' };
    var st = JSON.parse(JSON.stringify(D0)), sl = {};
    var QN = { R: 'Phản lực tại gối', Ms: 'Mômen tại gối', M: 'Mômen tại mặt cắt', V: 'Lực cắt tại mặt cắt' };
    ui.select({ label: 'Đại lượng', value: st.q, options: Object.keys(QN).map(function (k) { return [k, QN[k]]; }), onChange: function (v) { st.q = v; redraw(); } });
    ui.select({ label: 'Hai đầu dầm', value: st.ends, options: [['pin', 'Gối khớp, gối di động'], ['fixed', 'Ngàm hai đầu']], onChange: function (v) { st.ends = v; redraw(); } });
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('n', 'Số nhịp', 2, 4, 1, '');
    S('L', 'Nhịp L (bằng nhau)', 3, 10, 0.5, 'm', 1);
    S('s', 'Gối số (từ 0 ở trái)', 0, 4, 1, '');
    S('x', 'Mặt cắt (theo nhịp, vd 0,5 = giữa nhịp 1)', 0.05, 3.95, 0.05, '', 2);
    S('g', 'Tĩnh tải g (toàn dầm)', 0, 40, 1, 'kN/m');
    S('ql', 'Hoạt tải q (đặt từng đoạn)', 0, 40, 1, 'kN/m');
    S('P', 'Lực di động P', 0, 200, 5, 'kN');
    S('xr', 'Đọc tung độ tại (theo nhịp)', 0, 4, 0.05, '', 2);
    var out = ui.readout([['y', 'Tung độ tại điểm đọc'], ['ar', 'Diện tích dương ; âm'], ['mx', 'Lớn nhất = g·ΣA + q·A⁺'], ['mn', 'Nhỏ nhất = g·ΣA + q·A⁻'], ['full', 'Khi g + q phủ kín dầm'], ['P', 'Lực P đặt ở tung độ lớn nhất']]);
    var cb, il, Q, runs, A = {};
    function unit() { return Q.t === 'R' ? 'kN' : Q.t === 'V' ? 'kN' : 'kN·m'; }
    function ilUnit() { return Q.t === 'M' ? 'm' : ''; }
    function getQ() {
      var s = Math.min(st.s, st.n);
      if (st.q === 'R') return { t: 'R', s: s };
      if (st.q === 'Ms') return { t: 'M', x: s * st.L, sup: true };
      var u = Math.min(st.x, st.n - 0.05);
      if (st.q === 'V' && Math.abs(u - Math.round(u)) < 0.02) u = Math.round(u) + 0.05;
      return { t: st.q, x: u * st.L };
    }
    function value(r) {
      if (Q.t === 'R') return r.R[cb.supN[Q.s]][1];
      var k = cb.near(Q.x);
      if (Q.t === 'M') return k > 0 ? r.mem[k - 1].M(r.mem[k - 1].L) : r.mem[0].M(0);
      return k < r.mem.length ? r.mem[k].V(0) : r.mem[k - 1].V(r.mem[k - 1].L);
    }
    function loadOn(sign, w) {          // tải phân bố đặt đúng trên các đoạn có tung độ cùng dấu (cắt tại điểm 0 của ĐAH)
      var loads = [];
      runs.forEach(function (rn) {
        if (sign && rn[2] !== sign) return;
        cb.members.forEach(function (m, mi) {
          var x1 = cb.xs[m.i], x2 = cb.xs[m.j], a = Math.max(x1, rn[0]), b = Math.min(x2, rn[1]);
          if (b - a > 1e-9) loads.push({ t: 'wg', m: mi, w: w, a: a - x1, b: b - x1 });
        });
      });
      return loads;
    }
    function compute() {
      Q = getQ();
      var sp = []; for (var i = 0; i < st.n; i++) sp.push(st.L);
      var sup = []; for (i = 0; i <= st.n; i++) sup.push(i === 0 ? (st.ends === 'fixed' ? 'fixed' : 'pin') : (i === st.n && st.ends === 'fixed' ? 'fixed' : 'roller'));
      cb = GeoWidget.ch14.contBeam(sp, { m: 12, sup: sup, extra: Q.x != null ? [Q.x] : [] });
      il = GeoWidget.ch14.influence(cb, Q);
      runs = GeoWidget.ch14.signRuns(il);
      var M0 = function (loads) { var r = GeoWidget.Frame.solve(cb.model(loads)); return r.ok ? value(r) : NaN; };
      A.pos = M0(loadOn(1, 1)); A.neg = M0(loadOn(-1, 1)); A.net = M0(loadOn(0, 1));
      A.ymax = -1e9; A.ymin = 1e9; il.forEach(function (p) { if (p[1] > A.ymax) { A.ymax = p[1]; A.xmax = p[0]; } if (p[1] < A.ymin) { A.ymin = p[1]; A.xmin = p[0]; } });
    }
    function ordAt(x) {
      for (var i = 0; i < il.length - 1; i++) { var a = il[i], b = il[i + 1]; if (x >= a[0] - 1e-9 && x <= b[0] + 1e-9 && b[0] > a[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
      return il[il.length - 1][1];
    }
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 4.4, 31.5, -5.2], axis: false, grid: false, keepAspect: false, ratio: 0.55, maxH: 420,
      hint: 'Đường ảnh hưởng tính bằng bộ giải độ cứng với lực đơn vị đặt tại từng điểm chia (12 điểm mỗi nhịp). Cam: phần dương, xanh: phần âm. Chấm tím: điểm đọc tung độ.', aria: 'Đường ảnh hưởng định lượng của dầm liên tục' });
    function draw(board, C) {
      var Lt = cb.L, s = 30 / Lt, X = function (x) { return x * s; }, M = GeoWidget.mech(board, C), sz = 0.4, yb = 2.6, y0 = -1.0;
      var mx = Math.max(Math.abs(A.ymax), Math.abs(A.ymin)) || 1, k = 2.6 / mx;
      M.line([X(0), yb], [X(Lt), yb], { width: 4 });
      cb.supX.forEach(function (x, i) {
        var t = cb.supports[i].type;
        if (t === 'fixed') { var d = i === 0 ? -1 : 1; M.hatch([X(x), yb - sz * 1.5], [X(x), yb + sz * 1.5], [d, 0], sz * 0.7, 6); }
        else if (t === 'pin') M.pin([X(x), yb], sz); else M.roller([X(x), yb], sz);
        M.text([X(x), yb - 1.1], String(i), { color: C.muted, size: 12 });
      });
      if (Q.x != null) M.line([X(Q.x), yb + 0.8], [X(Q.x), y0 - 2.9], { color: C.purple, width: 1, dash: 2 });
      M.line([X(0), y0], [X(Lt), y0], { color: C.muted, width: 1 });
      runs.forEach(function (r) {
        if (!r[2]) return;
        var poly = [[X(r[0]), y0]];
        il.forEach(function (p) { if (p[0] >= r[0] - 1e-9 && p[0] <= r[1] + 1e-9) poly.push([X(p[0]), y0 + p[1] * k]); });
        poly.push([X(r[1]), y0]);
        if (poly.length > 2) M.poly(poly, { fill: r[2] > 0 ? C.fillOrange : C.fillBlue, opacity: 1, color: 'none', width: 0 });
      });
      board.create('curve', [il.map(function (p) { return X(p[0]); }), il.map(function (p) { return y0 + p[1] * k; })], { strokeColor: C.text, strokeWidth: 2.4, fixed: true, highlight: false });
      // nhãn tung độ lớn nhất / nhỏ nhất và giữa mỗi nhịp
      var lab = [[A.xmax, A.ymax], [A.xmin, A.ymin]], used = [];
      for (var i = 0; i < st.n; i++) { var xm = (i + 0.5) * st.L; lab.push([xm, ordAt(xm)]); }
      lab.forEach(function (p) {
        if (Math.abs(p[1]) < mx * 0.04) return;
        if (used.some(function (u) { return Math.abs(u - p[0]) < st.L * 0.18; })) return; used.push(p[0]);
        M.dot([X(p[0]), y0 + p[1] * k], { size: 2.5, color: C.text });
        M.text([X(p[0]), y0 + p[1] * k + (p[1] >= 0 ? 0.45 : -0.45)], GeoWidget.fmt(p[1], 3), { size: 12, color: p[1] >= 0 ? C.orange : C.blue });
      });
      var xr = Math.min(st.xr, st.n) * st.L, yr = ordAt(xr);
      M.dot([X(xr), y0 + yr * k], { size: 4.5, color: C.purple });
      M.text([X(0) + 0.1, y0 - 3.5], 'ĐAH ' + QN[st.q].toLowerCase() + (ilUnit() ? ' (m)' : ''), { color: C.muted, size: 12, ax: 'left' });
    }
    function redraw() {
      compute();
      var u = unit(), xr = Math.min(st.xr, st.n) * st.L, f2 = function (v) { return GeoWidget.fmt(v, 2); };
      out('y', GeoWidget.fmt(ordAt(xr), 4) + (ilUnit() ? ' m' : '') + ' tại x = ' + f2(xr) + ' m');
      out('ar', GeoWidget.fmt(A.pos, 3) + ' ; ' + GeoWidget.fmt(A.neg, 3) + (Q.t === 'M' ? ' m²' : ' m'));
      out('mx', f2(st.g * A.net + st.ql * A.pos) + ' ' + u);
      out('mn', f2(st.g * A.net + st.ql * A.neg) + ' ' + u);
      out('full', f2((st.g + st.ql) * A.net) + ' ' + u);
      out('P', f2(st.P * (Math.abs(A.ymax) >= Math.abs(A.ymin) ? A.ymax : A.ymin)) + ' ' + u + ' (tại x = ' + f2(Math.abs(A.ymax) >= Math.abs(A.ymin) ? A.xmax : A.xmin) + ' m)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, A: A, Q: Q }; };
  });
})();
