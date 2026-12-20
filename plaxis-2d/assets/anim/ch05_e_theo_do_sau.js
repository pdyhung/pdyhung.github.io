/* E hằng số trong lớp chuyển thành E tăng theo độ sâu: E(y) = E_ref + (y_ref − y)·E_inc; lớp cát 6–14 m (lớp 3 của Đồ án 1) */
GeoAnim.register('ch05_e_theo_do_sau', {
  bbox: [-4.4, 1.5, 11, -9.3],
  build: function (S, K) {
    var s = 0.5, Y = function (z) { return -z * s; }, xs = 1 / 5000, Er = 21000, Ei = 1000, E0 = 25000, Et = S.value(E0), Eb = S.value(E0);
    var gr = S.segment([-3.8, 0], [10.4, 0], { color: K.grey, width: 2 });
    var l1 = S.polygon([[-3.8, 0], [0, 0], [0, Y(6)], [-3.8, Y(6)]], { color: K.grey, fill: K.grey, fillOpacity: 0.12, width: 1 }), l2 = S.polygon([[-3.8, Y(6)], [0, Y(6)], [0, Y(14)], [-3.8, Y(14)]], { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 1 }), l3 = S.polygon([[-3.8, Y(14)], [0, Y(14)], [0, Y(18)], [-3.8, Y(18)]], { color: K.grey, fill: K.grey, fillOpacity: 0.12, width: 1 });
    var n2 = S.text([-1.9, Y(10)], 'cát chặt vừa', { color: K.orange }), t6 = S.text([-2.2, Y(6) + 0.45], '−6 m', { color: K.muted }), t14 = S.text([-2.2, Y(14) - 0.45], '−14 m', { color: K.muted });
    var bar = S.polygon(function () { return [[0.15, Y(6)], [0.15 + Et.s.v * xs, Y(6)], [0.15 + Eb.s.v * xs, Y(14)], [0.15, Y(14)]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var te = S.tex([0.4, Y(14) - 0.8], 'E\\ (\\mathrm{kN/m^2})', { color: K.blue, anchor: 'left' });
    var tc = S.text([8.0, Y(10)], '$E = ' + E0 + '$ ở mọi độ sâu', { color: K.blue });
    var as = S.arrow([-3.4, Y(6.3)], [-3.4, Y(13.7)], { color: K.green, width: 3 }), ts = S.text([-2.0, Y(16.2)], '$\\sigma\'_v$ tăng', { color: K.green });
    var f = S.tex([2.6, -0.6], 'E(y) = E_{ref} + (y_{ref} - y)\\,E_{inc}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var r1 = S.tex([6.6, Y(6) + 0.1], '21\\,000', { color: K.blue, anchor: 'left' }), r2 = S.tex([6.6, Y(10)], '25\\,000', { color: K.blue, anchor: 'left' }), r3 = S.tex([6.6, Y(14)], '29\\,000', { color: K.blue, anchor: 'left' });
    var w = S.text([6.2, Y(17.3)], 'Phía trên $y_{ref}$: $E = E_{ref}$', { color: K.muted });
    S.step('Một lớp cát dày 8 m, từ −6 m tới −14 m. Ứng suất hữu hiệu tăng dần theo độ sâu.', [S.create([l1, l2, l3]), S.create(gr), S.fadeIn([n2, t6, t14], { delay: 0.6 }), S.create(as, { delay: 0.8 }), S.fadeIn(ts, { delay: 1.2 })]);
    S.step('Mặc định MC dùng <b>một E</b> cho cả lớp, ví dụ ' + E0 + ' kN/m². Phần trên bị coi quá cứng, phần dưới quá mềm.', [S.create(bar), S.write(te, { delay: 0.5 }), S.fadeIn(tc, { delay: 0.8 })]);
    S.step('Thực tế đất chặt hơn ở dưới sâu nên cứng hơn. PLAXIS cho khai báo độ cứng tăng tuyến tính theo độ sâu.', [S.write(f)]);
    S.step('Đặt $E_{ref} = 21000$ tại $y_{ref} = −6$ m và $E_{inc} = 1000$ kN/m² trên mỗi mét. Đáy lớp tăng lên 29000.', [S.fadeOut(tc), S.set(Et, { v: Er }, { dur: 1.8 }), S.set(Eb, { v: Er + 8 * Ei }, { dur: 1.8 })]);
    S.step('Giữa lớp $E = ' + (Er + 4 * Ei) + '$ kN/m² đúng bằng giá trị hằng số cũ. Phần trên mềm hơn, phần dưới cứng hơn.', [S.lag([S.write(r1), S.write(r2), S.write(r3)], 0.25), S.indicate(bar)]);
    S.step('Phía trên $y_{ref}$ thì $E$ giữ bằng $E_{ref}$, không giảm thêm. Hãy đặt $y_{ref}$ ở đỉnh lớp.', [S.fadeIn(w)]);
    S.step('Cùng giá trị ở giữa lớp nhưng hình dạng hợp lý hơn: đây là cách nhẹ nhất để làm MC gần thực tế hơn.', [S.indicate(f), S.indicate(bar, { delay: 0.5 })], { wait: 1 });
  }
});
