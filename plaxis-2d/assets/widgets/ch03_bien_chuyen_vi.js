/* ch03_bien_chuyen_vi.js — Điều kiện biên chuyển vị trên lưới T6: số bậc tự do bị chặn, chuyển động cứng còn lại, biên đối xứng */
(function () {
  'use strict';
  /* nx, ny: số ô lưới (mỗi ô 2 tam giác T6); trả về số nút bị chặn và hạng của hệ ràng buộc chuyển động cứng */
  function phanTich(s) {
    var nx = s.sym ? Math.ceil(s.nx / 2) : s.nx, sx = 2 * nx, sy = 2 * s.ny, i, j, cx = 0, cy = 0, rows = [];
    for (i = 0; i <= sx; i++) for (j = 0; j <= sy; j++) {
      var fx = (i === 0 && s.left) || (i === sx && s.right) || (j === sy && s.bx), fy = (j === sy && s.by) || (j === 0 && s.top);
      if (fx) { cx++; rows.push([1, 0, -(sy / 2 - j) / sy]); } /* y tính hướng lên: j = sy là đáy */
      if (fy) { cy++; rows.push([0, 1, (i - sx / 2) / sx]); }
    }
    /* hạng của ma trận ràng buộc 3 cột (khử Gauss nhỏ) */
    var M = rows.map(function (r) { return r.slice(); }), rank = 0, c, k, p;
    for (c = 0; c < 3; c++) {
      p = -1; for (k = rank; k < M.length; k++) if (Math.abs(M[k][c]) > 1e-9) { p = k; break; }
      if (p < 0) continue; var t = M[p]; M[p] = M[rank]; M[rank] = t;
      for (k = rank + 1; k < M.length; k++) { var f = M[k][c] / M[rank][c]; if (f) for (var q = c; q < 3; q++) M[k][q] -= f * M[rank][q]; }
      rank++;
    }
    var modes = []; if (!s.left && !s.right && !s.bx) modes.push('tịnh tiến ngang'); if (!s.by && !s.top) modes.push('tịnh tiến đứng');
    if (rank < 3 && modes.length === 0) modes.push('xoay');
    return { nx: nx, nodes: (sx + 1) * (sy + 1), cx: cx, cy: cy, fixed: cx + cy, rank: rank, modes: modes, sx: sx, sy: sy };
  }
  GeoWidget.register('ch03_bien_chuyen_vi', function (ui, el) {
    var st = { nx: 4, ny: 4, left: true, right: true, bx: true, by: true, top: false, sym: false };
    var g = ui.group('Lưới (T6) và biên');
    ui.number({ label: 'Số ô theo phương ngang nx (nguyên 2–10)', value: st.nx, min: 2, max: 10, step: 1, onChange: function (v) { st.nx = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Số ô theo phương đứng ny (nguyên 2–10)', value: st.ny, min: 2, max: 10, step: 1, onChange: function (v) { st.ny = Math.round(v); draw(); } }, g);
    var boxes = {};
    boxes.left = ui.checkbox('Biên trái: ux = 0', st.left, function (v) { st.left = v; draw(); }, g);
    boxes.right = ui.checkbox('Biên phải: ux = 0', st.right, function (v) { st.right = v; draw(); }, g);
    boxes.bx = ui.checkbox('Đáy: ux = 0', st.bx, function (v) { st.bx = v; draw(); }, g);
    boxes.by = ui.checkbox('Đáy: uy = 0', st.by, function (v) { st.by = v; draw(); }, g);
    boxes.top = ui.checkbox('Mặt đất: uy = 0 (thường là sai)', st.top, function (v) { st.top = v; draw(); }, g);
    boxes.sym = ui.checkbox('Chỉ lập một nửa hố (biên phải là trục đối xứng)', st.sym, function (v) { st.sym = v; draw(); }, g);
    ui.button(ui.row('Đặt nhanh'), 'Standard fixities', function () { st.left = st.right = st.bx = st.by = true; st.top = false; sync(); draw(); });
    function sync() { Object.keys(boxes).forEach(function (k) { boxes[k].checked = st[k]; }); }
    var out = ui.readout([['dof', 'Tổng số ẩn chuyển vị'], ['fx', 'Bị chặn ux | uy'], ['free', 'Số ẩn còn lại'], ['rb', 'Chuyển động cứng còn lại'], ['ev', 'Đánh giá']]);
    var K = MK.svg(ui, 600, 400, draw);
    function draw() {
      var C = K.C(); K.clear(); var a = phanTich(st), x0 = 60, y0 = 60, w = 480, h = 260, sx = a.sx, sy = a.sy, i, j, nx = a.nx, ny = st.ny;
      function X(i) { return x0 + w * i / sx; } function Y(j) { return y0 + h * j / sy; }
      K.el('rect', { x: x0, y: y0, width: w, height: h, fill: C.soil, stroke: C.text, 'stroke-width': 2.5 });
      for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
        var A = [X(2 * i), Y(2 * j)], B = [X(2 * i + 2), Y(2 * j)], T = [X(2 * i), Y(2 * j + 2)], D = [X(2 * i + 2), Y(2 * j + 2)];
        K.poly([A, B, T], { fill: 'none', stroke: C.border }); K.poly([D, B, T], { fill: 'none', stroke: C.border });
      }
      for (i = 0; i <= sx; i++) for (j = 0; j <= sy; j++) {
        var fx = (i === 0 && st.left) || (i === sx && st.right) || (j === sy && st.bx), fy = (j === 0 && st.top) || (j === sy && st.by);
        if (fx) K.circle(X(i) - 0, Y(j), 5.5, { fill: C.red });
        if (fy) K.el('rect', { x: X(i) - 5, y: Y(j) + (j === sy ? 7 : -17), width: 10, height: 10, fill: C.blue });
      }
      K.text(x0 + w / 2, y0 + 30, 'mặt đất (tự do)', { 'text-anchor': 'middle', 'font-size': 18, fill: st.top ? C.red : C.muted });
      K.text(x0, y0 - 14, st.sym ? 'trục đối xứng ở bên phải' : 'mô hình đầy đủ', { 'font-size': 18, fill: C.muted });
      if (st.sym) K.line(x0 + w + 6, y0 - 8, x0 + w + 6, y0 + h + 8, { stroke: C.red, 'stroke-dasharray': '8 6', 'stroke-width': 3 });
      K.circle(70, 372, 6, { fill: C.red }); K.text(84, 379, 'ux = 0', { 'font-size': 18 }); K.el('rect', { x: 195, y: 366, width: 12, height: 12, fill: C.blue }); K.text(215, 379, 'uy = 0', { 'font-size': 18 });
      K.text(310, 379, 'T6: mọi nút kể cả giữa cạnh', { 'font-size': 18, fill: C.muted });
      var rb = a.modes.length ? a.modes.join(', ') : 'không (đủ 3 bậc)', std = st.left && st.right && st.bx && st.by && !st.top, ev;
      if (a.rank < 3) ev = 'THIẾU biên: mô hình trôi, ma trận suy biến'; else if (st.top) ev = 'SAI: chặn mặt đất không cho lún/trồi'; else if (std) ev = 'đúng chuẩn (Standard fixities)'; else if (!st.left || !st.right) ev = 'không có biên bên: đất bên ngoài có thể trôi ngang'; else ev = 'đáy chưa ngàm đủ: khác chuẩn';
      out('dof', MK.f(2 * a.nodes, 0) + (st.sym ? ' (nửa mô hình, nx = ' + nx + ')' : '')); out('fx', a.cx + ' | ' + a.cy + ' (tổng ' + a.fixed + ')'); out('free', MK.f(2 * a.nodes - a.fixed, 0)); out('rb', rb); out('ev', ev);
    }
    draw(); el.__debug = function () { return { st: st, a: phanTich(st) }; };
  });
})();
