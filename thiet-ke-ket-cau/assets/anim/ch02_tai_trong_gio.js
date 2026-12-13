/* Hoạt hình ch02 bài 6: tải gió tĩnh nhà phố 5 tầng — k(z), lực từng tầng, lực cắt chân, nhà bên cạnh */
GeoAnim.register('ch02_tai_trong_gio', {
  bbox: [-5, 18.5, 27, -1.5],
  build: function (S, K) {
    var W0 = 0.83, c = 1.4, h = 3.3, n = 5, By = 12;
    var P = { A: [250, 0.14], B: [300, 0.18], C: [400, 0.28] };
    function kz(z, t) { return 1.844 * Math.pow(z / P[t][0], P[t][1]); }
    var rows = [], V = 0, M = 0, V2 = 0, j;
    for (j = 1; j <= n; j++) {
      var z = j * h, W = W0 * kz(z, 'C') * c, F = W * By * h;
      rows.push({ z: z, zm: z - h / 2, W: W, F: F }); V += F; M += F * z; if (j >= 3) V2 += F;
    }
    var sc = 5.2;
    /* nhà */
    var ground = S.segment([-5, 0], [8, 0], { color: K.grey, width: 3 });
    var floors = [], zl = [];
    for (j = 0; j < n; j++) {
      floors.push(S.polygon([[0, j * h], [5, j * h], [5, (j + 1) * h], [0, (j + 1) * h]], { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 2.5 }));
      zl.push(S.tex([5.5, (j + 1) * h], 'z = ' + S.fmt((j + 1) * h, 1), { color: K.muted, size: 0.75, anchor: 'left' }));
    }
    /* bước 2: gió đều */
    var flow = [], j2;
    for (j2 = 0; j2 < n; j2++) flow.push(S.arrow([-4.2, rows[j2].zm], [-0.3, rows[j2].zm], { color: K.teal, width: 3 }));
    var cp1 = S.tex([-1.3, 17.6], '+0{,}8', { color: K.teal, size: 0.95 });
    var cp2 = S.tex([6.6, 17.6], '-0{,}6', { color: K.orange, size: 0.95 });
    var cc = S.tex([13, 12.5], 'c = 0{,}8 + 0{,}6 = ' + S.fmt(1.4, 1), { color: K.yellow, size: 1.2, anchor: 'left' });
    /* bước 3 */
    var f1 = S.tex([10.5, 15.5], 'W_j = W_0\\,k(z_j)\\,c', { color: K.yellow, size: 1.35, anchor: 'left' });
    var f2 = S.tex([10.5, 12.3], 'W_0 = ' + S.fmt(W0, 2) + '\\ \\text{kN/m}^2\\ (\\text{TP.HCM, vùng II-A})', { color: K.red, size: 0.95, anchor: 'left' });
    var f3 = S.tex([10.5, 9.8], 'k(z) = 1{,}844\\left(\\dfrac{z}{400}\\right)^{0{,}28}\\ (\\text{địa hình C})', { color: K.green, size: 1, anchor: 'left' });
    /* bước 4: đồ thị k(z) */
    var kx0 = 11, kk = 11;
    function KX(k) { return kx0 + k * kk; }
    var ax = S.arrow([kx0, 0], [kx0, 17.5], { color: K.grey, width: 2 }), ay = S.arrow([kx0, 0], [26, 0], { color: K.grey, width: 2 });
    var tk = S.tex([26, -1], 'k', { color: K.text, size: 0.9 }), tz = S.tex([kx0 - 0.5, 17.8], 'z', { color: K.text, size: 0.9 });
    function curve(t, col) {
      var pts = []; for (var z = 0.5; z <= 16.6; z += 0.5) pts.push([KX(kz(z, t)), z]);
      return S.path(pts, { color: col, width: 3.5 });
    }
    var cA = curve('A', K.red), cB = curve('B', K.orange), cC = curve('C', K.green);
    var tA = S.tex([KX(kz(16.5, 'A')) + 0.4, 16.5], 'A', { color: K.red, size: 0.9, anchor: 'left' });
    var tB = S.tex([KX(kz(16.5, 'B')) + 0.4, 15.4], 'B', { color: K.orange, size: 0.9, anchor: 'left' });
    var tC = S.tex([KX(kz(16.5, 'C')) + 0.4, 14.3], 'C', { color: K.green, size: 0.9, anchor: 'left' });
    var kv = S.tex([11.6, 16.2], 'k(16{,}5) = ' + S.fmt(kz(16.5, 'C'), 3) + '\\ \\text{(C)}', { color: K.green, size: 0.9, anchor: 'left' });
    var kv2 = S.tex([11.6, 14.6], 'k(3{,}3) = ' + S.fmt(kz(3.3, 'C'), 3), { color: K.green, size: 0.9, anchor: 'left' });
    /* bước 5: lực từng tầng */
    var warr = [], flab = [];
    rows.forEach(function (r) {
      warr.push(S.arrow([-r.W * sc, r.zm], [-0.1, r.zm], { color: K.teal, width: 4 }));
      flab.push(S.tex([5.5, r.zm], 'F = ' + S.fmt(r.F, 1) + '\\ \\text{kN}', { color: K.yellow, size: 0.85, anchor: 'left' }));
    });
    var f4 = S.tex([12.5, 14], 'F_j = W_j\\, B_y\\, h', { color: K.yellow, size: 1.2, anchor: 'left' });
    var f5 = S.tex([12.5, 11.8], 'B_y = ' + S.fmt(By, 0) + '\\ \\text{m},\\ h = ' + S.fmt(h, 1) + '\\ \\text{m}', { color: K.text, size: 0.95, anchor: 'left' });
    /* bước 6: lực cắt và mô men */
    var tot = S.arrow([-4.8, 0.6], [-0.1, 0.6], { color: K.red, width: 5 });
    var f6 = S.tex([12.5, 8.6], 'V_x = \\sum F_j = ' + S.fmt(V, 1) + '\\ \\text{kN}', { color: K.red, size: 1.15, anchor: 'left' });
    var f7 = S.tex([12.5, 6.2], 'M = \\sum F_j z_j = ' + S.fmt(M, 0) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.purple, size: 1.15, anchor: 'left' });
    /* bước 7: nhà bên cạnh */
    var nb = S.polygon([[-4.5, 0], [-0.4, 0], [-0.4, 6.6], [-4.5, 6.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.4, width: 2.5 });
    var nbt = S.text([-2.45, 3.3], 'nhà bên', { color: K.white, size: 0.85 });
    var nbd = S.segment([-5, 6.6], [8, 6.6], { color: K.orange, dash: 8, width: 2 });
    var f8 = S.tex([12.5, 3.4], 'V_x = ' + S.fmt(V2, 1) + '\\ \\text{kN}\\ (-' + S.fmt((1 - V2 / V) * 100, 1) + '\\%)', { color: K.orange, size: 1.15, anchor: 'left' });
    var f9 = S.text([12.5, 1.4], 'Chỉ tính từ cao độ 6,6 m trở lên', { color: K.orange, size: 0.85, anchor: 'left' });
    var sm = S.tex([19, 10], 'W_j = W_0\\,k(z_j)\\,c', { color: K.yellow, size: 1.5 });
    var sm2 = S.tex([19, 7.6], 'F_j = W_j B_y h', { color: K.teal, size: 1.4 });

    S.step('Một nhà phố <b>5 tầng</b>, mỗi tầng cao $h = 3{,}3$ m, tổng cao $16{,}5$ m. Gió thổi ngang vào mặt bên của nhà.',
      [S.create(ground), S.lag(S.create(floors), 0.25), S.fadeIn(zl, { delay: 1.2 })]);
    S.step('Mặt đón gió chịu <b>đẩy</b> ($+0{,}8$), mặt khuất gió chịu <b>hút</b> ($-0{,}6$). ETABS cộng hai mặt nên nhập hệ số khí động $c = 1{,}4$.',
      [S.lag(S.create(flow), 0.15), S.write(cp1, { delay: 1 }), S.write(cp2, { delay: 1.3 }), S.write(cc, { delay: 1.8 })]);
    S.step('Áp lực gió tĩnh: $W_j = W_0\\,k(z_j)\\,c$. TP.HCM thuộc vùng II-A nên $W_0 = 0{,}83$ kN/m²; $k(z)$ phụ thuộc độ cao và địa hình.',
      [S.fadeOut([cp1, cp2, cc], { dur: 0.5 }), S.write(f1), S.write(f2, { delay: 1 }), S.write(f3, { delay: 2 })], { wait: 1 });
    S.step('Càng lên cao gió càng mạnh: $k$ tăng theo $z$. Địa hình trống trải (A) cho $k$ lớn hơn địa hình bị che chắn (C) — nhà phố đô thị chọn C.',
      [S.fadeOut([f1, f2, f3, flow], { dur: 0.5 }), S.create(ax, { delay: 0.6 }), S.create(ay, { delay: 0.6 }), S.write(tk, { delay: 0.8 }), S.write(tz, { delay: 0.8 }),
        S.create(cA, { delay: 1, dur: 1.5 }), S.create(cB, { delay: 1.6, dur: 1.5 }), S.create(cC, { delay: 2.2, dur: 1.5 }),
        S.fadeIn([tA, tB, tC], { delay: 3 }), S.write(kv, { delay: 3.3 }), S.write(kv2, { delay: 3.8 })], { wait: 1 });
    S.step('Với địa hình C, $k$ từ $' + S.fmt(kz(3.3, 'C'), 2) + '$ ở tầng 1 đến $' + S.fmt(kz(16.5, 'C'), 2) + '$ ở tầng mái, nên mũi tên gió dài dần theo chiều cao. Lực mỗi tầng $F_j = W_j B_y h$.',
      [S.fadeOut([ax, ay, tk, tz, cA, cB, cC, tA, tB, tC, kv, kv2, zl], { dur: 0.5 }), S.lag(S.create(warr), 0.25, 0.6), S.lag(S.write(flab), 0.25, 1), S.write(f4, { delay: 1.5 }), S.write(f5, { delay: 2.2 })], { wait: 1 });
    S.step('Cộng lực các tầng được <b>lực cắt chân</b> $V_x = ' + S.fmt(V, 1) + '$ kN, và <b>mô men lật</b> $M = \\sum F_j z_j = ' + S.fmt(M, 0) + '$ kN·m.',
      [S.fadeOut([f4, f5], { dur: 0.4 }), S.create(tot, { delay: 0.5 }), S.write(f6, { delay: 0.8 }), S.write(f7, { delay: 1.8 })], { wait: 1 });
    S.step('Nếu hai bên đã có nhà cao $6{,}6$ m che chắn, có thể chỉ tính gió từ cao độ đó trở lên: tầng 1, 2 bị bỏ.',
      [S.fadeIn(nb, { delay: 0.2 }), S.write(nbt, { delay: 0.6 }), S.create(nbd, { delay: 0.8 }), S.fadeOut([warr[0], warr[1], flab[0], flab[1], tot], { delay: 1.2 }), S.fadeOut([f6, f7], { delay: 1.2 })], { wait: 0.5 });
    S.step('Lực cắt chân còn $' + S.fmt(V2, 1) + '$ kN, giảm $' + S.fmt((1 - V2 / V) * 100, 1) + '$ %. Nhưng nhà bên có thể bị phá bỏ sau này, nên người thiết kế phải cân nhắc và ghi rõ vào thuyết minh.',
      [S.write(f8), S.write(f9, { delay: 0.8 })], { wait: 1.2 });
    S.step('<b>Tổng kết:</b> $W_j = W_0 k(z_j) c$ với $W_0 = 0{,}83$, $c = 1{,}4$; lực tầng $F_j = W_j B_y h$; cộng lại ra lực cắt chân và mô men lật.',
      [S.fadeOut([f8, f9, nb, nbt, nbd], { dur: 0.5 }), S.fadeIn([warr[0], warr[1], flab[0], flab[1], tot], { delay: 0.6 }), S.write(sm, { delay: 0.8 }), S.write(sm2, { delay: 1.6 }), S.indicate(sm, { delay: 2.6 })], { wait: 1.5 });
  }
});
