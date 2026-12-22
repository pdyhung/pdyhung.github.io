/* ch05 bài 4: mô hình phân tích nâng 2D theo cách làm trong SACS — dầm treo bằng 2 sling (phần tử thanh EA tương đương) tới nút móc (gối khớp),
   lò xo mềm ở padeye trái để khử chuyển động cứng (quay quanh móc). Giải bằng GeoWidget.Frame.solve. Đơn vị: kN, m. */
(function () {
  'use strict';
  GeoWidget.register('ch05_mo_hinh_nang', function (ui, el) {
    var O = GeoWidget.Off, L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var TUBES = { '762x20': [762, 20], '914x25': [914, 25], '1067x30': [1067, 30] };
    var D = { L: 16, h: 16, Q: 600, P: 400, a: 10, e: 0, tube: '914x25', spring: true, diag: 'M' };
    var st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) {
      ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } });
    }
    sl('L', 'Khoảng cách hai padeye L', 8, 30, 0.1, 1, 'm');
    sl('h', 'Chiều cao móc trên dầm h', 4, 25, 0.1, 1, 'm');
    sl('Q', 'Tải phân bố đều thiết kế (tổng)', 0, 2000, 10, 0, 'kN');
    sl('P', 'Tải tập trung thiết kế (thiết bị)', 0, 1500, 10, 0, 'kN');
    sl('a', 'Vị trí tải tập trung (từ padeye trái)', 0, 30, 0.1, 1, 'm');
    sl('e', 'Móc lệch khỏi đường thẳng đứng qua trọng tâm', -1, 1, 0.05, 2, 'm');
    ctl.tube = ui.select({ label: 'Tiết diện dầm (ống D×t, mm)', value: st.tube, options: [['762x20', '762 × 20'], ['914x25', '914 × 25'], ['1067x30', '1067 × 30']], onChange: function (v) { st.tube = v; redraw(); } });
    ctl.diag = ui.select({ label: 'Biểu đồ', value: st.diag, options: [['M', 'Mômen M'], ['N', 'Lực dọc N'], ['def', 'Biến dạng']], onChange: function (v) { st.diag = v; redraw(); } });
    ctl.spring = ui.checkbox(' Lò xo mềm k = 10 kN/m ở padeye trái', st.spring, function (v) { st.spring = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 1', function () {
      st = Object.assign({}, D); ['L', 'h', 'Q', 'P', 'a', 'e'].forEach(function (k) { ctl[k].set(st[k]); }); ctl.tube.value = st.tube; ctl.diag.value = st.diag; ctl.spring.checked = true; redraw();
    }, 'btn secondary');
    ui.button(row, 'Móc lệch 0,5 m', function () { st.e = 0.5; ctl.e.set(0.5); redraw(); }, 'chip');
    var out = ui.readout([['g', 'Trọng tâm x_G ; móc x_H'], ['T', 'Lực sling trái ; phải'], ['N', 'Lực dọc trong dầm (âm = nén)'], ['M', 'Mômen lớn nhất trong dầm'],
      ['k', 'Phản lực lò xo (so với tổng tải)'], ['uc', 'UC dầm theo API, nội lực × 1,15 (hậu quả)'], ['kl', 'Đánh giá mô hình']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-3, 20, 20, -5], axis: false, grid: false, ratio: 0.72, maxH: 480,
      hint: 'Dầm treo bằng hai sling (phần tử thanh) vào nút móc · Vàng: lò xo mềm · Số trên sling: lực dọc (kN)', aria: 'Mô hình nâng 2D và biểu đồ nội lực' });
    var cur = null;
    function model() {
      st.a = Math.min(st.a, st.L);
      var tb = TUBES[st.tube], s = O.tube(tb[0], tb[1]), EI = O.E * 1e3 * s.I * 1e-12, EA = O.E * 1e3 * s.A * 1e-6;
      var tot = st.Q + st.P, xg = tot > 0 ? (st.Q * st.L / 2 + st.P * st.a) / tot : st.L / 2, xh = xg + st.e;
      var sup = [{ n: 2, type: 'pin' }];
      if (st.spring) sup.push({ n: 0, type: 'free', kx: 10, ky: 10 });
      var loads = [];
      if (st.Q > 0) loads.push({ t: 'wg', m: 0, w: st.Q / st.L });
      if (st.P > 0) loads.push({ t: 'Pg', m: 0, a: st.a, Fx: 0, Fy: -st.P });
      return { m: { nodes: [[0, 0], [st.L, 0], [xh, st.h]], members: [{ i: 0, j: 1, type: 'frame', EI: EI, EA: EA }, { i: 0, j: 2, type: 'truss', EA: 2e5 }, { i: 1, j: 2, type: 'truss', EA: 2e5 }],
        supports: sup, loads: loads }, xg: xg, xh: xh, tb: tb, tot: tot };
    }
    function calc() {
      var mm = model(), r = GeoWidget.Frame.solve(mm.m), c = { mm: mm, r: r, xg: mm.xg, xh: mm.xh, tot: mm.tot };
      if (!r || !r.ok) { c.ok = false; return c; }
      c.ok = true;
      var b = r.mem[0], Mx = 0;
      for (var i = 0; i <= 400; i++) { var x = st.L * i / 400, M = b.M(x); if (Math.abs(M) > Math.abs(Mx)) Mx = M; }
      c.M = Mx; c.N = b.N(st.L / 2); c.T1 = r.mem[1].N(0); c.T2 = r.mem[2].N(0);
      c.ks = st.spring ? 10 * Math.hypot(r.d[0][0], r.d[0][1]) : 0; c.kp = c.tot > 0 ? 100 * c.ks / c.tot : 0;
      var u = O.api.uc({ D: mm.tb[0], t: mm.tb[1], Fy: 345, L: st.L, K: 1, N: Math.max(0, -c.N) * 1.15, My: Mx * 1.15 });
      c.uc = u.uc; c.u = u;
      return c;
    }
    function draw(board, C) {
      var c = cur, M = GeoWidget.mech(board, C), mm = c.mm.m;
      if (c.ok) {
        var big = Math.max(Math.abs(c.M), 1);
        GeoWidget.drawFrame(board, C, mm, c.r, { size: 0.45, diagram: st.diag, scale: st.diag === 'M' ? 3.2 : st.diag === 'N' ? 1.5 : 1, showReactions: false, values: true, defScale: 1 });
      } else {
        mm.members.forEach(function (m) { M.line(mm.nodes[m.i], mm.nodes[m.j], { color: C.muted, width: 2, dash: 2 }); });
      }
      if (st.spring) {
        var p = [0, 0], zz = [];
        for (var k = 0; k <= 8; k++) zz.push([p[0] - 0.25 * k, p[1] + (k % 2 ? 0.25 : -0.25) * (k > 0 && k < 8 ? 1 : 0)]);
        board.create('curve', [zz.map(function (q) { return q[0]; }), zz.map(function (q) { return q[1]; })], { strokeColor: C.yellow, strokeWidth: 2, fixed: true, highlight: false });
        M.text([-1.2, -0.7], 'k', { color: C.yellow, size: 13 });
      }
      M.dot([c.xg, 2.8], { size: 5, color: C.purple }); M.text([c.xg - 0.5, 2.8], 'G', { color: C.purple, size: 12, ax: 'right' });
      M.line([c.xg, 2.8], [c.xg, st.h], { color: C.purple, width: 1, dash: 2 });
      if (c.ok && st.diag !== 'N') {
        var hx = c.xh;
        M.text([hx / 2 - 0.6, st.h / 2], 'T = ' + fmt(c.T1, 0), { color: C.orange, size: 12, ax: 'right' });
        M.text([(hx + st.L) / 2 + 0.6, st.h / 2], 'T = ' + fmt(c.T2, 0), { color: C.orange, size: 12, ax: 'left' });
      }
    }
    function redraw() {
      cur = calc();
      var c = cur;
      out('g', fmt(c.xg, 2) + ' ; ' + fmt(c.xh, 2) + ' m');
      if (!c.ok) {
        ['T', 'N', 'M', 'k', 'uc'].forEach(function (k) { out(k, '—'); });
        out('kl', 'ma trận độ cứng suy biến: vật quay tự do quanh móc. Thêm lò xo mềm.');
      } else {
        out('T', fmt(c.T1, 1) + ' ; ' + fmt(c.T2, 1) + ' kN');
        out('N', fmt(c.N, 1) + ' kN');
        out('M', fmt(c.M, 0) + ' kN·m');
        out('k', st.spring ? fmt(c.ks, 1) + ' kN = ' + fmt(c.kp, 2) + ' %' : 'không dùng');
        out('uc', L5.ucText(c.uc));
        out('kl', c.kp < 0.1 ? 'lò xo gần như không chịu lực: móc đúng trên trọng tâm ✓' : 'lò xo chịu ' + fmt(c.kp, 1) + ' % tải: móc chưa nằm trên trọng tâm, sửa toạ độ móc ✗');
      }
      L5.view(ui, Bd, [-3, st.h + 2, st.L + 3, -4.5], 0.72, 480, draw);
    }
    redraw();
    el.__debug = function () { return cur.ok ? { xg: cur.xg, T1: cur.T1, T2: cur.T2, N: cur.N, M: cur.M, ks: cur.ks, kp: cur.kp, uc: cur.uc } : { ok: false }; };
  });
})();
