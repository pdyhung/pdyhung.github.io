/* STAMP: 25.5|1082|-600|-33,263,380,267|877 */
/* Từ bao mô men (PK.wall, đồ án 1) tới diện tích thép As = n·M/(0,9·d·fy), chia vùng. Chỉ là sơ bộ. */
GeoAnim.register('ch11_mo_men_thep', {
  bbox: [-8, 3.5, 8, -6.5],
  build: function (S, K) {
    function F2(x, d) { return x.toFixed(d).replace('.', ','); }
    var Z = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30], EX = [0,0,64,116,144,228,375,463,482,649,816,879,965,1076,1057,932,734,489,221,0,0,1,2,3,3,3,5,5,3,1,0], EN = [0,-4,-56,-124,-216,-211,-121,-115,-118,-105,-99,-103,-99,-100,-191,-247,-253,-231,-364,-458,-467,-470,-581,-595,-531,-428,-311,-196,-95,-26,0], i;
    var n = 1.35, t = 0.8, a = 0.1, d = t - a, fy = 350000, sc = 1 / 6, x0 = -3.5, ks = 1 / 300, g = S.value(1);
    var Mp = Math.max.apply(null, EX), Mn = -Math.min.apply(null, EN), Ap = n * Mp / (0.9 * d * fy) * 1e4;
    function pts(arr, sg) { return Z.map(function (z, j) { return [x0 + sg * Math.abs(arr[j]) * ks * g.s.v, -z * sc]; }); }
    var axis = S.segment([x0, 0.3], [x0, -5.2], { color: K.grey, width: 3 });
    var cp = S.polyline(function () { return pts(EX.map(function (v) { return Math.max(0, v); }), 1); }, { color: K.red, width: 4 }), cn = S.polyline(function () { return pts(EN.map(function (v) { return Math.min(0, v); }), -1); }, { color: K.green, width: 4 });
    var tp = S.tex([x0 + 2.0, 0.7], 'M^{+}', { color: K.red, size: 1.1 }), tn = S.tex([x0 - 2.0, 0.7], 'M^{-}', { color: K.green, size: 1.1 });
    var tMu = S.tex([-1.8, -5.7], 'M_u=n\\,M,\\quad n=1{,}35:\\ ' + S.fmt(Mp, 0) + '\\to ' + S.fmt(n * Mp, 0) + '\\ \\mathrm{kNm/m}', { color: K.yellow, size: 1 });
    var sx = 4.2, sw = 2.8, sh = 1.4, sy = 2.9;
    var rect = S.polygon([[sx, sy], [sx + sw, sy], [sx + sw, sy - sh], [sx, sy - sh]], { color: K.grey, width: 3, fill: K.grey, fillOpacity: 0.15 });
    var bars = [0.25, 0.75, 1.25, 1.75, 2.25].map(function (u) { return S.point([sx + u + 0.15, sy - sh + 0.2], { color: K.red, r: 6 }); });
    var dd = S.arrow([sx - 0.25, sy], [sx - 0.25, sy - sh + 0.2], { color: K.yellow, width: 2 }), td = S.tex([sx - 1.4, sy - 0.7], 'd=' + S.fmt(d, 2) + '\\ \\mathrm{m}', { color: K.yellow, size: 0.95 });
    var tAs = S.tex([4.6, 0.8], 'A_s\\approx\\dfrac{M_u}{0{,}9\\,d\\,f_y}=' + S.fmt(Ap, 1) + '\\ \\mathrm{cm^2/m}', { color: K.yellow, size: 0.8 });
    var edges = [0, 7.5, 10, 16, 20, 25, 30];
    var ln = edges.slice(1, -1).map(function (e) { return S.segment([-7.5, -e * sc], [7.8, -e * sc], { color: K.muted, width: 1.5, dash: 5 }); });
    function band(b0, b1, ar, sg) { var m = 0; for (i = 0; i < Z.length; i++) if (Z[i] >= b0 && Z[i] <= b1) m = Math.max(m, Math.abs(ar[i])); return Math.max(10.5, n * m / (0.9 * d * fy) * 1e4); }
    function steps(ar, sg, col) { var p = [[5.4, 0]]; for (var k = 0; k < edges.length - 1; k++) { var w = sg * band(edges[k], edges[k + 1], ar) / 40; p.push([5.4 + w, -edges[k] * sc]); p.push([5.4 + w, -edges[k + 1] * sc]); } p.push([5.4, -5]); return S.polygon(p, { color: col, width: 3, fill: col, fillOpacity: 0.3 }); }
    var sp = steps(EX.map(function (v) { return Math.max(0, v); }), 1, K.red), sn = steps(EN.map(function (v) { return Math.min(0, v); }), -1, K.green);
    var tz = S.text([5.4, -5.45], 'thép cần: đất | hố', { color: K.muted });
    var tfin = S.tex([0, -5.7], '\\text{chỉ sơ bộ: kiểm theo tiêu chuẩn bê tông cốt thép}', { color: K.orange, size: 1 });
    S.step('Từ bao mô men: $M^{+}$ căng phía hố (đỏ), $M^{-}$ căng phía đất (xanh).', [S.create(axis), S.create(cp), S.create(cn), S.write(tp, { delay: 0.6 }), S.write(tn, { delay: 0.6 })]);
    S.step('Nhân hệ số vượt tải $n = 1{,}35$ (ví dụ) để có mô men tính toán $M_u$.', [S.set(g, { v: n }, { dur: 1.6 }), S.write(tMu, { delay: 1 })]);
    S.step('Xét một dải rộng 1 m: chiều cao hữu ích $d = t - a$, trừ lớp bảo vệ lớn của tường vây.', [S.create(rect), S.lag(bars.map(function (b) { return S.create(b); }), 0.12, 0.5), S.create(dd, { delay: 1.2 }), S.write(td, { delay: 1.4 })]);
    S.step('Tay đòn nội lực khoảng $0{,}9d$, nên $A_s \\approx M_u/(0{,}9\\,d\\,f_y)$. Với mô men lớn nhất ta được ' + F2(Ap, 1) + ' cm²/m.', [S.write(tAs), S.indicate(tAs, { delay: 0.8 })]);
    S.step('Rải thép đều từ đỉnh tới chân là lãng phí. Ta chia tường thành vài vùng theo bao.', [S.lag(ln.map(function (l) { return S.create(l); }), 0.15)]);
    S.step('Mỗi vùng lấy thép theo mô men lớn nhất trong vùng (không nhỏ hơn thép cấu tạo): phía hố bên phải, phía đất bên trái.', [S.create(sp), S.create(sn), S.write(tz, { delay: 0.6 })]);
    S.step('Đây mới là bước sơ bộ. Cắt, nứt, neo nối và lực dọc phải kiểm tra theo tiêu chuẩn.', [S.fadeOut([tMu, tz]), S.write(tfin, { delay: 0.5 }), S.indicate(tfin, { delay: 1.2 })], { wait: 1 });
  }
});
