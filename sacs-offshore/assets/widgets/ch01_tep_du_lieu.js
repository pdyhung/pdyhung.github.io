/* ch01 bài 4: dựng một mặt khung jacket phẳng (mặt X–Z, y = 0, Z hướng lên, z = 0 tại MSL) rồi in danh sách JOINT / MEMBER / GRUP
   dạng MINH HỌA CẤU TRÚC (không đúng cột; cột và định dạng chính xác xem hướng dẫn SACS của phiên bản đang dùng).
   Tên nút 4 ký tự: cao độ i (đáy = 1) → i001 (trái), i002 (phải), i050 (giao điểm giằng X trong khoang), i003 (đỉnh giằng K).
   Giao điểm hai đường chéo của khoang hình thang (đáy w1, đỉnh w2, cao h) ở độ cao h·w1/(w1 + w2) tính từ đáy khoang.
   Tính chiều dài, khối lượng mỗi nhóm (ống O.tube) và trọng lượng bản thân. Mặc định khớp Ví dụ 1–3 của Bài 4. */
(function () {
  'use strict';
  GeoWidget.register('ch01_tep_du_lieu', function (ui, el) {
    var O = GeoWidget.Off, L1 = GeoWidget.ch01s, fmt = GeoWidget.fmt;
    var SZ = { LG1: [[1067, 25], [1219, 32], [1372, 38]], HZ1: [[508, 16], [610, 19], [711, 19]], BR1: [[406, 13], [508, 16], [610, 19]] };
    var D = { pat: 'X', nb: 3, d: 30, top: 5, b: 18, a: 10, LG1: 1, HZ1: 1, BR1: 1, F: 500 }, st = Object.assign({}, D), ctl = {}, sel = {};
    sel.pat = ui.select({ label: 'Dạng giằng', value: st.pat, options: [['X', 'Chữ X (có nút giao)'], ['K', 'Chữ K'], ['D', 'Chéo đơn đổi chiều']], onChange: function (v) { st.pat = v; redraw(); } });
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('nb', 'Số khoang', 1, 5, 1, 0, '');
    sl('d', 'Độ sâu nước (đáy ở z = −d)', 10, 60, 1, 0, 'm');
    sl('b', 'Bề rộng mặt khung ở đáy', 8, 30, 0.5, 1, 'm');
    sl('a', 'Bề rộng ở đỉnh (z = +5 m)', 6, 20, 0.5, 1, 'm');
    sl('F', 'Lực ngang ở nút đỉnh trái (LOADCN 2)', 0, 2000, 50, 0, 'kN');
    ['LG1', 'HZ1', 'BR1'].forEach(function (g) {
      var nm = { LG1: 'Nhóm LG1 (chân)', HZ1: 'Nhóm HZ1 (thanh ngang)', BR1: 'Nhóm BR1 (giằng)' }[g];
      sel[g] = ui.select({ label: nm, value: String(st[g]), options: SZ[g].map(function (s, i) { return [String(i), 'ống ' + s[0] + ' × ' + s[1]]; }), onChange: function (v) { st[g] = +v; redraw(); } });
    });
    var out = ui.readout([['n', 'Số JOINT ; MEMBER ; GRUP'], ['c', 'Nút giao giằng X khoang 1 (z)'], ['L', 'Tổng dài LG1 ; HZ1 ; BR1'], ['m', 'Khối lượng LG1 ; HZ1 ; BR1'], ['w', 'Tổng: khối lượng ; trọng lượng (DEAD)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-20, 10, 20, -36], axis: false, grid: false, ratio: 0.75, maxH: 480,
      hint: 'Mặt khung X–Z (m), z = 0 tại MSL · Chân: đen, thanh ngang: xanh lá, giằng: xanh dương · Nhãn là tên JOINT', aria: 'Mặt khung jacket và tên nút' });
    var pre = document.createElement('pre'); pre.style.cssText = 'font-size:12px;line-height:1.35;max-height:260px;overflow:auto;margin:6px 0 0;padding:8px;border:1px solid var(--border);border-radius:6px;white-space:pre';
    ui.stage.appendChild(pre);
    var cur;
    function build() {
      var H = st.d + st.top, nb = st.nb, Jn = [], M = [], idx = {};
      function nm(i, k) { return String(i + 1) + '0' + k; }
      function z(i) { return -st.d + H * i / nb; }
      function w(i) { return st.b + (st.a - st.b) * i / nb; }
      function J(n, x, zz, fix) { idx[n] = Jn.length; Jn.push({ n: n, x: x, z: zz, fix: !!fix }); }
      var i;
      for (i = 0; i <= nb; i++) { J(nm(i, '01'), -w(i) / 2, z(i), i === 0); J(nm(i, '02'), w(i) / 2, z(i), i === 0); }
      for (i = 0; i < nb; i++) { M.push([nm(i, '01'), nm(i + 1, '01'), 'LG1']); M.push([nm(i, '02'), nm(i + 1, '02'), 'LG1']); }
      for (i = 0; i <= nb; i++) {
        if (st.pat === 'K' && i > 0) { J(nm(i, '03'), 0, z(i)); M.push([nm(i, '01'), nm(i, '03'), 'HZ1']); M.push([nm(i, '03'), nm(i, '02'), 'HZ1']); }
        else M.push([nm(i, '01'), nm(i, '02'), 'HZ1']);
      }
      var zc1 = null;
      for (i = 0; i < nb; i++) {
        if (st.pat === 'X') {
          var w1 = w(i), w2 = w(i + 1), zc = z(i) + (H / nb) * w1 / (w1 + w2); if (i === 0) zc1 = zc;
          J(nm(i, '50'), 0, zc);
          M.push([nm(i, '01'), nm(i, '50'), 'BR1'], [nm(i, '50'), nm(i + 1, '02'), 'BR1'], [nm(i, '02'), nm(i, '50'), 'BR1'], [nm(i, '50'), nm(i + 1, '01'), 'BR1']);
        } else if (st.pat === 'K') M.push([nm(i, '01'), nm(i + 1, '03'), 'BR1'], [nm(i, '02'), nm(i + 1, '03'), 'BR1']);
        else M.push(i % 2 === 0 ? [nm(i, '01'), nm(i + 1, '02'), 'BR1'] : [nm(i, '02'), nm(i + 1, '01'), 'BR1']);
      }
      var L = { LG1: 0, HZ1: 0, BR1: 0 }, mass = {}, tot = 0;
      M.forEach(function (m) { var A = Jn[idx[m[0]]], Bj = Jn[idx[m[1]]]; m.len = Math.hypot(A.x - Bj.x, A.z - Bj.z); L[m[2]] += m.len; });
      ['LG1', 'HZ1', 'BR1'].forEach(function (g) { var s = SZ[g][st[g]]; mass[g] = L[g] * O.tube(s[0], s[1]).m / 1000; tot += mass[g]; });
      return { H: H, J: Jn, M: M, idx: idx, L: L, mass: mass, tot: tot, W: tot * O.g, zc1: zc1, topL: nm(nb, '01') };
    }
    function n3(x) { var s = fmt(x, 3); while (s.length < 8) s = ' ' + s; return s; }
    function listing(r) {
      var t = ['* MINH HỌA CẤU TRÚC — không đúng cột; cột và định dạng chính xác xem hướng dẫn SACS của phiên bản đang dùng',
        'OPTIONS  đơn vị SI, tiêu chuẩn kiểm tra API RP 2A-WSD, các tuỳ chọn in kết quả',
        'LCSEL    chọn tổ hợp cần kiểm tra: 101',
        'UCPART   các khoảng UC dùng để tóm tắt kết quả',
        'AMOD     hệ số sửa ứng suất cho phép theo tổ hợp (vd 1,333 cho tổ hợp bão)',
        'SECT     (không cần: mọi nhóm đều là ống)'];
      ['LG1', 'HZ1', 'BR1'].forEach(function (g) { var s = SZ[g][st[g]]; t.push('GRUP     ' + g + '  ống D = ' + s[0] + ' mm, t = ' + s[1] + ' mm, E = 200000 MPa, Fy = 345 MPa'); });
      r.M.forEach(function (m) { t.push('MEMBER   ' + m[0] + ' ' + m[1] + '  ' + m[2] + '      * dài ' + fmt(m.len, 3) + ' m'); });
      r.J.forEach(function (j) { t.push('JOINT    ' + j.n + '  x =' + n3(j.x) + '  y =   0  z =' + n3(j.z) + (j.fix ? '   * ngàm (6 bậc tự do bị giữ)' : '')); });
      t.push('LOADCN   1   trọng lượng bản thân');
      t.push('DEAD     sinh trọng lượng theo phương −Z (≈ ' + fmt(r.W, 0) + ' kN với mặt khung này)');
      t.push('LOADCN   2   lực ngang ở đỉnh');
      t.push('LOAD     ' + r.topL + '  Fx = ' + fmt(st.F, 0) + ' kN');
      t.push('LCOMB    101   1,0 × LC 1 + 1,0 × LC 2');
      t.push('END');
      return t.join('\n');
    }
    function draw(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), col = { LG1: C.text, HZ1: C.green, BR1: C.blue }, wd = { LG1: 3.5, HZ1: 2, BR1: 2 };
      var xL = -st.b / 2 - 6, xR = st.b / 2 + 6;
      M.poly([[xL, -st.d], [xR, -st.d], [xR, 0], [xL, 0]], { fill: C.fillBlue, color: 'none', width: 0, opacity: 0.6 });
      M.line([xL, 0], [xR, 0], { color: C.blue, width: 1.2, dash: 3 }); M.text([xR, 1], 'MSL (z = 0)', { color: C.blue, size: 11, ax: 'right' });
      M.hatch([xL, -st.d], [xR, -st.d], [0, -1], 1, 20);
      r.M.forEach(function (m) { var A = r.J[r.idx[m[0]]], Bj = r.J[r.idx[m[1]]]; M.line([A.x, A.z], [Bj.x, Bj.z], { color: col[m[2]], width: wd[m[2]] }); });
      r.J.forEach(function (j) {
        M.dot([j.x, j.z], { size: 2.5, color: C.purple });
        var right = j.x > 0.01, mid = Math.abs(j.x) < 0.01;
        M.text([j.x + (mid ? 0.6 : right ? 0.8 : -0.8), j.z + (mid ? 1.1 : 0.9)], j.n, { color: C.purple, size: 11, ax: mid ? 'left' : right ? 'left' : 'right' });
      });
      var T = r.J[r.idx[r.topL]];
      if (st.F > 0) M.force([T.x - 7, T.z], [T.x - 0.5, T.z], 'F = ' + fmt(st.F, 0) + ' kN', { lx: -0.5, ly: 2.2, anchorX: 'left' });
      M.text([0, -st.d - 3], 'trục Z hướng lên; đáy biển z = −' + fmt(st.d, 0) + ' m', { color: C.muted, size: 12 });
    }
    function redraw() {
      if (st.a > st.b) st.a = st.b;
      cur = build(); var r = cur;
      out('n', r.J.length + ' ; ' + r.M.length + ' ; 3');
      out('c', st.pat === 'X' ? 'z = ' + fmt(r.zc1, 3) + ' m (không ở giữa khoang)' : 'không có (dạng giằng khác)');
      out('L', fmt(r.L.LG1, 2) + ' ; ' + fmt(r.L.HZ1, 2) + ' ; ' + fmt(r.L.BR1, 2) + ' m');
      out('m', fmt(r.mass.LG1, 2) + ' ; ' + fmt(r.mass.HZ1, 2) + ' ; ' + fmt(r.mass.BR1, 2) + ' t');
      out('w', fmt(r.tot, 2) + ' t ; ' + fmt(r.W, 0) + ' kN');
      pre.textContent = listing(r);
      L1.view(ui, B, [-st.b / 2 - 8, st.top + 4, st.b / 2 + 8, -st.d - 5], 0.75, 480, draw);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
