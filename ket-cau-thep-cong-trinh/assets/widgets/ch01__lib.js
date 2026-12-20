/* ch01__lib.js — Tiện ích chung cho chương 1 (nhà công nghiệp một tầng), phần b1–b5:
   bảng cầu trục minh họa, áp lực bánh xe, đường ảnh hưởng phản lực gối dầm cầu trục, kích thước khung ngang,
   đặc trưng tiết diện xà gồ chữ C, mô hình khung ngang cột bậc và các trường hợp tải.
   Mọi số liệu cầu trục là GIÁ TRỊ MINH HỌA để học (không phải catalô của nhà sản xuất). 1 t ≈ 10 kN. */
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});

  /* Cầu trục cầu hai dầm, mỗi bên 2 bánh xe. Q (t), Hc: chiều cao gabarit tính từ đỉnh ray (m), B1: phần đầu cầu trục nhô ra ngoài trục ray (m),
     Bk: bề rộng cầu trục (m), K: khoảng cách hai bánh xe một bên (m), G: trọng lượng toàn cầu trục (kN), Gxe: trọng lượng xe con (kN) */
  var CRANES = [
    { Q: 10, Hc: 1.9, B1: 0.23, Bk: 5.5, K: 4.4, G: 170, Gxe: 40 },
    { Q: 20, Hc: 2.4, B1: 0.26, Bk: 6.3, K: 5.1, G: 280, Gxe: 70 },
    { Q: 30, Hc: 2.75, B1: 0.3, Bk: 6.3, K: 5.1, G: 380, Gxe: 100 },
    { Q: 50, Hc: 3.15, B1: 0.3, Bk: 6.65, K: 5.25, G: 560, Gxe: 160 }
  ];
  function crane(Q) { for (var i = 0; i < CRANES.length; i++) if (CRANES[i].Q === +Q) return CRANES[i]; return CRANES[1]; }

  /* Áp lực bánh xe tiêu chuẩn khi xe con mang đủ tải chạy sát một bên ray (móc cách trục ray l1).
     Pmax = [(G − Gxe)/2 + (10Q + Gxe)(Lk − l1)/Lk]/n0 ; Pmin = (10Q + G)/n0 − Pmax ; lực hãm ngang một bánh T1 = 0,05(10Q + Gxe)/n0 */
  function wheel(c, Lk, l1, n0) {
    l1 = l1 == null ? 1.0 : l1; n0 = n0 || 2;
    var Qk = 10 * c.Q, Pmax = ((c.G - c.Gxe) / 2 + (Qk + c.Gxe) * (Lk - l1) / Lk) / n0;
    return { Pmax: Pmax, Pmin: (Qk + c.G) / n0 - Pmax, T1: 0.05 * (Qk + c.Gxe) / n0 };
  }

  /* ĐAH phản lực tại cột (x = 0) của hai dầm cầu trục đơn giản nhịp B kề nhau */
  function il(x, B) { return Math.max(0, 1 - Math.abs(x) / B); }
  /* Vị trí các bánh xe một bên ray: cầu trục 1 có bánh ở x0 và x0 + K; cầu trục 2 (nếu có) cách bánh gần nhất Bk − K */
  function wheels(x0, c, two) {
    var p = [x0, x0 + c.K];
    if (two) p.push(x0 + c.Bk, x0 + c.Bk + c.K);
    return p;
  }
  function sumY(x0, c, B, two) { return wheels(x0, c, two).reduce(function (s, x) { return s + il(x, B); }, 0); }
  /* Vị trí bất lợi: một bánh đặt đúng tại đỉnh ĐAH (thử lần lượt từng bánh) */
  function best(c, B, two) {
    var ws = wheels(0, c, two), bestV = -1, bestX = 0;
    ws.forEach(function (w) { var x0 = -w, v = sumY(x0, c, B, two); if (v > bestV + 1e-9) { bestV = v; bestX = x0; } });
    return { x0: bestX, sy: bestV };
  }

  /* Kích thước khung ngang (m). o: { L, H1 (cao trình đỉnh ray), Q, hdct (cao dầm cầu trục), hr (ray + đệm), f (khe hở cho độ võng dàn),
     H3 (phần cột dưới cốt ±0,00), lam (λ), a (mép ngoài cột – trục định vị), ht (cao tiết diện cột trên), mod (bội số làm tròn H, 0 = không) } */
  function dims(o) {
    var c = crane(o.Q), H2 = c.Hc + 0.1 + o.f, Hraw = o.H1 + H2, mod = o.mod || 0;
    var H = mod ? Math.ceil(Hraw / mod - 1e-9) * mod : Hraw;
    H2 = H - o.H1;
    var Ht = H2 + o.hdct + o.hr, Hd = H - Ht + o.H3, need = c.B1 + (o.ht - o.a) + 0.075;
    return { c: c, H2: H2, Hraw: Hraw, H: H, Ht: Ht, Hd: Hd, Hcot: Ht + Hd, Lk: o.L - 2 * o.lam, need: need, ok: o.lam >= need - 1e-9, hd: o.a + o.lam };
  }

  /* Tiết diện chữ C có mép (cán nguội), kích thước theo đường trung bình: h bụng, b cánh, c mép, t dày (mm).
     Trả về A (cm²), Ix, Iy (cm⁴), Wx, Wy (cm³, Wy nhỏ nhất), xc (mm, trọng tâm cách bụng) */
  function cSection(h, b, c, t) {
    var parts = [ // [diện tích, x trọng tâm, y trọng tâm, Ix riêng, Iy riêng] (mm)
      [h * t, 0, 0, t * h * h * h / 12, h * t * t * t / 12],
      [b * t, b / 2, h / 2, b * t * t * t / 12, t * b * b * b / 12], [b * t, b / 2, -h / 2, b * t * t * t / 12, t * b * b * b / 12],
      [c * t, b, h / 2 - c / 2, t * c * c * c / 12, c * t * t * t / 12], [c * t, b, -h / 2 + c / 2, t * c * c * c / 12, c * t * t * t / 12]];
    var A = 0, Sx = 0; parts.forEach(function (p) { A += p[0]; Sx += p[0] * p[1]; });
    var xc = Sx / A, Ix = 0, Iy = 0;
    parts.forEach(function (p) { Ix += p[3] + p[0] * p[2] * p[2]; Iy += p[4] + p[0] * (p[1] - xc) * (p[1] - xc); });
    var xmax = Math.max(xc + t / 2, b + t / 2 - xc);
    return { A: A / 100, Ix: Ix / 1e4, Iy: Iy / 1e4, Wx: Ix / ((h + t) / 2) / 1e3, Wy: Iy / xmax / 1e3, xc: xc };
  }
  var PURLINS = [[150, 60, 18, 1.8], [180, 65, 20, 2.0], [200, 70, 20, 2.0], [220, 75, 20, 2.3], [250, 80, 20, 2.5]];

  /* Khung ngang một nhịp, chân ngàm, cột bậc (trục cột lấy theo trục cột dưới), xà ngang thay dàn có EI rất lớn, liên kết cứng.
     o: { L, Hd, Ht, EId, EIt, EIg }. Nút: 0 chân trái, 1 vai trái, 2 đỉnh trái, 3 đỉnh phải, 4 vai phải, 5 chân phải.
     Thanh: 0 cột dưới trái, 1 cột trên trái, 2 xà ngang, 3 cột dưới phải (chân → vai), 4 cột trên phải (vai → đỉnh). */
  function frame(o) {
    return {
      nodes: [[0, 0], [0, o.Hd], [0, o.Hd + o.Ht], [o.L, o.Hd + o.Ht], [o.L, o.Hd], [o.L, 0]],
      members: [{ i: 0, j: 1, EI: o.EId }, { i: 1, j: 2, EI: o.EIt }, { i: 2, j: 3, EI: o.EIg }, { i: 5, j: 4, EI: o.EId }, { i: 4, j: 3, EI: o.EIt }],
      supports: [{ n: 0, type: 'fixed', dir: [0, -1] }, { n: 5, type: 'fixed', dir: [0, -1] }],
      EA: 2e7
    };
  }
  /* Các trường hợp tải (tải tính toán). p: { q (tĩnh tải mái kN/m), Gd (dầm cầu trục kN), qp (hoạt tải mái kN/m), Dmax, Dmin, T, qd, qh (gió kN/m), W (lực gió tập trung ở đỉnh cột), et, ek, aT (vị trí T trên cột trên tính từ vai), L } */
  var CASES = ['Tĩnh tải', 'Hoạt tải mái', 'D<sub>max</sub> ở cột trái', 'D<sub>max</sub> ở cột phải', 'T ở cột trái (→)', 'T ở cột phải (→)', 'Gió trái (→)', 'Gió phải (←)'];
  function loads(k, p) {
    var V = p.q * p.L / 2, Vp = p.qp * p.L / 2;
    switch (k) {
      case 0: return [{ t: 'wg', m: 2, w: p.q }, { t: 'P', n: 1, Fy: -p.Gd, Mz: V * p.et - p.Gd * p.ek }, { t: 'P', n: 4, Fy: -p.Gd, Mz: -(V * p.et - p.Gd * p.ek) }];
      case 1: return [{ t: 'wg', m: 2, w: p.qp }, { t: 'P', n: 1, Mz: Vp * p.et }, { t: 'P', n: 4, Mz: -Vp * p.et }];
      case 2: return [{ t: 'P', n: 1, Fy: -p.Dmax, Mz: -p.Dmax * p.ek }, { t: 'P', n: 4, Fy: -p.Dmin, Mz: p.Dmin * p.ek }];
      case 3: return [{ t: 'P', n: 1, Fy: -p.Dmin, Mz: -p.Dmin * p.ek }, { t: 'P', n: 4, Fy: -p.Dmax, Mz: p.Dmax * p.ek }];
      case 4: return [{ t: 'Pg', m: 1, a: p.aT, Fx: p.T }];
      case 5: return [{ t: 'Pg', m: 4, a: p.aT, Fx: p.T }];
      case 6: return [{ t: 'wx', m: 0, w: p.qd }, { t: 'wx', m: 1, w: p.qd }, { t: 'wx', m: 3, w: p.qh }, { t: 'wx', m: 4, w: p.qh }, { t: 'P', n: 2, Fx: p.W }];
      case 7: return [{ t: 'wx', m: 0, w: -p.qh }, { t: 'wx', m: 1, w: -p.qh }, { t: 'wx', m: 3, w: -p.qd }, { t: 'wx', m: 4, w: -p.qd }, { t: 'P', n: 3, Fx: -p.W }];
    }
    return [];
  }
  /* Nội lực tại 4 tiết diện cột trái: A chân, B dưới vai, C trên vai, D đỉnh. Trả về [[M, N] × 4] */
  function sections(res, Hd, Ht) {
    var m0 = res.mem[0], m1 = res.mem[1];
    return [[m0.M(0), m0.N(0)], [m0.M(Hd), m0.N(Hd)], [m1.M(0), m1.N(0)], [m1.M(Ht), m1.N(Ht)]];
  }
  /* Tổ hợp: nhóm hoạt tải = mái {1}, cầu trục {2, 3} × {0, ±4, ±5}, gió {6, 7}. v[k] = [M, N] của trường hợp k.
     target: 'Mmax' | 'Mmin' | 'Nmax' (nén lớn nhất). Trả về { c1: {M, N, txt}, c2: {M, N, txt} } */
  function combine(v, target) {
    var opts = { mai: [[[1, 1]]], ct: [], gio: [[[6, 1]], [[7, 1]]] };
    [2, 3].forEach(function (d) { opts.ct.push([[d, 1]]); [4, 5].forEach(function (t) { opts.ct.push([[d, 1], [t, 1]]); opts.ct.push([[d, 1], [t, -1]]); }); });
    function val(o) { var M = 0, N = 0; o.forEach(function (e) { M += e[1] * v[e[0]][0]; N += e[1] * v[e[0]][1]; }); return [M, N]; }
    function score(mn) { return target === 'Mmax' ? mn[0] : target === 'Mmin' ? -mn[0] : -mn[1]; }
    function name(o) { return o.map(function (e) { return (e[1] < 0 ? '−' : '') + (e[0] + 1); }).join(' + '); }
    var base = v[0], best1 = null;
    ['mai', 'ct', 'gio'].forEach(function (g) { opts[g].forEach(function (o) { var mn = val(o); if (!best1 || score(mn) > score(best1.mn)) best1 = { mn: mn, o: o }; }); });
    var c1 = { M: base[0] + best1.mn[0], N: base[1] + best1.mn[1], txt: '1 + ' + name(best1.o) };
    var M2 = base[0], N2 = base[1], used = [];
    ['mai', 'ct', 'gio'].forEach(function (g) {
      var b = null; opts[g].forEach(function (o) { var mn = val(o); if (!b || score(mn) > score(b.mn)) b = { mn: mn, o: o }; });
      if (b && score(b.mn) > 1e-9) { M2 += 0.9 * b.mn[0]; N2 += 0.9 * b.mn[1]; used.push(name(b.o)); }
    });
    var c2 = { M: M2, N: N2, txt: used.length ? '1 + 0,9(' + used.join(' + ') + ')' : '1' };
    return { c1: c1, c2: c2 };
  }

  /* Nới hộp nhìn cho đúng tỉ lệ khung vẽ của board2d (giữ tỉ lệ trục mà không cắt mép) */
  function fit(ui, b, ratio, maxH) {
    var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(maxH || 520, Math.round(w * (ratio || 0.72)))), asp = h / w;
    var bw = b[2] - b[0], bh = b[1] - b[3], cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    if (bh / bw < asp) bh = bw * asp; else bw = bh / asp;
    return [cx - bw / 2, cy + bh / 2, cx + bw / 2, cy - bh / 2];
  }

  GW.ch01 = { fit: fit, CRANES: CRANES, crane: crane, wheel: wheel, il: il, wheels: wheels, sumY: sumY, best: best, dims: dims, cSection: cSection, PURLINS: PURLINS,
    frame: frame, loads: loads, CASES: CASES, sections: sections, combine: combine };
})();
