(function () {
  'use strict';
  /* Khung nhiều tầng: bố trí hoạt tải bất lợi kiểu bàn cờ cho mômen dương giữa nhịp hoặc mômen âm đầu dầm.
     Hình dạng Müller-Breslau tính bằng bộ giải: đặt khớp tại mặt cắt và tác dụng cặp ngẫu lực ngược chiều hai bên khớp. */
  GeoWidget.register('ch14_ban_co', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { ns: cfg.ns || 3, nb: cfg.nb || 3, k: cfg.k || 2, j: cfg.j || 2, t: cfg.t || 'mid', q: cfg.q != null ? cfg.q : 20, h: 3.6, b: 6, show: 'shape' };
    var st = JSON.parse(JSON.stringify(D0)), sl = {}, EI = 4e4;
    ui.select({ label: 'Mục tiêu', value: st.t, options: [['mid', 'M dương lớn nhất giữa nhịp dầm'], ['end', 'M âm lớn nhất ở đầu trái dầm']], onChange: function (v) { st.t = v; redraw(); } });
    function S(k, label, min, max, step, unit) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('ns', 'Số tầng', 1, 5, 1, '');
    S('nb', 'Số nhịp', 2, 4, 1, '');
    S('k', 'Dầm xét: tầng (sàn) số', 1, 5, 1, '');
    S('j', 'Dầm xét: nhịp số', 1, 4, 1, '');
    S('q', 'Hoạt tải q trên dầm', 0, 40, 1, 'kN/m');
    ui.select({ label: 'Hình vẽ', value: st.show, options: [['shape', 'Hình dạng Müller-Breslau'], ['M', 'Biểu đồ M dưới hoạt tải bàn cờ']], onChange: function (v) { st.show = v; redraw(); } });
    var out = ui.readout([['cnt', 'Số dầm được chất tải'], ['pat', 'M tại mặt cắt: tải bàn cờ'], ['all', 'M tại mặt cắt: tải phủ kín mọi dầm'], ['gain', 'Bàn cờ so với phủ kín']]);
    var md, base, gir, pat, shape, resPat;
    function frame(splitMid, releaseEnd) {
      var ns = st.ns, nb = st.nb, nodes = [], members = [], supports = [], cols = [], girs = [], id = function (k, c) { return k * (nb + 1) + c; };
      for (var k = 0; k <= ns; k++) for (var c = 0; c <= nb; c++) nodes.push([c * st.b, k * st.h]);
      for (var s = 1; s <= ns; s++) for (c = 0; c <= nb; c++) { cols.push(members.length); members.push({ i: id(s - 1, c), j: id(s, c), EI: EI, EA: 1e7 }); }
      var target = null;
      for (k = 1; k <= ns; k++) for (var j = 0; j < nb; j++) {
        var isT = k === Math.min(st.k, ns) && j === Math.min(st.j, nb) - 1;
        if (isT && splitMid) {
          nodes.push([(j + 0.5) * st.b, k * st.h]); var mid = nodes.length - 1;
          girs.push({ k: k, j: j, m: [members.length, members.length + 1] });
          target = { mL: members.length, mR: members.length + 1, node: mid };
          members.push({ i: id(k, j), j: mid, EI: EI, EA: 1e7, hinge: [false, true] }, { i: mid, j: id(k, j + 1), EI: EI, EA: 1e7 });
        } else {
          girs.push({ k: k, j: j, m: [members.length] });
          if (isT) target = { m: members.length, node: id(k, j) };
          members.push({ i: id(k, j), j: id(k, j + 1), EI: EI, EA: 1e7, hinge: [isT && releaseEnd, false] });
        }
      }
      for (c = 0; c <= nb; c++) supports.push({ n: id(0, c), type: 'fixed', dir: [0, -1] });
      return { nodes: nodes, members: members, supports: supports, loads: [], EI: EI, EA: 1e7, girs: girs, target: target };
    }
    function targetM(r, f) {          // M tại mặt cắt mục tiêu trên khung nguyên (không tách)
      var t = f.target;
      if (st.t === 'mid') { var o = r.mem[t.m]; return o.M(o.L / 2); }
      return r.mem[t.m].M(0);
    }
    function compute() {
      st.k = Math.min(st.k, st.ns); st.j = Math.min(st.j, st.nb);
      base = frame(false, false);
      gir = base.girs.map(function (g) {
        var f = JSON.parse(JSON.stringify(base)); f.loads = [{ t: 'wg', m: g.m[0], w: 1 }];
        var r = GeoWidget.Frame.solve(f); return r.ok ? targetM(r, base) : 0;
      });
      var want = st.t === 'mid' ? 1 : -1;
      pat = gir.map(function (c) { return c * want > 1e-9; });
      var fp = JSON.parse(JSON.stringify(base)); fp.loads = [];
      base.girs.forEach(function (g, i) { if (pat[i]) fp.loads.push({ t: 'wg', m: g.m[0], w: st.q }); });
      resPat = GeoWidget.Frame.solve(fp); fp.res = resPat; md = fp;
      // hình dạng Müller-Breslau: khung có khớp tại mặt cắt, cặp ngẫu lực đơn vị
      var fs = frame(st.t === 'mid', st.t === 'end'), t = fs.target;
      if (st.t === 'mid') fs.loads = [{ t: 'P', n: t.node, Mz: 1 }, { t: 'Mm', m: t.mL, a: (st.b / 2) * (1 - 1e-6), M: -1 }];
      else fs.loads = [{ t: 'P', n: t.node, Mz: 1 }, { t: 'Mm', m: t.m, a: st.b * 1e-6, M: -1 }];
      var rs = GeoWidget.Frame.solve(fs);
      // định hướng: tung độ (độ võng trung bình của dầm) phải cùng dấu với ảnh hưởng của tải trên dầm đó
      var dot = 0;
      if (rs.ok) fs.girs.forEach(function (g, i) { var v = 0; g.m.forEach(function (mi) { var o = rs.mem[mi]; for (var u = 1; u < 10; u++) v += o.v(o.L * u / 10); }); dot += v * gir[i]; });
      shape = { f: fs, r: rs, sgn: dot >= 0 ? 1 : -1 };
    }
    var W = function (x) { return GeoWidget.fmt(x, 1); };
    function bbox() { var w = st.nb * st.b, hh = st.ns * st.h, m = Math.max(w, hh), pad = 0.12 * m; return [-pad, hh + pad * 1.4, w + pad, -pad]; }
    var B = GeoWidget.board2d(ui, { bbox: bbox(), axis: false, grid: false, ratio: 0.75, maxH: 520,
      hint: 'Dầm tô đỏ là dầm được chất hoạt tải. Chấm tím: mặt cắt đang xét. Hình dạng Müller-Breslau: khung có khớp tại mặt cắt, xoay tương đối hai bên khớp (phóng đại; riêng dầm đang xét bị cắt bớt cho vừa hình).', aria: 'Bố trí hoạt tải bàn cờ cho khung nhiều tầng' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), sz = Math.max(st.nb * st.b, st.ns * st.h) / 40;
      base.girs.forEach(function (g, i) {
        if (!pat[i]) return;
        var o = base.members[g.m[0]], a = base.nodes[o.i], b = base.nodes[o.j];
        M.poly([[a[0], a[1] + 0.08], [a[0], a[1] + 0.55], [b[0], b[1] + 0.55], [b[0], b[1] + 0.08]], { fill: C.red, opacity: 0.22, color: C.red, width: 1 });
      });
      if (st.show === 'M') GeoWidget.drawFrame(board, C, md, resPat, { size: sz, diagram: 'M', scale: 0.22 * Math.min(st.b, st.h * 1.5), values: false, showReactions: false, showLoads: false });
      else {
        GeoWidget.drawFrame(board, C, base, null, { size: sz, diagram: 'none', showLoads: false, memberColor: function () { return C.muted; } });
        if (shape.r.ok) {
          // tỷ lệ theo các dầm khác dầm đang xét (dầm đang xét có điểm gãy rất lớn, được cắt bớt) để thấy rõ hình bàn cờ
          var f = shape.f, t = f.target, own = t.mL != null ? [t.mL, t.mR] : [t.m], vm = 1e-15, lim = 0.45 * Math.min(st.b, st.h);
          shape.r.mem.forEach(function (o, mi) { if (own.indexOf(mi) >= 0) return; o.samples.forEach(function (s) { vm = Math.max(vm, Math.abs(s.v)); }); });
          var k = 0.35 * Math.min(st.b, st.h) / vm * shape.sgn, clip = function (v) { return Math.max(-lim, Math.min(lim, v)); };
          shape.r.mem.forEach(function (o, mi) {
            var mm = f.members[mi], a = f.nodes[mm.i], nx = -o.s, ny = o.c, xs = [], ys = [];
            o.samples.forEach(function (s) { var dv = clip(s.v * k), du = clip(s.u * k); xs.push(a[0] + o.c * (s.x + du) + nx * dv); ys.push(a[1] + o.s * (s.x + du) + ny * dv); });
            board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 2.6, fixed: true, highlight: false });
          });
        }
      }
      var t = base.target, o2 = base.members[t.m], p = base.nodes[o2.i], q2 = base.nodes[o2.j];
      M.dot(st.t === 'mid' ? [(p[0] + q2[0]) / 2, p[1]] : [p[0] + st.b * 0.06, p[1]], { size: 5, color: C.purple });
    }
    function redraw() {
      compute();
      var all = 0; gir.forEach(function (c) { all += c * st.q; });
      var pv = 0; gir.forEach(function (c, i) { if (pat[i]) pv += c * st.q; });
      out('cnt', pat.filter(Boolean).length + ' / ' + pat.length);
      out('pat', W(pv) + ' kN·m');
      out('all', W(all) + ' kN·m');
      out('gain', Math.abs(all) > 1e-9 ? 'lớn hơn ' + GeoWidget.fmt(100 * (Math.abs(pv) / Math.abs(all) - 1), 0) + '% về độ lớn' : '—');
      if (B) { B.build(draw); if (B.board) B.board.setBoundingBox(bbox(), true); }
    }
    redraw();
    el.__debug = function () { return { st: st, gir: gir, pat: pat, sgn: shape.sgn, ok: shape.r.ok }; };
  });
})();
