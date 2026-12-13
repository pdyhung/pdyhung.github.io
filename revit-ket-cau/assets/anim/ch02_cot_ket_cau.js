/* Hoạt hình ch02 b3: cột kết cấu: đặt tại giao điểm lưới, Base/Top Level, Top Offset, Type b×h, thể tích */
GeoAnim.register('ch02_cot_ket_cau', {
  bbox: [-0.5, 9.8, 16.5, -0.2],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var xs = [0, 3.6, 7.8, 11.4], ys = [0, 4.5, 7.5], p = 0.42, ox = 1.0, oy = 6.1, i, j;
    function PX(i) { return ox + xs[i] * p; }
    function PY(j) { return oy + ys[j] * p; }
    function dm(a, b, c) { return [S.arrow(a, b, { color: c, width: 2 }), S.arrow(b, a, { color: c, width: 2 })]; }
    var gv = [], gh = [], gl = [], pts = [], cols = [];
    for (i = 0; i < 4; i++) {
      gv.push(S.segment([PX(i), oy - 0.4], [PX(i), PY(2) + 0.4], { color: K.blue, width: 1.5, dash: 8 }));
      gl.push(S.tex([PX(i), oy - 0.75], String(i + 1), { color: K.blue, size: 0.75 }));
    }
    for (j = 0; j < 3; j++) {
      gh.push(S.segment([ox - 0.4, PY(j)], [PX(3) + 0.4, PY(j)], { color: K.green, width: 1.5, dash: 8 }));
      gl.push(S.tex([ox - 0.75, PY(j)], 'ABC'.charAt(j), { color: K.green, size: 0.75 }));
    }
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) (function (i, j) {
      pts.push(S.point([PX(i), PY(j)], { color: K.yellow, r: 4 }));
      var a = 0.16, x = PX(i), y = PY(j);
      cols.push(S.polygon([[x - a, y - a], [x + a, y - a], [x + a, y + a], [x - a, y + a]], { color: K.blue, fill: K.blue, fillOpacity: 0.6, width: 1.5 }));
    })(i, j);
    var cnt = S.tex([6.6, 7.5], '4\\cdot 3 = ' + 12, { color: K.yellow, size: 0.95, anchor: 'left' });
    var cnt2 = S.text([6.6, 6.7], 'cột / tầng', { color: K.muted, anchor: 'left', size: 0.85 });
    var atg = S.text([6.6, 5.9], 'At Grids', { color: K.blue, anchor: 'left', size: 0.85 });

    var k = 1.5, H = 3.6, Y1 = 3.3, Y2 = Y1 + H * k, off = S.value(0);
    var L1 = S.segment([10.6, Y1], [14.6, Y1], { color: K.yellow, width: 2.5, dash: 10 });
    var L2 = S.segment([10.6, Y2], [14.6, Y2], { color: K.yellow, width: 2.5, dash: 10 });
    var n1 = S.text([14.8, Y1], 'Level 1', { color: K.yellow, anchor: 'left', size: 0.85 });
    var n2 = S.text([14.8, Y2], 'Level 2', { color: K.yellow, anchor: 'left', size: 0.85 });
    var col = S.polygon(function () { var t = Y2 - 0.35 * off.s.v; return [[12.2, Y1], [13.0, Y1], [13.0, t], [12.2, t]]; },
      { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var hd = dm([11.3, Y1], [11.3, Y2], K.green);
    var ht = S.tex([11.05, (Y1 + Y2) / 2], 'H = ' + f(H, 1), { color: K.green, size: 0.8, anchor: 'right' });
    var bl = S.text([13.3, Y1 + 0.55], 'Base Level', { color: K.blue, anchor: 'left', size: 0.8 });
    var tl = S.text([13.3, Y2 - 0.55], 'Top Level', { color: K.blue, anchor: 'left', size: 0.8 });
    var to = S.text([13.3, Y2 - 1.15], 'Top Offset = −50', { color: K.orange, anchor: 'left', size: 0.8 });

    var hS = S.value(0.22), cx = 2.6, sb = 1.7;
    var sec = S.polygon(function () { var w = 0.22 * 8 / 2, h = hS.s.v * 8; return [[cx - w, sb], [cx + w, sb], [cx + w, sb + h], [cx - w, sb + h]]; },
      { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var sbl = S.tex([cx, sb - 0.45], 'b = 220', { color: K.orange, size: 0.75 });
    var shl = S.tex(function () { return [cx + 1.1, sb + hS.s.v * 4]; }, function () { return 'h = ' + Math.round(hS.s.v * 1000); }, { color: K.orange, size: 0.75, anchor: 'left' });
    var sty = S.tex(function () { return [cx, sb + hS.s.v * 8 + 0.5]; },
      function () { return hS.s.v > 0.26 ? 'C_2:\\ 220\\times 300' : 'C_1:\\ 220\\times 220'; }, { color: K.blue, size: 0.8 });

    var v1 = 0.22 * 0.22 * H, sumH = 3.6 + 3.3 + 3.3, v12 = 12 * 0.22 * 0.22 * sumH;
    var f1 = S.tex([5.2, 2.9], 'V_1 = b\\,h\\,H = 0{,}22\\cdot 0{,}22\\cdot 3{,}6 = ' + f(v1, 3) + '\\ \\mathrm{m^3}', { color: K.white, size: 0.8, anchor: 'left' });
    var f2 = S.tex([5.2, 1.6], 'V = 12\\cdot 0{,}22^2\\,(3{,}6+3{,}3+3{,}3) = ' + f(v12, 2) + '\\ \\mathrm{m^3}', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Trên mặt bằng, hai họ trục cắt nhau tạo ra các <b>giao điểm</b>: mỗi giao điểm là một chỗ có thể đặt cột.',
      [S.lag(gv.concat(gh).map(function (m) { return S.create(m); }), 0.15), S.lag(gl.map(function (m) { return S.write(m); }), 0.1, 0.8), S.lag(S.fadeIn(pts, { scale: 0.2, dur: 0.3 }), 0.06, 1.6)]);
    S.step('Lệnh Column với tùy chọn <b>At Grids</b> đặt cột tại mọi giao điểm một lần: lưới $4 \\times 3$ cho 12 cột mỗi tầng.',
      [S.lag(S.fadeIn(cols, { scale: 0.3, dur: 0.4 }), 0.07), S.write(atg, { delay: 0.5 }), S.write([cnt, cnt2], { delay: 1.2 })]);
    S.step('Nhìn theo mặt đứng: cột đi từ <b>Base Level</b> (Level 1) lên <b>Top Level</b> (Level 2), cao đúng chiều cao tầng $H = 3{,}6$ m.',
      [S.create([L1, L2], { dur: 0.8 }), S.write([n1, n2], { delay: 0.5 }), S.create(col, { delay: 0.6, dur: 1.2 }), S.write([bl, tl], { delay: 1.4 }), S.create(hd, { delay: 1.6 }), S.write(ht, { delay: 1.8 })]);
    S.step('Đặt <b>Top Offset = −50 mm</b>: đỉnh cột hạ xuống để vừa với cốt đỉnh dầm, sàn. Hình vẽ phóng đại cho dễ thấy.',
      [S.write(to), S.tween(function (t) { off.s.v = t; }, { dur: 1.2 })]);
    S.step('Mỗi cột có một <b>Type</b> tiết diện $b \\times h$. Duplicate từ C1 $220 \\times 220$ rồi đổi $h$ thành 300 ta có C2.',
      [S.create(sec, { dur: 1 }), S.write([sbl, shl, sty], { delay: 0.6 }), S.tween(function (t) { hS.s.v = 0.22 + 0.08 * t; }, { dur: 1.4, delay: 1.8 })]);
    S.step('Thể tích một cột C1 cao 3,6 m là $V_1 = b\\,h\\,H$.',
      [S.tween(function (t) { hS.s.v = 0.3 - 0.08 * t; }, { dur: 1 }), S.write(f1, { delay: 0.6 })]);
    S.step('Cả khung 12 cột, ba tầng cao 3,6; 3,3; 3,3 m: cộng chiều cao các tầng rồi nhân với số cột và diện tích tiết diện.',
      [S.write(f2), S.indicate(cols, { delay: 1 })]);
    S.step('Tóm lại: cột đặt tại giao điểm lưới, chạy từ Base đến Top Level, hạ cốt bằng Offset; $V = m\\,n\\,b\\,h \\sum H_k$.',
      [S.indicate([f1, f2], { dur: 1.2 }), S.indicate(col, { dur: 1.2 })], { wait: 1.2 });
  }
});
