/* Hội tụ lưới: lún lớn nhất theo số ẩn với T3 và T6 (PK.fe, tải băng 5 m trên miền 40 × 20 m) */
GeoAnim.register('ch03_hoi_tu', {
  bbox: [-1.8, 5.2, 10.2, -2.4],
  build: function (S, K) {
    var NS = [2, 3, 4, 6, 8, 12, 16], fmt = S.fmt;
    function run(t, n) { var r = PK.fe({ W: 40, H: 20, nx: n, ny: n, type: t, E: 10000, nu: 0.3, q: 100, bq: 5 }); return { w: r.wmax * 1000, nd: r.ndof }; }
    var T3 = NS.map(function (n) { return run(3, n); }), T6 = NS.map(function (n) { return run(6, n); }), ref = T6[T6.length - 1].w, lo = 0.4 * ref, hi = 1.08 * ref;
    function X(nd) { return 9 * (Math.log(nd) - Math.log(15)) / (Math.log(2600) - Math.log(15)); } function Y(w) { return 4 * (Math.max(w, lo) - lo) / (hi - lo); }
    var ax = S.arrow([0, 0], [9.6, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 4.6], { color: K.grey, width: 2 });
    var tx = S.text([9.6, -1.25], 'số ẩn (thang log)', { color: K.grey, anchor: 'right' }), ty = S.text([0.2, 4.95], 'lún lớn nhất (mm)', { color: K.grey, anchor: 'left' });
    var tk = [100, 1000].map(function (v) { return S.text([X(v), -0.4], String(v), { color: K.grey }); });
    var refL = S.segment([0, Y(ref)], [9.4, Y(ref)], { color: K.green, width: 3, dash: 9 }), tref = S.text([0.3, Y(ref) + 0.7], 'mốc T6 16 × 16 = ' + fmt(ref, 1).replace('{,}', ',') + ' mm', { color: K.green, anchor: 'left' });
    function ser(A, col) { return { pts: A.map(function (p) { return S.point([X(p.nd), Y(p.w)], { color: col, r: 6 }); }), line: S.polyline(A.map(function (p) { return [X(p.nd), Y(p.w)]; }), { color: col, width: 3 }) }; }
    var s3 = ser(T3, K.orange), s6 = ser(T6, K.blue), t3 = S.text([X(T3[0].nd) + 0.2, Y(T3[0].w) - 0.45], 'T3', { color: K.orange, anchor: 'left' }), t6 = S.text([X(T6[1].nd) + 0.25, Y(T6[1].w) - 0.5], 'T6', { color: K.blue, anchor: 'left' });
    var e3 = 100 * (T3[6].w - ref) / ref, d68 = 100 * Math.abs(T6[4].w - T6[5].w) / ref, d812 = 100 * Math.abs(T6[5].w - T6[6].w) / ref;
    var gap = S.segment([X(T3[6].nd), Y(T3[6].w)], [X(T3[6].nd), Y(ref)], { color: K.yellow, width: 4 }), tgap = S.text([X(T3[6].nd) + 0.3, Y(T3[6].w) - 0.45], 'còn thấp ' + fmt(-e3, 1).replace('{,}', ',') + ' %', { color: K.yellow, anchor: 'left' });
    var box = S.polyline([[X(T6[4].nd) - 0.2, Y(T6[4].w) - 0.5], [X(T6[6].nd) + 0.25, Y(T6[4].w) - 0.5], [X(T6[6].nd) + 0.25, Y(ref) + 0.35], [X(T6[4].nd) - 0.2, Y(ref) + 0.35], [X(T6[4].nd) - 0.2, Y(T6[4].w) - 0.5]], { color: K.yellow, width: 3, dash: 6 });
    var tstab = S.text([X(T6[3].nd) + 0.2, Y(ref) - 1.3], 'đổi ' + fmt(d68, 2).replace('{,}', ',') + ' % rồi ' + fmt(d812, 2).replace('{,}', ',') + ' %', { color: K.yellow, anchor: 'left' });
    S.step('Bài toán thử: tải băng rộng 5 m trên nền đàn hồi 40 × 20 m. Ta đo <b>lún lớn nhất</b> khi lưới mịn dần (số ẩn tăng).', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.4 }), S.write(tk, { delay: 0.6 })]);
    S.step('Tam giác 3 nút trên lưới thô cho lún rất nhỏ: phần tử quá <b>cứng</b>.', [S.create(s3.pts[0]), S.write(t3, { delay: 0.3 })]);
    S.step('Mịn dần lưới, lún tăng lên.', [S.create(s3.line, { dur: 2.2 }), S.lag(s3.pts.slice(1).map(function (p) { return S.create(p); }), 0.3)]);
    S.step('Mốc so sánh là kết quả của tam giác 6 nút trên lưới mịn nhất. Ngay cả 16 × 16 ô, T3 vẫn chưa tới.', [S.create(refL), S.write(tref, { delay: 0.4 }), S.create(gap, { delay: 0.9 }), S.write(tgap, { delay: 1.2 })]);
    S.step('Cùng lưới, tam giác 6 nút gần mốc ngay từ lưới thô, rồi gần như đứng yên.', [S.fadeOut([gap, tgap], { dur: 0.4 }), S.create(s6.line, { dur: 2 }), S.lag(s6.pts.map(function (p) { return S.create(p); }), 0.25), S.write(t6, { delay: 0.5 })]);
    S.step('Dấu hiệu hội tụ: làm mịn thêm mà kết quả chỉ đổi cỡ $' + fmt(d812, 1) + '$ %. Lúc đó lưới đủ mịn cho đại lượng này.', [S.create(box), S.write(tstab, { delay: 0.5 })]);
    S.step('Quy trình: tính với ba mức lưới, so sánh đại lượng cần dùng (chuyển vị tường, lún, nội lực), dừng khi thay đổi đủ nhỏ.', [S.indicate([box, tstab], { color: K.yellow })], { wait: 1 });
  }
});
