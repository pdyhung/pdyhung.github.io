/* Hoạt hình ch04: chân cột base plate 1042 — bản đế, lỗ Ø26, bu lông neo; H300 và H350 */
GeoAnim.register('ch04_chan_cot_1042', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function dim(p, q, txt, o, col, sz) { /* đoạn kích thước + nhãn; o = vectơ lệch nhãn */
      var m = [(p[0] + q[0]) / 2 + o[0], (p[1] + q[1]) / 2 + o[1]];
      return [S.segment(p, q, { color: col, width: 2 }), S.tex(m, txt, { color: col, size: sz || 0.8 })];
    }

    var k = 0.019, cx = -2.3, cy = 1.0, tf = 14, tw = 10;
    var tv = S.value(0);
    function lerp(a, b) { return a + (b - a) * tv.s.v; }
    var L = function () { return lerp(360, 410); }, W = function () { return lerp(180, 255); };
    var Hc = function () { return lerp(300, 350); }, Bf = function () { return lerp(150, 175); };
    var s1 = function () { return lerp(160, 210); }, s2 = function () { return lerp(100, 155); };
    function P(x, y) { return [cx + x * k, cy + y * k]; }
    var plate = S.polygon(function () { var a = L() / 2, b = W() / 2; return [P(-a, -b), P(a, -b), P(a, b), P(-a, b)]; },
      { color: K.yellow, fill: K.yellow, fillOpacity: 0.1, width: 3 });
    var col = S.polygon(function () {
      var h = Hc() / 2, b = Bf() / 2, h2 = h - tf, w = tw / 2;
      return [P(-h, -b), P(-h2, -b), P(-h2, -w), P(h2, -w), P(h2, -b), P(h, -b), P(h, b), P(h2, b), P(h2, w), P(-h2, w), P(-h2, b), P(-h, b)];
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var holes = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(function (q) {
      return S.circle(function () { return P(q[0] * s1() / 2, q[1] * s2() / 2); }, 13 * k, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    });
    var lname = S.tex([cx, cy + 2.9], '\\text{PL-180}\\times 360 \\times 16', { color: K.yellow, size: 0.95 });
    var lcol = S.text([cx, cy + 0.0], 'H300', { color: K.blue, size: 0.9 });
    /* dãy kích thước theo chiều dài (H300) */
    var cum = [0, 30, 100, 180, 260, 330, 360], yd = cy - 90 * k - 0.55, dims = [];
    for (var i = 0; i < 6; i++) {
      var a = P(-180 + cum[i], 0)[0], b = P(-180 + cum[i + 1], 0)[0], v = cum[i + 1] - cum[i];
      dims.push(dim([a, yd], [b, yd], String(v), [0, -0.38], i === 0 || i === 5 ? K.blue : (i === 1 || i === 4 ? K.orange : K.purple), 0.65));
    }
    var dtot = S.tex([cx, yd - 0.95], '30+70+80+80+70+30 = ' + (30 + 70 + 80 + 80 + 70 + 30), { size: 0.8 });
    var lhole = S.tex([cx, cy + 2.35], '4 \\text{ lỗ } \\varnothing' + (24 + 2) + ' \\;(\\text{M24} + 2)', { color: K.orange, size: 0.9 });
    /* bảng kiểm tra bên phải */
    var e1 = 100, e2 = 40, d = 24;
    var c1 = S.tex([5.3, 3.4], e1 + ' + ' + s1() + ' + ' + e1 + ' = ' + (2 * e1 + s1()), { size: 1.0 });
    var c2 = S.tex([5.3, 2.5], e2 + ' + ' + s2() + ' + ' + e2 + ' = ' + (2 * e2 + s2()), { size: 1.0 });
    var c3 = S.tex([5.3, 1.4], e2 + ' \\ge 1{,}5\\cdot' + d + ' = ' + 1.5 * d, { color: K.orange, size: 0.95 });
    var c4 = S.tex([5.3, 0.6], s2() + ' \\ge 2{,}5\\cdot' + d + ' = ' + 2.5 * d, { color: K.purple, size: 0.95 });
    var ck = S.tex([5.3, -0.4], '\\text{đạt cả hai ngưỡng}', { color: K.green, size: 0.9 });
    var h350 = S.tex([5.3, -1.6], 'H350: \\; 410\\times 255,\\; s_1 = 210,\\; s_2 = 155', { color: K.orange, size: 0.85 });
    /* mặt đứng bu lông neo */
    var ex = 0, kk = 0.0125, gy = -1.6;
    var conc = S.polygon([[-3.6, gy], [3.6, gy], [3.6, gy - 3.2], [-3.6, gy - 3.2]], { color: K.muted, fill: K.muted, fillOpacity: 0.18, width: 2 });
    var bp = S.polygon([[-1.8, gy], [1.8, gy], [1.8, gy + 0.2], [-1.8, gy + 0.2]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.7, width: 2 });
    var cl = S.polygon([[-1.1, gy + 0.2], [1.1, gy + 0.2], [1.1, gy + 4.4], [-1.1, gy + 4.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var rl = 400, hk = 100, rx = 80 * 0.0125 * 1 + 0.0;
    var rods = [-1, 1].map(function (sg) {
      var x = sg * 80 * 0.0125 * 1.0 * 1;
      return S.polyline([[x, gy + 0.55], [x, gy + 0.2 - rl * kk], [x + sg * hk * kk * 1.2, gy + 0.2 - rl * kk]], { color: K.red, width: 4 });
    });
    var nuts = [-1, 1].map(function (sg) { var x = sg * 80 * 0.0125; return S.polygon([[x - 0.18, gy + 0.2], [x + 0.18, gy + 0.2], [x + 0.18, gy + 0.45], [x - 0.18, gy + 0.45]], { color: K.red, fill: K.red, fillOpacity: 0.7, width: 2 }); });
    var l400 = dim([2.5, gy + 0.2], [2.5, gy + 0.2 - rl * kk], String(rl), [0.55, 0], K.red, 0.9);
    var lA = S.text([2.7, gy - 3.7 + 0.5], 'uốn móc: B = C = 100', { color: K.red, anchor: 'left', size: 0.85 });
    var lcon = S.text([-3.4, gy - 0.5], 'móng bê tông', { color: K.muted, anchor: 'left', size: 0.85 });
    var lbp = S.text([-3.5, gy + 0.85], 'bản đế 16', { color: K.yellow, anchor: 'left', size: 0.85 });
    var lcol2 = S.text([1.35, gy + 3.0], 'cột', { color: K.blue, anchor: 'left', size: 0.9 });
    var plan = [plate, col, holes, lname, lcol, dims, dtot, lhole, c1, c2, c3, c4, ck, h350];

    S.step('Chân cột truyền lực xuống móng qua một <b>bản đế</b>. Chân cột H300 của BT-01 dùng bản đế 180 × 360, dày 16.',
      [S.create(plate, { dur: 1.5 }), S.write(lname, { delay: 1 })]);
    S.step('Cột H300 đặt giữa bản đế. Dài 360 trừ 300 của cột, mỗi đầu thừa $(360 - 300)/2 = ' + (360 - 300) / 2 + '$ mm.',
      [S.create(col, { dur: 1.2 }), S.fadeIn(lcol, { delay: 0.8 })]);
    S.step('Đọc dãy kích thước của bản vẽ: 30 – 70 – 80 – 80 – 70 – 30. Cộng lại đúng bằng chiều dài bản đế.',
      [S.lag(dims.map(function (g) { return S.create(g); }), 0.25), S.write(dtot, { delay: 1.8 })]);
    S.step('Bốn lỗ ở bốn góc: bu lông M24 với tolerance 2 cho lỗ <b>Ø26</b>. Tim lỗ cách mép dài $70 + 30 = 100$.',
      [S.fadeOut(dtot), S.lag(holes.map(function (h) { return S.create(h); }), 0.3), S.write(lhole, { delay: 1.2 })]);
    S.step('Kiểm tra: $100 + 160 + 100 = 360$ và $40 + 100 + 40 = 180$. Mép $40 \\ge 1{,}5d = 36$ và khoảng cách $100 \\ge 2{,}5d = 60$: đạt.',
      [S.fadeOut(dims), S.write([c1, c2], { delay: 0.4 }), S.write([c3, c4], { delay: 1.4 }), S.write(ck, { delay: 2.2 })]);
    S.step('Chân cột giữa là H350: cùng một liên kết 1042, chỉ đổi số — bản đế 255 × 410, khoảng cách bu lông 210 và 155.',
      [S.fadeOut([c1, c2, c3, c4, ck]), S.tween(function (t) { tv.s.v = t; }, { dur: 2 }), S.retex(lname, '\\text{PL-255}\\times 410 \\times 16', { delay: 1 }),
       S.retex(lcol, 'H350'), S.write(h350, { delay: 1.5 })]);
    S.step('Bu lông neo nhìn từ bên: dài 400, uốn móc ở đáy để bám bê tông, có đai ốc ở đầu trên bản đế.',
      [S.fadeOut(plan), S.create(conc), S.create(bp, { delay: 0.5 }), S.create(cl, { delay: 0.8 }), S.create(rods, { delay: 1.4 }), S.fadeIn(nuts, { delay: 2 }),
       S.fadeIn([l400, lA, lcon, lbp, lcol2], { delay: 2.4 })]);
    S.step('<b>Tóm lại:</b> 1042 chỉ cần kích thước bản đế, vị trí bu lông ($s = a - 2e$) và bu lông neo; chân cột khác chỉ đổi vài con số.',
      [S.indicate([bp, rods[0], rods[1]], { dur: 1.2 })], { wait: 1.5 });
  }
});
