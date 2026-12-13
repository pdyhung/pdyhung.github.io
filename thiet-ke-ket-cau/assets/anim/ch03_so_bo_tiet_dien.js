/* Hoạt hình ch03 bài 3: sơ bộ tiết diện cột (A_c = N/R_b), dầm (L/12), sàn */
GeoAnim.register('ch03_so_bo_tiet_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Lx = 4, Ly = 5.5, n = 7, q = 15, Rb = 11.5;
    var Ad = (Lx + Lx) / 2 * (Ly + Ly) / 2;
    var N = Ad * n * q, Ac = N * 1000 / Rb;
    var sc = 0.55, cx = -5, cy = 0.2;
    function P(i, j) { return [cx + i * Lx * sc, cy + j * Ly * sc]; }
    var i, j, grid = [], cols = [];
    for (i = -1; i <= 1; i++) {
      grid.push(S.segment(P(i, -1), P(i, 1), { color: K.muted, width: 2 }));
      grid.push(S.segment(P(-1, i), P(1, i), { color: K.muted, width: 2 }));
      for (j = -1; j <= 1; j++) {
        var c = P(i, j), cc = (i === 0 && j === 0);
        cols.push(S.polygon([[c[0] - 0.12, c[1] - 0.12], [c[0] + 0.12, c[1] - 0.12], [c[0] + 0.12, c[1] + 0.12], [c[0] - 0.12, c[1] + 0.12]], { color: cc ? K.yellow : K.white, fill: cc ? K.yellow : K.white, fillOpacity: 0.7, width: 1.5 }));
      }
    }
    var a = P(-0.5, -0.5), b = P(0.5, 0.5);
    var trib = S.polygon([a, [b[0], a[1]], b, [a[0], b[1]]], { color: K.blue, fill: K.blue, fillOpacity: 0.28, width: 2.5 });
    var tL = S.tex([cx, 4.2], 'A_d = 4\\times 5{,}5 = ' + S.fmt(Ad, 0) + '\\ \\text{m}^2', { color: K.blue, size: 0.85 });
    var sp1 = S.tex([cx, cy - 2.2], 'L_x = 4\\ \\text{m}', { color: K.muted, size: 0.7 });
    // chồng 7 tầng
    var fl = [], flab = [], sx = 1.2, sw = 2.4;
    for (i = 0; i < n; i++) {
      fl.push(S.polygon([[sx, -3.6 + i * 0.55], [sx + sw, -3.6 + i * 0.55], [sx + sw, -3.35 + i * 0.55], [sx, -3.35 + i * 0.55]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 1.5 }));
    }
    var colBar = S.polygon([[sx + sw / 2 - 0.1, -3.9], [sx + sw / 2 + 0.1, -3.9], [sx + sw / 2 + 0.1, 0.4], [sx + sw / 2 - 0.1, 0.4]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.6, width: 1.5 });
    var cnt = S.value(0);
    var nTex = S.tex([sx + 1.2, 1.2], function () { var k = Math.round(cnt.s.v); return 'N = ' + S.fmt(Ad * q, 0) + '\\times ' + k + ' = ' + S.fmt(Ad * q * k, 0) + '\\ \\text{kN}'; }, { color: K.orange, size: 0.9 });
    var qTex = S.tex([2.4, -4.5], 'q = 15\\ \\text{kN/m}^2', { color: K.blue, size: 0.75 });
    var acEq = S.tex([4.4, 3.2], 'A_c = \\dfrac{N}{R_b} = \\dfrac{' + S.fmt(N, 0) + '\\cdot 10^3}{11{,}5} \\approx ' + S.fmt(Math.round(Ac / 1000), 0) + '\\cdot10^3\\ \\text{mm}^2', { color: K.yellow, size: 0.85 });
    // tiết diện đổi hình, giữ nguyên diện tích
    var wv = S.value(Math.sqrt(Ac)), u = 0.0044, mx = 5.8, my = -1.6;
    function secPts() { var w = wv.s.v, h = Ac / w; return [[mx - w * u / 2, my - h * u / 2], [mx + w * u / 2, my - h * u / 2], [mx + w * u / 2, my + h * u / 2], [mx - w * u / 2, my + h * u / 2]]; }
    var sec = S.polygon(secPts, { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 3 });
    var secT = S.tex([mx, my - 2.7], function () { var w = wv.s.v; return S.fmt(w, 0) + '\\times ' + S.fmt(Ac / w, 0) + '\\ \\text{mm}'; }, { color: K.white, size: 0.85 });
    // dầm
    var L = 5.5, h = L * 1000 / 12;
    var bx0 = -5, bx1 = 0.5, by = 0.5, bu = 0.0016;
    var sup = [S.polygon([[bx0 - 0.15, by - 2], [bx0 + 0.15, by - 2], [bx0 + 0.15, by + 0.5], [bx0 - 0.15, by + 0.5]], { color: K.white, fill: K.white, fillOpacity: 0.5 }),
      S.polygon([[bx1 - 0.15, by - 2], [bx1 + 0.15, by - 2], [bx1 + 0.15, by + 0.5], [bx1 - 0.15, by + 0.5]], { color: K.white, fill: K.white, fillOpacity: 0.5 })];
    var beam = S.polygon([[bx0 + 0.15, by - h * bu], [bx1 - 0.15, by - h * bu], [bx1 - 0.15, by], [bx0 + 0.15, by]], { color: K.green, fill: K.green, fillOpacity: 0.4, width: 3 });
    var bd = S.tex([(bx0 + bx1) / 2, by + 0.5], 'L = 5{,}5\\ \\text{m}', { color: K.muted, size: 0.8 });
    var bh = S.tex([(bx0 + bx1) / 2, by - h * bu - 0.5], 'h_d = \\dfrac{L}{12} = \\dfrac{5500}{12} = ' + S.fmt(h, 0) + '\\ \\text{mm}', { color: K.green, size: 0.85 });
    var bh2 = S.tex([(bx0 + bx1) / 2, by - h * bu - 1.8], 'L = 4\\ \\text{m}: \\ 4000/12 = ' + S.fmt(4000 / 12, 0) + '\\ \\text{mm}', { color: K.green, size: 0.8 });
    var uni = S.tex([4.3, 2.3], '\\text{Thống nhất dầm } 200\\times 400', { color: K.yellow, size: 0.9 });
    var uniB = S.polygon([[3.5, -0.6], [5.1, -0.6], [5.1, 1.0], [3.5, 1.0]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 3 });
    var slab = S.tex([4.3, -2.7], '\\text{Sàn hầm } 150\\ \\text{mm};\\ \\text{sàn tầng ở } 100\\text{–}120\\ \\text{mm}', { color: K.blue, size: 0.8 });
    var uniS = S.polygon([[3.4, -2], [5.2, -2], [5.2, -1.7], [3.4, -1.7]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });

    S.step('Cột nhận tải từ sàn xung quanh: <b>diện tích truyền tải</b> $A_d$ là nửa ô sàn mỗi phía. Cột giữa với nhịp 4 m và 5,5 m có $A_d = 4\\times 5{,}5 = 22$ m².',
      [S.create(grid), S.fadeIn(cols, { delay: 0.8 }), S.create(trib, { delay: 1.5 }), S.write([tL, sp1], { delay: 2 })]);
    S.step('Cột chịu tải của $n = 7$ tầng (6 tầng cộng một phần tải nước hồ bơi), mỗi mét vuông sàn $q = 15$ kN/m²: mỗi tầng góp $22\\times15 = 330$ kN.',
      [S.create(colBar), S.lag(S.fadeIn(fl, { shift: [0, 0.3], dur: 0.5 }), 0.45, 0.5), S.tween(function (t) { cnt.s.v = t * n; }, { dur: 3.2, delay: 0.5, ease: 'linear' }), S.write([nTex, qTex], { delay: 0.6 })], { wait: 1 });
    S.step('Chia lực dọc cho cường độ chịu nén $R_b = 11{,}5$ MPa của B20: $A_c = N/R_b \\approx 2\\cdot10^5$ mm².',
      [S.write(acEq), S.indicate(acEq, { delay: 1.3 })]);
    S.step('Cùng diện tích ấy có thể là cột vuông ~$448\\times448$ hay chữ nhật mảnh $200\\times1004$: kiến trúc là người chọn dáng cột.',
      [S.fadeIn(sec), S.write(secT, { delay: 0.4 }), S.tween(function (t) { wv.s.v = Math.sqrt(Ac) + (200 - Math.sqrt(Ac)) * t; }, { dur: 3, delay: 1, ease: 'inOut' })], { wait: 1 });
    S.step('Sang dầm: chiều cao sơ bộ $h_d = L/12$. Nhịp 5,5 m cho $h_d \\approx 458$ mm; nhịp 4 m cho $\\approx 333$ mm.',
      [S.fadeOut([tL, sp1, nTex, qTex, acEq, sec, secT, colBar].concat(fl, cols, grid, [trib]), { dur: 0.6 }), S.create(sup, { delay: 0.8 }), S.create(beam, { delay: 1 }), S.write([bd, bh, bh2], { delay: 1.8 })]);
    S.step('Hai loại dầm chênh nhau 50 mm làm cốp pha rắc rối; ta <b>thống nhất 200×400</b>. Sàn hầm dày 150 mm, sàn tầng ở 100–120 mm.',
      [S.create(uniB, { delay: 0.3 }), S.write(uni, { delay: 0.5 }), S.fadeIn(uniS, { delay: 1.8 }), S.write(slab, { delay: 2 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> cột $A_c = N/R_b$ với $N = A_d\\,n\\,q$; dầm $h = L/12$; sàn 100–150 mm — rồi đối chiếu với kiến trúc.',
      [S.indicate([uni, slab, bh], { dur: 1.2 })], { wait: 1.5 });
  }
});
