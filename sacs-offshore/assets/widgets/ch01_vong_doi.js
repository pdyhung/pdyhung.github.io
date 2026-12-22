/* ch01 bài 2: các phân tích trong vòng đời một jacket. Chọn giai đoạn → sơ đồ điều kiện biên, tải chính, chương trình SACS
   thường dùng và một phép tính nhanh đặc trưng cho giai đoạn đó.
   Mọi hệ số (μ, chu kỳ lắc, cao độ trọng tâm, hệ số nâng, hệ số khối lượng nước kèm) là giá trị minh họa ở dạng thường gặp;
   khi thiết kế tra tiêu chuẩn và yêu cầu marine warranty của dự án. Mặc định khớp các ví dụ của Bài 2. */
(function () {
  'use strict';
  GeoWidget.register('ch01_vong_doi', function (ui, el) {
    var O = GeoWidget.Off, L1 = GeoWidget.ch01s, fmt = GeoWidget.fmt, g = O.g, Fy = 345;
    var ST = [['op', 'In-place: vận hành'], ['st', 'In-place: bão cực hạn'], ['lo', 'Load-out (kéo trượt lên sà lan)'], ['tr', 'Vận chuyển trên sà lan'],
      ['li', 'Nâng (lifting)'], ['la', 'Hạ thủy (launch)'], ['eq', 'Động đất'], ['fa', 'Mỏi'], ['bi', 'Va tàu']];
    var D = { s: 'st', ft: 230, W: 1200, mu: 0.10, th: 20, al: 60, be: 3, ag: 0.15, Tm: 7, yr: 25, ms: 2500, v: 0.5 };
    var st = Object.assign({}, D), ctl = {};
    ui.select({ label: 'Giai đoạn / loại phân tích', value: st.s, options: ST, onChange: function (v) { st.s = v; show(); redraw(); } });
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('ft', 'Ứng suất kéo tính được trong ống f_t', 50, 320, 1, 0, 'MPa');
    sl('W', 'Khối lượng kết cấu W', 100, 20000, 50, 0, 't');
    sl('mu', 'Hệ số ma sát trượt μ (minh họa)', 0.03, 0.2, 0.01, 2, '');
    sl('th', 'Biên độ góc lắc ngang θ', 5, 30, 1, 0, '°');
    sl('al', 'Góc sling so với phương ngang α', 45, 80, 1, 0, '°');
    sl('be', 'Góc nghiêng đường trượt β', 0, 10, 0.5, 1, '°');
    sl('ag', 'Gia tốc nền đỉnh a_g / g', 0.02, 0.5, 0.01, 2, '');
    sl('Tm', 'Chu kỳ sóng trung bình T_m', 4, 12, 0.5, 1, 's');
    sl('yr', 'Tuổi thọ thiết kế', 10, 40, 1, 0, 'năm');
    sl('ms', 'Lượng giãn nước tàu m', 500, 10000, 100, 0, 't');
    sl('v', 'Vận tốc va v', 0.2, 2, 0.05, 2, 'm/s');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { var s = st.s; st = Object.assign({}, D); st.s = s; Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['bc', 'Điều kiện biên'], ['ld', 'Tải chính'], ['pg', 'Chương trình SACS thường dùng'], ['c', 'Tính nhanh'], ['k', 'Kết quả']]);
    var USE = { op: ['ft'], st: ['ft'], lo: ['W', 'mu'], tr: ['W', 'th'], li: ['W', 'al'], la: ['W', 'be'], eq: ['W', 'ag'], fa: ['Tm', 'yr'], bi: ['ms', 'v'] };
    function show() { Object.keys(ctl).forEach(function (k) { ctl[k].input.parentNode.style.display = USE[st.s].indexOf(k) >= 0 ? '' : 'none'; }); }
    var B = GeoWidget.board2d(ui, { bbox: [-12, 15, 12, -3], axis: false, grid: false, ratio: 0.62, maxH: 440,
      hint: 'Sơ đồ không theo tỉ lệ · Mũi tên đỏ: tải chính · Nét đứt xám: cọc', aria: 'Sơ đồ giai đoạn phân tích của jacket' });
    var cur = {};
    var Tr = 10, hR = 20, muL = 0.05, Ca = 0.4;   // giá trị minh họa: chu kỳ lắc (s), trọng tâm trên trục lắc (m), μ hạ thủy, hệ số nước kèm va ngang
    function calc() {
      var r = { s: st.s }, Wg = st.W * g;
      switch (st.s) {
        case 'op': r.Ft = 0.6 * Fy; r.uc = st.ft / r.Ft;
          r.bc = 'chân cọc ngàm ở đáy biển, hoặc lò xo cọc – đất'; r.ld = 'trọng lượng, thiết bị, hoạt tải + sóng, gió, dòng chảy vận hành';
          r.pg = 'PRECEDE → SEASTATE → SACS IV → POST, JOINT CAN';
          r.c = 'F_t = 0,6F_y = ' + fmt(r.Ft, 0) + ' MPa ; f_t/F_t = ' + fmt(r.uc, 3); r.k = 'UC = ' + fmt(r.uc, 2) + ' ' + L1.verdict(r.uc); break;
        case 'st': r.Ft = 0.6 * Fy * 4 / 3; r.uc = st.ft / r.Ft;
          r.bc = 'như vận hành'; r.ld = 'trọng lượng + sóng, gió, dòng chảy cực hạn (chu kỳ lặp 100 năm), nhiều hướng';
          r.pg = 'PRECEDE → SEASTATE → SACS IV → POST, JOINT CAN';
          r.c = 'tăng 1/3: F_t = 1,333·0,6F_y = ' + fmt(r.Ft, 0) + ' MPa ; f_t/F_t = ' + fmt(r.uc, 3); r.k = 'UC = ' + fmt(r.uc, 2) + ' ' + L1.verdict(r.uc); break;
        case 'lo': r.F = st.mu * Wg;
          r.bc = 'gối trên dầm trượt (skid beam), thay đổi khi kết cấu đi từ bãi sang sà lan'; r.ld = 'trọng lượng, lực kéo tời, chênh cao bãi – sà lan';
          r.pg = 'PRECEDE → SACS IV (mỗi bước một mô hình gối) → POST';
          r.c = 'F_kéo = μWg = ' + fmt(st.mu, 2) + ' · ' + fmt(Wg, 0) + ' kN'; r.k = fmt(r.F, 0) + ' kN lực kéo cần có'; break;
        case 'tr': var th = st.th * Math.PI / 180; r.Fs = Wg * Math.sin(th); r.at = th * Math.pow(2 * Math.PI / Tr, 2) * hR; r.Fd = st.W * r.at; r.F = r.Fs + r.Fd;
          r.bc = 'gối trên sà lan + sea-fastening'; r.ld = 'trọng lượng nghiêng theo sà lan + lực quán tính do lắc, chòng chành, gió';
          r.pg = 'PRECEDE → TOW (hoặc MOSES) → SACS IV → POST';
          r.c = 'Wg·sinθ = ' + fmt(r.Fs, 0) + ' kN ; W·θ(2π/T)²h = ' + fmt(r.Fd, 0) + ' kN (T = 10 s, h = 20 m)'; r.k = 'lực ngang ≈ ' + fmt(r.F, 0) + ' kN = ' + fmt(r.F / Wg, 2) + ' Wg'; break;
        case 'li': r.daf = O.lift.daf(st.W, 'offshore'); r.fac = 1.05 * 1.05 * r.daf * 1.25; r.V = Wg * r.fac / 4; r.S = O.lift.slingForce(r.V, st.al);
          r.bc = 'treo vào móc qua 4 sling (phần tử chỉ chịu kéo), thêm liên kết yếu chống trôi'; r.ld = 'trọng lượng × các hệ số nâng';
          r.pg = 'PRECEDE → SACS IV → POST, JOINT CAN';
          r.c = 'hệ số 1,05·1,05·DAF ' + fmt(r.daf, 2) + '·skew 1,25 = ' + fmt(r.fac, 3) + ' ; V một sling = ' + fmt(r.V, 0) + ' kN'; r.k = 'lực sling = V/sinα = ' + fmt(r.S, 0) + ' kN'; break;
        case 'la': var b = st.be * Math.PI / 180; r.F = Wg * (Math.sin(b) - muL * Math.cos(b)); r.beta0 = Math.atan(muL) * 180 / Math.PI;
          r.bc = 'gối trượt trên đường trượt và cánh tay rocker ở đuôi sà lan'; r.ld = 'trọng lượng, lực nổi khi xuống nước, phản lực tập trung ở rocker';
          r.pg = 'PRECEDE → SACS IV (vị trí gối rocker thay đổi) → POST';
          r.c = 'Wg(sinβ − μcosβ), μ = 0,05 ; tự trượt khi β > ' + fmt(r.beta0, 2) + '°'; r.k = r.F > 0 ? 'lực đẩy xuôi dốc ' + fmt(r.F, 0) + ' kN: tự trượt' : 'cần đẩy thêm ' + fmt(-r.F, 0) + ' kN'; break;
        case 'eq': r.F = Wg * st.ag;
          r.bc = 'cọc – đất (lò xo), gia tốc nền'; r.ld = 'lực quán tính theo phổ phản ứng, hai mức (cường độ, dẻo dai)';
          r.pg = 'PRECEDE → DYNPAC → phân tích phổ → POST';
          r.c = 'nếu kết cấu cứng tuyệt đối: F = W·a_g'; r.k = fmt(r.F, 0) + ' kN (phổ thật có khuếch đại)'; break;
        case 'fa': r.N = st.yr * 365.25 * 24 * 3600 / st.Tm;
          r.bc = 'như in-place'; r.ld = 'biên độ ứng suất do hàng chục triệu con sóng nhỏ, tập trung ở nút ống';
          r.pg = 'PRECEDE → SEASTATE → (DYNPAC) → SACS IV → phân tích mỏi';
          r.c = 'N = tuổi thọ / T_m'; r.k = 'N ≈ ' + fmt(r.N / 1e6, 1) + ' triệu chu kỳ sóng'; break;
        case 'bi': r.E = 0.5 * (1 + Ca) * st.ms * st.v * st.v;
          r.bc = 'như in-place; vùng va: boat landing, chân jacket ở mực nước'; r.ld = 'năng lượng va của tàu dịch vụ';
          r.pg = 'PRECEDE → SACS IV (lực tương đương) → POST';
          r.c = 'E = ½(1 + C_a)mv², C_a = 0,4 (va ngang, minh họa)'; r.k = 'E = ' + fmt(r.E, 0) + ' kJ cần hấp thụ'; break;
      }
      return r;
    }
    function rot(p, c, deg) { var a = deg * Math.PI / 180, x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; }
    function water(M, C, y, amp, x1, x2, bot) {
      var pts = [], n = 60;
      for (var i = 0; i <= n; i++) { var x = x1 + (x2 - x1) * i / n; pts.push([x, y + amp * Math.cos(2 * Math.PI * x / 7)]); }
      M.poly(pts.concat([[x2, bot], [x1, bot]]), { fill: C.fillBlue, color: 'none', width: 0 });
      for (i = 0; i < n; i++) M.line(pts[i], pts[i + 1], { color: C.blue, width: 1.5 });
    }
    var J = { H: 10, b: 5.6, a: 2.6, nb: 4 };
    function upright(M, C, amp) {
      water(M, C, 8, amp, -11.5, 11.5, 0);
      M.hatch([-11.5, 0], [11.5, 0], [0, -1], 0.5, 30);
      L1.jk(M, C, { x: 0, y: 0, H: J.H, b: J.b, a: J.a, nb: J.nb, color: C.text, legW: 3, topside: true, piles: 2.5 });
    }
    /* jacket nằm, chân dưới tựa dọc theo mặt sàn nghiêng angDeck (độ), đáy chân dưới tại điểm Dp */
    function lay(M, C, Dp, angDeck) {
      var phi = Math.atan((J.b - J.a) / (2 * J.H)) * 180 / Math.PI, ang = -90 - phi + angDeck, r = ang * Math.PI / 180;
      L1.jk(M, C, { x: Dp[0] - J.b / 2 * Math.cos(r), y: Dp[1] - J.b / 2 * Math.sin(r), ang: ang, H: J.H, b: J.b, a: J.a, nb: J.nb, color: C.text, legW: 3 });
    }
    function solid(board, C, pts) {   // khối đặc (sà lan, bãi) vẽ ở lớp trên mặt nước
      board.create('polygon', pts, { fixed: true, highlight: false, fillColor: C.bg, fillOpacity: 1, layer: 8, withLines: true,
        borders: { strokeColor: C.text, strokeWidth: 1.5, fixed: true, highlight: false, layer: 8 }, vertices: { visible: false, fixed: true } });
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = cur, s = st.s, P;
      if (s === 'op' || s === 'st' || s === 'eq' || s === 'fa' || s === 'bi') {
        upright(M, C, s === 'st' ? 0.8 : s === 'fa' || s === 'op' ? 0.25 : 0.1);
        if (s === 'op') { M.force([0, 13.6], [0, 11.8], 'G + Q', { lx: 0.9 }); M.force([-6, 7.5], [-3.6, 7.5], 'sóng', { ly: 0.6 }); }
        if (s === 'st') { M.force([-9, 7.8], [-3.2, 7.8], 'sóng 100 năm', { ly: 0.7 }); M.force([-9, 11.8], [-4.2, 11.8], 'gió', { ly: 0.6 }); M.force([-8, 4], [-3.6, 4], 'dòng chảy', { ly: 0.6 });
          M.text([7, 12.8], 'ứng suất cho phép × 1,333', { color: C.purple, size: 13 }); }
        if (s === 'eq') { M.force([-2, -1.6], [2, -1.6], '', { color: C.red }); M.force([2, -1.6], [-2, -1.6], 'a_g', { lx: 2.8, ly: 0 });
          M.force([-6, 12], [-2.4, 12], 'm·a', { ly: 0.6 }); M.text([7, 12.8], 'phổ phản ứng, cọc – đất', { color: C.purple, size: 13 }); }
        if (s === 'fa') { [0.25, 0.5, 0.75].forEach(function (f) { var y = J.H * f, w = J.b + (J.a - J.b) * f; M.dot([-w / 2, y], { color: C.orange, size: 5 }); M.dot([w / 2, y], { color: C.orange, size: 5 }); });
          M.force([-7, 7.6], [-4.4, 7.6], '', { width: 2 }); M.force([-4.4, 7.6], [-7, 7.6], 'sóng nhỏ, lặp lại', { lx: 0, ly: 0.7, width: 2 });
          M.text([7, 12.8], 'nút ống: điểm nóng ứng suất', { color: C.orange, size: 13 }); }
        if (s === 'bi') { var x0 = J.b / 2 - (J.b - J.a) / 2 * 0.8 + 0.6;
          M.poly([[x0 + 0.2, 8.6], [x0 + 7, 8.6], [x0 + 7, 7.2], [x0 + 1.6, 6.6], [x0 + 0.6, 7.3]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
          M.force([x0 + 4.5, 9.6], [x0 + 1.5, 9.6], 'v', { lx: 3.4, ly: 0 }); M.text([x0 + 4.2, 10.6], 'tàu dịch vụ', { color: C.orange, size: 13 }); }
      } else if (s === 'lo') {
        water(M, C, 1.2, 0.05, -1, 11.5, -2);
        solid(board, C, [[-11.5, -2], [-1.2, -2], [-1.2, 3], [-11.5, 3]]);
        M.text([-6, -0.5], 'bãi chế tạo / cầu cảng', { color: C.muted, size: 12 });
        solid(board, C, [[-1, 0.2], [11, 0.2], [11.5, 1.2], [11.5, 3], [-1, 3]]);
        M.text([6, 1.6], 'sà lan', { color: C.muted, size: 12 });
        M.poly([[-10.5, 3], [8, 3], [8, 3.35], [-10.5, 3.35]], { fill: C.fillOrange, color: C.orange, width: 1 });
        lay(M, C, [-8.5, 3.35], 0);
        M.force([2.6, 6.1], [6.6, 6.1], 'μW·g', { lx: 4.8, ly: 0.7 }); M.force([-3.5, 9.8], [-3.5, 8.2], 'W·g', { lx: 1 });
        M.text([-4.5, 2.6], 'dầm trượt', { color: C.orange, size: 12 });
      } else if (s === 'tr') {
        water(M, C, 2, 0.3, -11.5, 11.5, -2.5);
        var c = [0, 2], th = st.th;
        var hull = [[-9, 0.6], [9, 0.6], [10, 2], [10, 3.6], [-10, 3.6], [-10, 2]].map(function (p) { return rot(p, c, th); });
        solid(board, C, hull);
        lay(M, C, rot([-5, 3.6], c, th), th);
        var G = rot([0, 3.6 + J.b / 3], c, th);
        M.force([G[0] - 4.5, G[1] + 2.5], [G[0] - 0.4, G[1] + 2.5], 'quán tính', { ly: 0.6 }); M.force([G[0] + 1.5, G[1] + 2.2], [G[0] + 1.5, G[1] + 0.2], '', { color: C.purple }); M.text([G[0] + 2, G[1] + 1.6], 'W·g', { color: C.purple, size: 13, ax: 'left' });
        M.text([7, 11.5], 'θ = ' + fmt(th, 0) + '°', { color: C.text, size: 14 });
      } else if (s === 'li') {
        var wd = 8, y0 = 2.5, y1 = 5.5, al = st.al * Math.PI / 180, hy = y1 + (wd / 2) * Math.tan(al), sc = Math.min(1, 7.5 / (hy - y1)), hY = y1 + (hy - y1) * sc, hx = (wd / 2) * (1 - sc);
        M.poly([[-wd / 2, y0], [wd / 2, y0], [wd / 2, y1], [-wd / 2, y1]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
        M.line([-wd / 2, (y0 + y1) / 2], [wd / 2, (y0 + y1) / 2], { color: C.orange, width: 1 });
        for (var i = 0; i < 4; i++) { M.line([-wd / 2 + i * wd / 4, y0], [-wd / 2 + (i + 1) * wd / 4, y1], { color: C.orange, width: 1 }); }
        M.line([-wd / 2, y1], [-hx, hY], { color: C.text, width: 2 }); M.line([wd / 2, y1], [hx, hY], { color: C.text, width: 2 });
        M.line([-hx, hY], [hx, hY], { color: C.text, width: 2 });
        M.line([0, hY], [0, 14.5], { color: C.muted, width: 2 }); M.dot([0, hY], { size: 4 });
        M.text([0.6, 14], 'móc cẩu', { color: C.muted, size: 12, ax: 'left' });
        M.text([-wd / 2 + 1.6, y1 + 0.55], 'α = ' + fmt(st.al, 0) + '°', { size: 12, ax: 'left' });
        M.force([0, 2.2], [0, 0.2], 'W·g × hệ số', { lx: 2.4 });
        M.text([-6.5, 11], 'sling: chỉ chịu kéo', { color: C.text, size: 13 });
      } else if (s === 'la') {
        water(M, C, 1.2, 0.05, -11.5, 11.5, -3);
        solid(board, C, [[-10, 0], [7, 0], [8, 1.5], [8, 3], [-10, 3]]);
        var piv = [6, 3.3], be = st.be;
        M.dot(piv, { color: C.purple, size: 5 }); M.text([6.6, 2.4], 'rocker', { color: C.purple, size: 12, ax: 'left' });
        lay(M, C, rot([-6, 3.3], piv, -be), -be);
        var a1 = rot([-2, 8], piv, -be), a2 = rot([2, 8], piv, -be);
        M.force(a1, a2, 'Wg·sinβ', { lx: 0, ly: 0.9 });
        var f1 = rot([-3, 2.6], piv, -be), f2 = rot([-6, 2.6], piv, -be);
        M.force(f1, f2, 'μWg·cosβ', { color: C.purple, lx: -1.5, ly: -0.8 });
        M.text([-6, 11.5], 'β = ' + fmt(be, 1) + '°', { size: 14 });
      }
      M.text([0, -2.6], ST.filter(function (x) { return x[0] === s; })[0][1], { color: C.purple, size: 14 });
      void r;
    }
    function redraw() {
      cur = calc();
      out('bc', cur.bc); out('ld', cur.ld); out('pg', cur.pg); out('c', cur.c); out('k', cur.k);
      L1.view(ui, B, [-12, 15, 12, -3], 0.62, 440, draw);
    }
    show(); redraw();
    el.__debug = function () { return cur; };
  });
})();
