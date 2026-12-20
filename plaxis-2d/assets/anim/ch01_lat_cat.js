/* Hố dài → lát 1 m (plane strain); giếng tròn → quạt 1 radian (axisymmetry) */
GeoAnim.register('ch01_lat_cat', {
  bbox: [-8.4, 5, 8.4, -5],
  build: function (S, K) {
    function pr(x, y, t) { return [x - 5 + t * 0.55, y + t * 0.32 - 1]; }
    function slab(a, b, c, f) { return [S.polygon([pr(0, 0, a), pr(2.2, 0, a), pr(2.2, 1.6, a), pr(0, 1.6, a)], { color: c, fill: c, fillOpacity: f }), S.polygon([pr(0, 1.6, a), pr(2.2, 1.6, a), pr(2.2, 1.6, b), pr(0, 1.6, b)], { color: c, fill: c, fillOpacity: f * 0.8 }), S.polygon([pr(2.2, 0, a), pr(2.2, 1.6, a), pr(2.2, 1.6, b), pr(2.2, 0, b)], { color: c, fill: c, fillOpacity: f * 0.6 })]; }
    var lon = slab(0, 5, K.blue, 0.18), one = slab(2, 3, K.yellow, 0.75);
    var t1 = S.text([-4.2, 3.6], 'Hố đào dài', { size: 1.1, color: K.blue }), t1b = S.text([-4.2, -2.4], 'lát dày 1 m', { color: K.yellow }), t1c = S.text([-4.2, -3.6], 'kết quả: kN/m, kNm/m', { color: K.white });
    var c = [4.3, 0.3], R = 2.2, ci = S.circle(c, R, { color: K.green, fill: K.green, fillOpacity: 0.18 });
    var w = S.polygon([c].concat(S.circlePts(c, R, -0.5, 0.5, 24)), { color: K.orange, fill: K.orange, fillOpacity: 0.7 });
    var t2 = S.text([4.3, 3.6], 'Giếng tròn (nhìn từ trên)', { size: 1.1, color: K.green }), t2b = S.text([4.3, -2.4], 'quạt 1 radian', { color: K.orange }), t2c = S.tex([4.3, -3.6], '\\text{total} = 2\\pi \\times (\\text{1 rad})', { color: K.white });
    var sep = S.segment([0, 4], [0, -4.4], { color: K.muted, dash: 8, width: 2 });
    S.step('Hố đào tầng hầm thường <b>dài hơn rộng</b>. Ở giữa chiều dài, mọi mặt cắt đều giống nhau.', [S.lag(S.create(lon), 0.3), S.write(t1, { delay: 0.5 })]);
    S.step('Đất không thể dịch chuyển theo phương dài, nên chỉ cần tính <b>một lát dày 1 m</b>: biến dạng phẳng (plane strain).', [S.lag(S.create(one), 0.3), S.write(t1b, { delay: 0.8 })]);
    S.step('Vì vậy lực và mô men đọc ra luôn tính <b>trên một mét dài</b> tường.', [S.write(t1c)]);
    S.step('Giếng tròn, móng tròn, cọc đơn thì khác: mọi mặt cắt qua tâm giống nhau.', [S.create(sep, { dur: 0.6 }), S.create(ci, { delay: 0.4 }), S.write(t2, { delay: 0.6 })]);
    S.step('Ta tính một <b>quạt 1 radian</b>: đối xứng trục (axisymmetry), với trục $x = 0$ là tâm.', [S.create(w), S.write(t2b, { delay: 0.6 })]);
    S.step('Cả vòng tròn có $2\\pi$ radian, nên lực toàn phần bằng $2\\pi$ lần lực của một radian.', [S.write(t2c)]);
    S.step('Chọn sai kiểu mô hình là chọn sai <b>bài toán</b>: không lưới mịn nào cứu được.', [S.indicate([one[0], w])], { wait: 1 });
  }
});
