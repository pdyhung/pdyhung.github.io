/* ch14_luoi_tam.js — Lưới chia phần tử tấm, thứ tự nút và hướng trục địa phương (Bài 1). */
(function () {
  'use strict';
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch14_luoi_tam', function (ui, el) {
    var st = { a: 6, b: 2.4, nx: 12, ny: 5, corner: 0, ccw: 1 };
    var g = ui.group('Tấm chữ nhật (mặt phẳng X–Y)');
    [['a', 'Chiều dài a theo X (m)', 0.5, 40, 0.1], ['b', 'Chiều rộng b theo Y (m)', 0.5, 20, 0.1], ['nx', 'Số phần tử theo X', 1, 60, 1], ['ny', 'Số phần tử theo Y', 1, 40, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = (p[0] === 'nx' || p[0] === 'ny') ? Math.max(1, Math.round(v)) : v; draw(); } }, g);
    });
    ui.select({ label: 'Nút 1 của phần tử góc đặt ở', value: '0', options: [['0', 'góc (0; 0)'], ['1', 'góc (a; 0)'], ['2', 'góc (a; b)'], ['3', 'góc (0; b)']], onChange: function (v) { st.corner = +v; draw(); } });
    ui.select({ label: 'Thứ tự nhập nút', value: '1', options: [['1', 'Ngược chiều kim đồng hồ (nhìn từ trên xuống)'], ['-1', 'Cùng chiều kim đồng hồ']], onChange: function (v) { st.ccw = +v; draw(); } });
    var out = ui.readout([['nn', 'Số nút / số phần tử'], ['sz', 'Kích thước phần tử'], ['ar', 'Tỉ số cạnh'], ['rate', 'Đánh giá lưới'], ['dof', 'Số bậc tự do (6/nút)'], ['z', 'Trục z địa phương'], ['x', 'Trục x địa phương']]);
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear(); var mm = MK.dk.mesh(st.a, st.b, st.nx, st.ny);
      var s = Math.min(520 / st.a, 200 / st.b), x0 = 40, y0 = 36, w = st.a * s, h = st.b * s, i;
      function X(x) { return x0 + x * s; } function Y(y) { return y0 + h - y * s; }
      K.el('rect', { x: x0, y: y0, width: w, height: h, fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2.5 });
      var stepx = Math.max(1, Math.ceil(st.nx / 60)), stepy = Math.max(1, Math.ceil(st.ny / 40));
      for (i = 1; i < st.nx; i += stepx) K.line(X(st.a * i / st.nx), y0, X(st.a * i / st.nx), y0 + h, { stroke: C.blue, 'stroke-width': 1, opacity: 0.7 });
      for (i = 1; i < st.ny; i += stepy) K.line(x0, Y(st.b * i / st.ny), x0 + w, Y(st.b * i / st.ny), { stroke: C.blue, 'stroke-width': 1, opacity: 0.7 });
      /* phần tử ở góc được chọn */
      var dx = mm.dx, dy = mm.dy, cx0 = (st.corner === 1 || st.corner === 2) ? st.a - dx : 0, cy0 = (st.corner >= 2) ? st.b - dy : 0;
      var cell = [[cx0, cy0], [cx0 + dx, cy0], [cx0 + dx, cy0 + dy], [cx0, cy0 + dy]];
      K.poly(cell.map(function (p) { return [X(p[0]), Y(p[1])]; }), { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 3 });
      K.text(x0, y0 - 12, 'Mặt bằng tấm a × b = ' + MK.f(st.a, 1) + ' × ' + MK.f(st.b, 1) + ' m, lưới ' + st.nx + ' × ' + st.ny, { 'font-size': 19, fill: C.text });
      /* thứ tự nút */
      var seq = []; for (i = 0; i < 4; i++) seq.push(cell[((st.corner + st.ccw * i) % 4 + 4) % 4]);
      /* hình phóng to */
      var big = 118, sc = big / Math.max(dx, dy), bw = dx * sc, bh = dy * sc, bx = 60, by = 290;
      function BX(x) { return bx + (x - cx0) * sc; } function BY(y) { return by + bh - (y - cy0) * sc; }
      K.poly(cell.map(function (p) { return [BX(p[0]), BY(p[1])]; }), { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 3 });
      var mx = bx + bw / 2, my = by + bh / 2;
      seq.forEach(function (p, k) {
        var px = BX(p[0]), py = BY(p[1]), ox = px > mx ? 14 : -14, oy = py > my ? 22 : -10;
        K.circle(px, py, 5, { fill: C.text });
        K.text(px + ox, py + oy, String(k + 1), { 'font-size': 22, 'text-anchor': 'middle', fill: C.red, 'font-weight': 'bold' });
      });
      var vx = seq[1][0] - seq[0][0], vy = seq[1][1] - seq[0][1], vl = Math.hypot(vx, vy); vx /= vl; vy /= vl;
      var ux = -st.ccw * vy, uy = st.ccw * vx; /* y địa phương = z × x */
      K.arrow(mx, my, mx + 48 * vx, my - 48 * vy, C.red, 3); K.text(mx + 56 * vx, my - 56 * vy + 6, 'x', { 'font-size': 22, fill: C.red, 'font-weight': 'bold' });
      K.arrow(mx, my, mx + 48 * ux, my - 48 * uy, C.green, 3); K.text(mx + 56 * ux, my - 56 * uy + 6, 'y', { 'font-size': 22, fill: C.green, 'font-weight': 'bold' });
      var zx = 260, zy = 350;
      K.circle(zx, zy, 20, { fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      if (st.ccw > 0) K.circle(zx, zy, 5, { fill: C.blue }); else { K.line(zx - 12, zy - 12, zx + 12, zy + 12, { stroke: C.blue, 'stroke-width': 3 }); K.line(zx - 12, zy + 12, zx + 12, zy - 12, { stroke: C.blue, 'stroke-width': 3 }); }
      K.text(zx + 32, zy + 7, st.ccw > 0 ? 'z hướng lên (+Z)' : 'z hướng xuống (−Z)', { 'font-size': 20, fill: C.blue });
      K.text(240, by + 10, 'Phần tử góc, phóng to', { 'font-size': 19, fill: C.orange });
      K.text(240, 400, 'x (đỏ): từ nút 1 sang nút 2', { 'font-size': 19, fill: C.red });
      K.text(240, 428, 'y (xanh lá) = z × x', { 'font-size': 19, fill: C.green });
      out('nn', mm.nodes + ' / ' + mm.elems);
      out('sz', MK.f(mm.dx, 2) + ' × ' + MK.f(mm.dy, 2) + ' m');
      out('ar', MK.f(mm.ar, 2));
      out('rate', mm.ar <= 2 ? 'Tốt (≤ 2)' : mm.ar <= 4 ? 'Chấp nhận (2–4)' : 'Xấu (> 4): chia lại');
      out('dof', String(mm.dof));
      out('z', st.ccw > 0 ? 'lên (+Z)' : 'xuống (−Z)');
      out('x', 'từ nút 1 sang nút 2');
      st.res = mm;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
