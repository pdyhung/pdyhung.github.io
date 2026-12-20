/* N-SPT → φ′ của cát: giá trị giữa φ = 27,1 + 0,3N − 0,00054N² (Wolff 1989) và dải ±3° (do sách chọn); cát mịn lớp 3 Đồ án 1 có N = 12–18, φ′ = 30° */
GeoAnim.register('ch08_spt_dai_tham_khao', {
  bbox: [-2.0, 7.8, 11.6, -3.2],
  build: function (S, K) {
    var vn = function (x, d) { return x.toFixed(d).replace(".", ","); };
    var phi = function (N) { return 27.1 + 0.3 * N - 0.00054 * N * N; }, X = function (N) { return N / 5.5; }, Y = function (v) { return (v - 20) / 25 * 6.4; };
    var ax = S.arrow([0, 0], [10.0, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 7.0], { color: K.grey, width: 2 });
    var tx = S.text([9.8, -1.4], 'N-SPT (búa/30 cm)', { color: K.muted, anchor: 'right' }), ty = S.text([0.3, 7.2], "$\\varphi'$ (độ)", { color: K.muted, anchor: 'left' });
    var tk = [0, 10, 20, 30, 40, 50].map(function (v) { return S.text([X(v), -0.5], String(v), { color: K.muted }); }), te = [20, 30, 40].map(function (v) { return S.text([-0.3, Y(v)], String(v), { color: K.muted, anchor: 'right' }); });
    var mid = [], up = [], dn = [], N;
    for (N = 0; N <= 50; N += 2) { mid.push([X(N), Y(phi(N))]); up.push([X(N), Y(phi(N) + 3)]); dn.unshift([X(N), Y(phi(N) - 3)]); }
    var cm = S.polyline(mid, { color: K.blue, width: 4 }), band = S.polygon(up.concat(dn), { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.2 });
    var N0 = 15, p0 = phi(N0), vl = S.segment([X(N0), 0], [X(N0), Y(p0)], { color: K.grey, dash: 6, width: 1.5 }), pm = S.point([X(N0), Y(p0)], { color: K.red, r: 7 });
    var bar = S.segment([X(N0), Y(p0 - 3)], [X(N0), Y(p0 + 3)], { color: K.red, width: 6 });
    var tp = S.text([X(N0) + 0.3, Y(p0 + 3) + 0.25], vn(p0 - 3, 1) + ' – ' + vn(p0 + 3, 1) + '°', { color: K.red, anchor: 'left' });
    var pj = S.point([X(N0), Y(30)], { color: K.yellow, r: 7 }), tj = S.text([X(N0) + 0.3, Y(30) - 0.5], 'đồ án: 30°', { color: K.yellow, anchor: 'left' });
    var rad = Math.PI / 180, Ka = function (p) { return Math.pow(Math.tan((45 - p / 2) * rad), 2); };
    var f1 = S.tex([6.2, 1.2], 'K_a:\\ ' + S.fmt(Ka(p0 - 3), 3) + '\\ (' + S.fmt(p0 - 3, 1) + '^\\circ)\\ \\to\\ ' + S.fmt(Ka(p0 + 3), 3) + '\\ (' + S.fmt(p0 + 3, 1) + '^\\circ)', { color: K.teal, size: 0.9 });
    var f2 = S.text([6.2, -2.0], 'Áp lực chủ động đổi ' + S.fmt((Ka(p0 - 3) / Ka(p0 + 3) - 1) * 100, 0) + ' % chỉ vì ±3°', { color: K.teal });
    var wn = S.text([4.2, -2.7], 'Tương quan chỉ để kiểm tra, không thay thí nghiệm', { color: K.orange });
    S.step('Khi hồ sơ thiếu thí nghiệm cắt, có thể ước $\\varphi\'$ của cát từ số búa SPT. Trục ngang là $N$, trục đứng là $\\varphi\'$.', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 }), S.fadeIn(tk.concat(te), { delay: 0.5 })]);
    S.step('Đường xanh là công thức tham khảo $\\varphi\' = 27{,}1 + 0{,}3N - 0{,}00054N^2$: $N$ càng lớn, cát càng chặt, $\\varphi\'$ càng lớn.', [S.create(cm, { dur: 2 })]);
    S.step('Số liệu thực rất phân tán nên ta vẽ cả một <b>dải</b> ±3° quanh đường giữa. Dải này do sách chọn để thấy mức bất định.', [S.fadeIn(band, { dur: 1.5 })]);
    S.step('Lớp cát mịn lớp 3 có $N$ khoảng 15: $\\varphi\' = ' + S.fmt(p0, 1) + '^\\circ$, dải ' + vn(p0 - 3, 1) + ' đến ' + vn(p0 + 3, 1) + '°.', [S.create(vl), S.create(pm), S.create(bar, { delay: 0.4 }), S.write(tp, { delay: 0.6 })]);
    S.step('Giá trị dùng trong đồ án, $\\varphi\' = 30^\\circ$, nằm trong dải: tương quan không mâu thuẫn với bảng thông số.', [S.create(pj), S.write(tj, { delay: 0.4 })]);
    S.step('Dải ±3° tưởng nhỏ nhưng làm hệ số áp lực chủ động $K_a$ đổi đáng kể.', [S.write(f1)]);
    S.step('Vì vậy hãy chạy thử các giá trị đầu dải và cuối dải (phân tích độ nhạy) trước khi tin vào một con số duy nhất.', [S.write(f2), S.fadeIn(wn, { delay: 0.8 })], { wait: 1.2 });
  }
});
