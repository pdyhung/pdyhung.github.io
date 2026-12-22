/* ch02 bài 4: điều kiện biên tại đáy biển cho một mặt jacket (khung phẳng, bộ giải GeoWidget.Frame):
   ngàm, khớp, cọc tương đương ngàm ở độ sâu nD dưới đáy biển, lò xo (k_x, k_y, k_r). Lực ngang H tại đỉnh (chia đều hai nút đỉnh).
   Jacket của Bài 1 (d = 60 m, đỉnh +8, w0 = 12 m, 1:8, 4 khoang, giằng X). Chân 1524×40, giằng 762×19, thanh ngang 610×16, cọc 1372×50. */
(function () {
  'use strict';
  GeoWidget.register('ch02_bien', function (ui, el) {
    var J = GeoWidget.ch02, F = GeoWidget.Frame, fmt = GeoWidget.fmt;
    var D = { bc: 'coc', H: 4000, nD: 6, kx: 100, ky: 1000, kr: 10000, mag: 60 };
    var st = Object.assign({}, D), ctl = {};
    var sB = ui.select({ label: 'Điều kiện biên tại đáy biển', value: st.bc, options: [['ngam', 'Ngàm tại đáy biển'], ['khop', 'Khớp tại đáy biển'], ['coc', 'Cọc tương đương, ngàm ở độ sâu nD'], ['loxo', 'Lò xo k_x, k_y, k_r tại đáy biển']], onChange: function (v) { st.bc = v; show(); redraw(); } });
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('H', 'Lực ngang tổng tại đỉnh H', 0, 10000, 100, 0, 'kN');
    sl('nD', 'Độ sâu ngàm giả định n (× D cọc = 1,372 m)', 1, 12, 0.5, 1, '');
    sl('kx', 'Lò xo ngang k_x', 10, 1000, 10, 0, 'MN/m');
    sl('ky', 'Lò xo đứng (dọc cọc) k_y', 100, 5000, 50, 0, 'MN/m');
    sl('kr', 'Lò xo xoay k_r', 1000, 100000, 1000, 0, 'MN·m/rad');
    sl('mag', 'Phóng đại biến dạng khi vẽ', 20, 300, 10, 0, '×');
    var row = ui.row();
    ui.button(row, '↺ Mặc định: cọc tương đương 6D', function () { st = Object.assign({}, D); sB.value = st.bc; Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); show(); redraw(); }, 'btn secondary');
    var out = ui.readout([['u', 'Chuyển vị ngang đỉnh u'], ['cmp', 'So với ngàm tại đáy biển'], ['k', 'Độ cứng ngang H/u'], ['N', 'Phản lực đứng hai chân (kéo ; nén)'], ['M', 'Mômen chân (mỗi chân) ; lực ngang mỗi chân'], ['hc', 'Kiểm tra tay: H·H_j / w_b']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-30, 20, 30, -80], axis: false, grid: false, ratio: 0.95, maxH: 560,
      hint: 'Nét đứt: jacket chưa biến dạng · Xanh: biến dạng (phóng đại) · Nâu nhạt: đất dưới đáy biển · Cọc tương đương: đoạn dưới đáy biển', aria: 'Biến dạng jacket với các điều kiện biên khác nhau' });
    var g = J.jacket({ d: 60, top: 8, w0: 12, n: 8, N: 4, mode: 'prop', brace: 'X' });
    var S = { leg: J.sec(1524, 40), hor: J.sec(610, 16), br: J.sec(762, 19), pile: J.sec(1372, 50) };
    function show() {
      var vis = { nD: st.bc === 'coc', kx: st.bc === 'loxo', ky: st.bc === 'loxo', kr: st.bc === 'loxo' };
      Object.keys(vis).forEach(function (k) { ctl[k].input.parentNode.style.display = vis[k] ? '' : 'none'; });
    }
    function build(bc) {
      var nodes = g.nodes.map(function (p) { return p.slice(); });
      var members = g.members.map(function (m) { var s = S[m.kind] || S.br; return { i: m.i, j: m.j, EI: s.EI, EA: s.EA }; });
      var tl = g.legNodes[0][0], tr = g.legNodes[1][0], base = [g.legNodes[0][g.N], g.legNodes[1][g.N]], sup = [];
      if (bc === 'coc') {
        var Lf = st.nD * 1.372, nb = [];
        base.forEach(function (b, k) { var p = nodes[b], sg = k ? 1 : -1; nodes.push([p[0] + sg * Lf / 8, p[1] - Lf]); members.push({ i: nodes.length - 1, j: b, EI: S.pile.EI, EA: S.pile.EA, pile: true }); nb.push(nodes.length - 1); });
        base = nb; base.forEach(function (n) { sup.push({ n: n, type: 'fixed' }); });
      } else if (bc === 'ngam') base.forEach(function (n) { sup.push({ n: n, type: 'fixed' }); });
      else if (bc === 'khop') base.forEach(function (n) { sup.push({ n: n, type: 'pin' }); });
      else base.forEach(function (n) { sup.push({ n: n, type: 'free', kx: st.kx * 1e3, ky: st.ky * 1e3, kr: st.kr * 1e3 }); });
      var model = { nodes: nodes, members: members, supports: sup, loads: [{ t: 'P', n: tl, Fx: st.H / 2 }, { t: 'P', n: tr, Fx: st.H / 2 }] };
      var r = F.solve(model);
      return { model: model, r: r, tl: tl, tr: tr, base: base, u: r.ok ? (r.d[tl][0] + r.d[tr][0]) / 2 : NaN };
    }
    var cur = null, ref = null;
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), mud = -60, W = 26;
      Mh.poly([[-W, 0], [W, 0], [W, mud], [-W, mud]], { fill: C.fillBlue, color: C.fillBlue, width: 0 });
      Mh.poly([[-W, mud], [W, mud], [W, mud - 18], [-W, mud - 18]], { fill: C.fillOrange, color: C.fillOrange, width: 0 });
      Mh.line([-W, 0], [W, 0], { color: C.blue, width: 2 });
      Mh.line([-W, mud], [W, mud], { color: C.muted, width: 2 });
      Mh.text([-W + 0.5, 1], 'MSL', { color: C.blue, size: 12, ax: 'left', ay: 'bottom' });
      Mh.text([-W + 0.5, mud + 0.8], 'đáy biển', { color: C.muted, size: 12, ax: 'left', ay: 'bottom' });
      if (!cur.r.ok) { Mh.text([0, -30], 'Hệ biến hình', { color: C.red, size: 16 }); return; }
      var vm = 0;
      cur.r.mem.forEach(function (o) { o.samples.forEach(function (s) { vm = Math.max(vm, Math.abs(s.v), Math.abs(s.u)); }); });
      cur.r.d.forEach(function (d) { vm = Math.max(vm, Math.abs(d[0]), Math.abs(d[1])); });
      GeoWidget.drawFrame(board, C, cur.model, cur.r, { size: 1.1, diagram: 'def', defScale: st.mag * vm, showReactions: false, values: false,
        memberColor: function (mi) { return cur.model.members[mi].pile ? C.orange : C.text; } });
      var p = cur.model.nodes[cur.tr];
      Mh.text([p[0] + 2, p[1] + 4], 'u = ' + fmt(cur.u * 1000, 1) + ' mm', { color: C.blue, size: 13, ax: 'left' });
    }
    function redraw() {
      ref = build('ngam'); cur = build(st.bc);
      var c = cur, R = c.r.ok ? c.base.map(function (n) { return c.r.R[n]; }) : null;
      if (!c.r.ok) { ['u', 'cmp', 'k', 'N', 'M', 'hc'].forEach(function (k) { out(k, '—'); }); }
      else {
        out('u', fmt(c.u * 1000, 1) + ' mm');
        out('cmp', '× ' + fmt(c.u / ref.u, 2) + ' (ngàm: ' + fmt(ref.u * 1000, 1) + ' mm)');
        out('k', fmt(st.H / (c.u * 1000), 1) + ' kN/mm');
        out('N', fmt(R[0][1], 0) + ' ; ' + fmt(R[1][1], 0) + ' kN');
        out('M', fmt(Math.abs(R[0][2]), 0) + ' kN·m ; ' + fmt(Math.abs(R[0][0]), 0) + ' kN');
        var Hj = g.levels[0].z - (st.bc === 'coc' ? -60 - st.nD * 1.372 : -60), wbb = st.bc === 'coc' ? g.wb + 2 * st.nD * 1.372 / 8 : g.wb;
        out('hc', fmt(st.H * Hj / wbb, 0) + ' kN (cánh tay đòn ' + fmt(Hj, 1) + ' m, bề rộng ' + fmt(wbb, 2) + ' m)');
      }
      J.view(ui, Bd, [-27, 16, 27, -60 - Math.max(16, st.bc === 'coc' ? st.nD * 1.372 + 4 : 0)], 0.95, 560, draw);
    }
    show(); redraw();
    el.__debug = function () { return { u: cur.u * 1000, uFixed: ref.u * 1000, ratio: cur.u / ref.u, R: cur.r.ok ? cur.base.map(function (n) { return cur.r.R[n]; }) : null }; };
  });
})();
