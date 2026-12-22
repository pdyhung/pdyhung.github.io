/* ch02_chon.js — Chọn bằng nhấp 1/2/3 lần, quét hai chiều, Ctrl / Ctrl+Shift / Shift (SVG, hình phẳng). */
(function () {
  'use strict';
/* Mô hình: khối nhà phẳng gồm 3 ô liền nhau (chung cạnh) và một tam giác rời */
  var V = { a: [60, 90], b: [200, 90], c: [340, 90], d: [480, 90], e: [60, 280], f: [200, 280], g: [340, 280], h: [480, 280], p: [520, 320], q: [620, 320], r: [570, 230] };
  var E = [['a', 'b'], ['b', 'c'], ['c', 'd'], ['e', 'f'], ['f', 'g'], ['g', 'h'], ['a', 'e'], ['b', 'f'], ['c', 'g'], ['d', 'h'], ['p', 'q'], ['q', 'r'], ['r', 'p']];
  var F = [['a', 'b', 'f', 'e'], ['b', 'c', 'g', 'f'], ['c', 'd', 'h', 'g'], ['p', 'q', 'r']];
  var FE = F.map(function (fc) { return fc.map(function (v, i) { var w = fc[(i + 1) % fc.length]; return E.findIndex(function (e) { return (e[0] === v && e[1] === w) || (e[0] === w && e[1] === v); }); }); });
  var NS = 'http://www.w3.org/2000/svg';
  function node(tag, at, parent) { var n = document.createElementNS(NS, tag); for (var k in at) n.setAttribute(k, at[k]); parent.appendChild(n); return n; }
  GeoWidget.register('ch02_chon', function (ui, el) {
    var st = { sel: {}, clicks: 1, mod: 'new', drag: null, msg: 'Bấm vào một mặt hoặc cạnh, hoặc kéo khung.' };
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 660 380'); svg.style.cssText = 'width:100%;height:auto;touch-action:none;cursor:crosshair;display:block'; ui.stage.appendChild(svg); ui.stage.style.minHeight = '0';
    ui.select({ label: 'Số lần nhấp', value: '1', options: [['1', '1 lần: một đối tượng'], ['2', '2 lần: mặt và cạnh bao'], ['3', '3 lần: cả khối dính liền']], onChange: function (v) { st.clicks = +v; } });
    ui.select({ label: 'Phím giữ', value: 'new', options: [['new', 'Không giữ: chọn mới'], ['add', 'Ctrl: thêm (+)'], ['sub', 'Ctrl + Shift: bớt (−)'], ['tog', 'Shift: đảo (±)']], onChange: function (v) { st.mod = v; } });
    var row = ui.row('Thử nhanh');
    ui.button(row, 'Quét trái → phải', function () { box([30, 60], [360, 300]); }, 'chip');
    ui.button(row, 'Quét phải → trái', function () { box([360, 300], [30, 60]); }, 'chip');
    ui.button(row, 'Bỏ chọn hết', function () { st.sel = {}; st.msg = 'Đã bỏ chọn (Ctrl + T).'; draw(); }, 'chip');
    var out = ui.readout([['n', 'Đang chọn'], ['msg', 'Giải thích']]);
    function inPoly(p, poly) { var ins = false; for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) ins = !ins; } return ins; }
    function segDist(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); }
    function hit(p) {
      for (var i = 0; i < E.length; i++) if (segDist(p, V[E[i][0]], V[E[i][1]]) < 9) return { k: 'e', i: i };
      for (var j = 0; j < F.length; j++) if (inPoly(p, F[j].map(function (v) { return V[v]; }))) return { k: 'f', i: j };
      return null;
    }
    function connected(h) {
      var verts = {}; (h.k === 'e' ? E[h.i] : F[h.i]).forEach(function (v) { verts[v] = 1; });
      var grow = true; while (grow) { grow = false; E.forEach(function (e) { if (verts[e[0]] !== verts[e[1]]) { verts[e[0]] = verts[e[1]] = 1; grow = true; } }); }
      var r = []; E.forEach(function (e, i) { if (verts[e[0]]) r.push('e' + i); }); F.forEach(function (f, i) { if (verts[f[0]]) r.push('f' + i); }); return r;
    }
    function expand(h) {
      if (st.clicks === 3) return connected(h);
      var r = [h.k + h.i];
      if (st.clicks === 2) {
        if (h.k === 'f') FE[h.i].forEach(function (k) { r.push('e' + k); });
        else FE.forEach(function (es, j) { if (es.indexOf(h.i) >= 0) r.push('f' + j); });
      }
      return r;
    }
    function apply(list) {
      if (st.mod === 'new') st.sel = {};
      list.forEach(function (k) { if (st.mod === 'sub') delete st.sel[k]; else if (st.mod === 'tog' && st.sel[k]) delete st.sel[k]; else st.sel[k] = 1; });
    }
    function box(a, b) {
      var x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]), win = b[0] > a[0], list = [];
      function inside(p) { return p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1; }
      function touches(pts) {
        if (pts.some(function (v) { return inside(V[v]); })) return true;
        for (var i = 0; i < pts.length; i++) { var A = V[pts[i]], B = V[pts[(i + 1) % pts.length]]; for (var t = 0; t <= 1; t += 0.01) if (inside([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t])) return true; }
        return pts.length > 2 && inPoly([x0, y0], pts.map(function (v) { return V[v]; }));
      }
      E.forEach(function (e, i) { if (win ? e.every(function (v) { return inside(V[v]); }) : touches(e)) list.push('e' + i); });
      F.forEach(function (f, i) { if (win ? f.every(function (v) { return inside(V[v]); }) : touches(f)) list.push('f' + i); });
      apply(list);
      st.last = { a: a, b: b };
      st.msg = win ? 'Trái → phải (khung liền): chỉ lấy đối tượng NẰM TRỌN trong khung.' : 'Phải → trái (khung đứt): lấy cả đối tượng CHẠM một phần khung.';
      draw();
    }
    function pt(ev) { var r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) * 660 / r.width, (ev.clientY - r.top) * 380 / r.height]; }
    svg.addEventListener('pointerdown', function (ev) { st.drag = { a: pt(ev), b: pt(ev) }; try { svg.setPointerCapture(ev.pointerId); } catch (e) {} });
    svg.addEventListener('pointermove', function (ev) { if (!st.drag) return; st.drag.b = pt(ev); draw(); });
    svg.addEventListener('pointerup', function () {
      if (!st.drag) return; var a = st.drag.a, b = st.drag.b; st.drag = null;
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 8) { box(a, b); return; }
      st.last = null; var h = hit(a);
      if (h) { apply(expand(h)); st.msg = 'Nhấp ' + st.clicks + ' lần vào ' + (h.k === 'f' ? 'một mặt' : 'một cạnh') + '.'; }
      else { if (st.mod === 'new') st.sel = {}; st.msg = 'Nhấp ra chỗ trống: bỏ chọn.'; }
      draw();
    });
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      node('rect', { x: 0, y: 0, width: 660, height: 380, fill: 'var(--surface)' }, svg);
      F.forEach(function (fc, i) {
        var on = st.sel['f' + i];
        node('polygon', { points: fc.map(function (v) { return V[v].join(','); }).join(' '), fill: on ? '#3b82f6' : 'var(--muted)', 'fill-opacity': on ? 0.45 : 0.12, stroke: 'none' }, svg);
      });
      E.forEach(function (e, i) { var on = st.sel['e' + i]; node('line', { x1: V[e[0]][0], y1: V[e[0]][1], x2: V[e[1]][0], y2: V[e[1]][1], stroke: on ? '#2563eb' : 'var(--text)', 'stroke-width': on ? 6 : 2.5, 'stroke-linecap': 'round' }, svg); });
      [['Mặt 1', 130, 190], ['Mặt 2', 270, 190], ['Mặt 3', 410, 190], ['Tam giác rời', 570, 350]].forEach(function (t) { var n = node('text', { x: t[1], y: t[2], 'text-anchor': 'middle', 'font-size': 17, fill: 'var(--text)' }, svg); n.textContent = t[0]; });
      var d = st.drag || st.last;
      if (d) node('rect', { x: Math.min(d.a[0], d.b[0]), y: Math.min(d.a[1], d.b[1]), width: Math.abs(d.b[0] - d.a[0]), height: Math.abs(d.b[1] - d.a[1]), fill: 'none', stroke: 'var(--text)', 'stroke-width': 1.5, 'stroke-dasharray': d.b[0] > d.a[0] ? '' : '8 6' }, svg);
      var ne = 0, nf = 0; for (var k in st.sel) if (k[0] === 'e') ne++; else nf++;
      out('n', nf + ' mặt, ' + ne + ' cạnh'); out('msg', st.msg);
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
