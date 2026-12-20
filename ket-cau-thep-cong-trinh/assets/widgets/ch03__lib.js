/* ch03__lib.js — Tiện ích chung cho chương 3 (nhà cao tầng thép): dựng khung nhiều tầng có hoặc không có giằng,
   tách lực cắt tầng do khung và do giằng gánh, hệ số độ cao gió minh họa, vẽ biểu đồ theo chiều cao.
   Quy ước dấu giống bộ giải GeoWidget.Frame: cột vẽ từ chân lên đỉnh, dầm từ trái sang phải. Đơn vị kN, m. */
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});
  var E = 2.1e8;                                   // kN/m²

  /* o: { ns: số tầng, nb: số nhịp, h: chiều cao tầng, b: nhịp, F: [lực ngang tại sàn 1..ns] (kN, +x, đặt ở nút trái),
          Ic, Ib (m⁴), Ac, Ad (m²): cột, dầm, thanh giằng; beam: 'rigid' | 'pin' (dầm khớp hai đầu);
          brace: 'none' | 'X' | 'D' | 'V'; braceBays: [chỉ số nhịp có giằng]; base: 'fixed' | 'pin';
          Ifac(s): hệ số giảm I cột theo tầng (tuỳ chọn) } */
  function frame(o) {
    var ns = o.ns, nb = o.nb, h = o.h, b = o.b, xs = [];
    for (var c = 0; c <= nb; c++) xs.push(c * b);
    var nodes = [], members = [], supports = [], loads = [], cols = [], girs = [], braces = [];
    var id = function (k, c) { return k * (nb + 1) + c; };
    for (var k = 0; k <= ns; k++) for (c = 0; c <= nb; c++) nodes.push([xs[c], k * h]);
    var bays = o.brace && o.brace !== 'none' ? (o.braceBays || [Math.floor(nb / 2)]) : [];
    var mid = {};                                   // nút giữa dầm cho giằng chữ V ngược
    if (o.brace === 'V') bays.forEach(function (j) { for (var k = 1; k <= ns; k++) { mid[k + ',' + j] = nodes.length; nodes.push([xs[j] + b / 2, k * h]); } });
    var EAc = E * (o.Ac || 0.015), EAb = E * (o.Ab || 0.01), EAd = E * (o.Ad || 0.003);
    for (var s = 1; s <= ns; s++) for (c = 0; c <= nb; c++) {
      var f = o.Ifac ? o.Ifac(s) : 1;
      cols.push({ s: s, c: c, m: members.length });
      members.push({ i: id(s - 1, c), j: id(s, c), EI: E * o.Ic * f, EA: EAc });
    }
    var pin = o.beam === 'pin';
    for (k = 1; k <= ns; k++) for (var j = 0; j < nb; j++) {
      var mn = mid[k + ',' + j];
      if (mn != null) {
        girs.push({ k: k, j: j, m: members.length, half: 0 });
        members.push({ i: id(k, j), j: mn, EI: E * o.Ib, EA: EAb, hinge: pin ? [true, false] : null });
        girs.push({ k: k, j: j, m: members.length, half: 1 });
        members.push({ i: mn, j: id(k, j + 1), EI: E * o.Ib, EA: EAb, hinge: pin ? [false, true] : null });
      } else {
        girs.push({ k: k, j: j, m: members.length });
        members.push({ i: id(k, j), j: id(k, j + 1), EI: E * o.Ib, EA: EAb, hinge: pin ? [true, true] : null });
      }
    }
    bays.forEach(function (j) {
      for (var s = 1; s <= ns; s++) {
        var add = function (a, bb) { braces.push({ s: s, j: j, m: members.length }); members.push({ i: a, j: bb, type: 'truss', EA: EAd }); };
        if (o.brace === 'D' || o.brace === 'X') add(id(s - 1, j), id(s, j + 1));
        if (o.brace === 'X') add(id(s - 1, j + 1), id(s, j));
        if (o.brace === 'V') { add(id(s - 1, j), mid[s + ',' + j]); add(id(s - 1, j + 1), mid[s + ',' + j]); }
      }
    });
    for (c = 0; c <= nb; c++) supports.push({ n: id(0, c), type: o.base || 'fixed', dir: [0, -1] });
    for (k = 1; k <= ns; k++) if (o.F[k - 1]) loads.push({ t: 'P', n: id(k, 0), Fx: o.F[k - 1], label: '' });
    return { nodes: nodes, members: members, supports: supports, loads: loads, EI: E * o.Ib, EA: EAb,
      cols: cols, girs: girs, braces: braces, xs: xs, id: id, ns: ns, nb: nb, h: h, b: b };
  }

  /* Lực cắt tầng: phần do cột (khung) gánh và phần do thanh giằng gánh (kN, dương theo chiều tải +x) */
  function shares(md, res) {
    var out = [];
    for (var s = 1; s <= md.ns; s++) out[s] = { col: 0, br: 0 };
    md.cols.forEach(function (c) { var r = res.mem[c.m]; out[c.s].col += r.V(r.L / 2); });      // cột đi lên: y cục bộ = −x tổng thể
    md.braces.forEach(function (bc) { var r = res.mem[bc.m]; out[bc.s].br += r.N(r.L / 2) * r.c; });
    return out;
  }
  /* Chuyển vị ngang các sàn (mm), lệch tầng (mm) */
  function drifts(md, res) {
    var u = [0], d = [];
    for (var k = 1; k <= md.ns; k++) { u.push(res.d[md.id(k, 0)][0] * 1000); d.push(u[k] - u[k - 1]); }
    return { u: u, d: d };
  }
  /* Hệ số độ cao minh họa của áp lực gió (dạng luật mũ, bằng 1 ở cao 10 m); dưới 5 m lấy như ở 5 m. */
  function kz(z) { return Math.pow(Math.max(z, 5) / 10, 0.18); }

  /* Vẽ cột chữ nhật nằm ngang (biểu đồ thanh theo chiều cao): x0 gốc, y giữa, dài len, dày t */
  function hbar(M, x0, y, len, t, o) {
    o = o || {};
    if (Math.abs(len) < 1e-9) return;
    M.poly([[x0, y - t / 2], [x0 + len, y - t / 2], [x0 + len, y + t / 2], [x0, y + t / 2]], { fill: o.fill, color: o.color, width: 1, opacity: o.opacity != null ? o.opacity : 1 });
  }
  function ceilEven(x) { var n = Math.ceil(x - 1e-9); return n % 2 ? n + 1 : n; }


  /* Vẽ nhà (mặt đứng) với lực tầng F[0..n-1] ở bên trái, biểu đồ lực cắt tầng và mômen lật ở bên phải.
     Toạ độ chuẩn hoá: chiều cao nhà 10 đơn vị. o: { n, h, F: [kN], title, unitF, dots: [hệ số kích thước chấm khối lượng] } */
  function elevation(board, C, o) {
    var M = GW.mech(board, C), n = o.n, H = n * o.h, Y = function (z) { return 10 * z / H; }, F = o.F;
    var V = [], Mo = [], Fm = Math.max.apply(null, F.map(Math.abs)) || 1;
    for (var i = 0; i < n; i++) { var t = 0, m = 0; for (var k = i; k < n; k++) { t += F[k]; m += F[k] * (k + 1 - i) * o.h; } V.push(t); Mo.push(m); }
    var Vb = V[0] || 1, Mb = 0; for (i = 0; i < n; i++) Mb += F[i] * (i + 1) * o.h;
    var bw = 2.2;
    M.poly([[0, 0], [bw, 0], [bw, 10], [0, 10]], { fill: C.fillBlue, opacity: 0.6, color: C.text, width: 1.5 });
    var step = n > 16 ? Math.ceil(n / 16) : 1;
    for (i = 1; i <= n; i++) M.line([0, Y(i * o.h)], [bw, Y(i * o.h)], { color: C.muted, width: i % step === 0 || i === n ? 1 : 0.4 });
    M.line([-0.4, 0], [bw + 0.4, 0], { color: C.text, width: 2.5 });
    if (o.dots) for (i = 1; i <= n; i++) if (i % step === 0 || i === n) M.dot([bw / 2, Y(i * o.h)], { size: 1.5 + 3 * o.dots[i - 1], color: C.purple });
    for (i = 1; i <= n; i++) {
      if (i % step && i !== n) continue;
      var L = 2.6 * F[i - 1] / Fm; if (L < 0.05) continue;
      board.create('arrow', [[-0.15 - L, Y(i * o.h)], [-0.15, Y(i * o.h)]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 2, lastArrow: { type: 2, size: 3 } });
    }
    if (o.profile) {          // đường áp lực gió liên tục
      var xs = [], ys = [], pm = Math.max.apply(null, o.profile.map(function (p) { return p[1]; })) || 1;
      o.profile.forEach(function (p) { xs.push(-0.15 - 2.6 * p[1] / pm); ys.push(Y(p[0])); });
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
    }
    M.text([-1.4, 10.8], o.title || 'F tầng (kN)', { color: C.red, size: 12 });
    M.text([-0.15 - 2.6, Y(n * o.h) + 0.45], GW.fmt(F[n - 1], 1), { color: C.red, size: 11, ax: 'left' });
    if (n > 1) M.text([-0.25 - 2.6 * F[0] / Fm, Y(o.h) + 0.45], GW.fmt(F[0], 1), { color: C.red, size: 11, ax: 'left' });
    // lực cắt tầng (bậc thang)
    var x0 = bw + 1.2, sv = 3.2 / Vb, px = [x0], py = [10];
    for (i = n - 1; i >= 0; i--) { px.push(x0 + V[i] * sv, x0 + V[i] * sv); py.push(Y((i + 1) * o.h), Y(i * o.h)); }
    px.push(x0); py.push(0);
    M.poly(px.map(function (x, k) { return [x, py[k]]; }), { fill: C.fillGreen, color: C.green, width: 1.5 });
    M.text([x0 + 1.6, 10.8], 'V tầng (kN)', { color: C.green, size: 12 });
    M.text([x0 + 3.2 + 0.1, 0.45], GW.fmt(Vb, 0), { color: C.green, size: 11, ax: 'left' });
    // mômen lật (cong)
    var x1 = x0 + 4.6, sm = 3.2 / (Mb || 1), mx = [x1], my = [10];
    for (i = n; i >= 0; i--) { var mz = 0; for (k = i; k < n; k++) mz += F[k] * (k + 1 - i) * o.h; mx.push(x1 + mz * sm); my.push(Y(i * o.h)); }
    mx.push(x1); my.push(0);
    M.poly(mx.map(function (x, k) { return [x, my[k]]; }), { fill: C.fillOrange, color: C.orange, width: 1.5 });
    M.text([x1 + 1.6, 10.8], 'M lật (kN·m)', { color: C.orange, size: 12 });
    M.text([x1 + 3.2 + 0.1, 0.45], GW.fmt(Mb, 0), { color: C.orange, size: 11, ax: 'left' });
    M.line([x0, 0], [x0, 10], { color: C.muted, width: 1 }); M.line([x1, 0], [x1, 10], { color: C.muted, width: 1 });
    return { V: V, Mo: Mo, Vb: Vb, Mb: Mb };
  }
  /* Lực cắt tầng và mômen lật ở chân từ lực sàn */
  function sums(F, h) { var Vb = 0, Mb = 0; F.forEach(function (f, i) { Vb += f; Mb += f * (i + 1) * h; }); return { Vb: Vb, Mb: Mb }; }

  /* Nới hộp nhìn b cho đúng tỉ lệ khung vẽ của board2d (cao = rộng·ratio, kẹp 320…maxH px) để giữ tỉ lệ trục mà không cắt mép */
  function fit(ui, b, ratio, maxH) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(maxH || 520, Math.round(w * (ratio || 0.72)))), asp = h / w;
    var bw = b[2] - b[0], bh = b[1] - b[3], cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    if (bh / bw < asp) bh = bw * asp; else bw = bh / asp;
    return [cx - bw / 2, cy + bh / 2, cx + bw / 2, cy - bh / 2];
  }

  /* Một khoang giằng một tầng: cột chân khớp, dầm nối khớp với cột; type: 'D' chéo đơn, 'X' chữ X, 'V' chữ V ngược,
     'K' chữ K (nút giữa cột trái), 'E' giằng lệch tâm có đoạn nối dài e ở giữa dầm. Lực ngang V ở đỉnh cột trái.
     o: { type, L, h, V, e, Ad (m²), Ic, Ac, Ib, Ab } → model + chỉ số thanh: braces, beam, cols, link */
  function bay(o) {
    var L = o.L, h = o.h, t = o.type, nodes = [[0, 0], [L, 0], [0, h], [L, h]], mem = [], br = [], beam = [], cols = [], link = null;
    var EIc = E * o.Ic, EAc = E * o.Ac, EIb = E * o.Ib, EAb = E * o.Ab, EAd = E * o.Ad;
    function M(i, j, x) { mem.push(Object.assign({ i: i, j: j }, x)); return mem.length - 1; }
    if (t === 'K') { nodes.push([0, h / 2]); cols.push(M(0, 4, { EI: EIc, EA: EAc }), M(4, 2, { EI: EIc, EA: EAc })); }
    else cols.push(M(0, 2, { EI: EIc, EA: EAc }));
    cols.push(M(1, 3, { EI: EIc, EA: EAc }));
    var tr = function (i, j) { br.push(M(i, j, { type: 'truss', EA: EAd })); };
    if (t === 'V') { nodes.push([L / 2, h]); beam.push(M(2, 4, { EI: EIb, EA: EAb, hinge: [true, false] }), M(4, 3, { EI: EIb, EA: EAb, hinge: [false, true] })); tr(0, 4); tr(1, 4); }
    else if (t === 'E') {
      var a = (L - o.e) / 2; nodes.push([a, h], [L - a, h]);
      beam.push(M(2, 4, { EI: EIb, EA: EAb, hinge: [true, false] })); link = M(4, 5, { EI: EIb, EA: EAb }); beam.push(link); beam.push(M(5, 3, { EI: EIb, EA: EAb, hinge: [false, true] }));
      tr(0, 4); tr(1, 5);
    } else {
      beam.push(M(2, 3, { EI: EIb, EA: EAb, hinge: [true, true] }));
      if (t === 'D' || t === 'X') tr(0, 3);
      if (t === 'X') tr(1, 2);
      if (t === 'K') { tr(4, 3); tr(4, 1); }
    }
    var sup = [{ n: 0, type: 'pin' }, { n: 1, type: 'pin' }];
    return { nodes: nodes, members: mem, supports: sup, loads: [{ t: 'P', n: 2, Fx: o.V, label: 'V' }], EI: EIb, EA: EAb, braces: br, beam: beam, cols: cols, link: link };
  }

  GW.ch03 = { E: E, frame: frame, shares: shares, drifts: drifts, kz: kz, hbar: hbar, ceilEven: ceilEven, elevation: elevation, sums: sums, fit: fit, bay: bay };
})();
