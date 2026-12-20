/* Hoạt hình chương 14: nguyên lý Müller-Breslau cho dầm liên tục ba nhịp (ĐAH phản lực gối B, mômen giữa nhịp 2, mômen tại gối B)
   và cách bố trí hoạt tải. Tung độ đã chuẩn hoá, tính trước bằng bộ giải độ cứng (3 nhịp 6 m, 12 điểm mỗi nhịp). */
GeoAnim.register('ch14_muller_breslau', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var RB = [0, 0.132, 0.263, 0.389, 0.509, 0.620, 0.722, 0.811, 0.885, 0.943, 0.982, 1.000, 0.996, 0.967, 0.917, 0.849, 0.767, 0.673, 0.572, 0.467, 0.361, 0.258, 0.161, 0.074, 0, -0.058, -0.101, -0.131, -0.147, -0.153, -0.149, -0.137, -0.118, -0.093, -0.065, -0.033, 0];
    var M9 = [0, -0.047, -0.093, -0.134, -0.169, -0.197, -0.214, -0.220, -0.212, -0.188, -0.146, -0.084, 0, 0.107, 0.238, 0.393, 0.571, 0.774, 1.000, 0.774, 0.571, 0.393, 0.238, 0.107, 0, -0.084, -0.146, -0.188, -0.212, -0.220, -0.214, -0.197, -0.169, -0.134, -0.093, -0.047, 0];
    var MB = [0, -0.215, -0.421, -0.609, -0.770, -0.895, -0.974, -1.000, -0.962, -0.853, -0.662, -0.380, 0, -0.327, -0.556, -0.700, -0.770, -0.776, -0.731, -0.645, -0.529, -0.396, -0.256, -0.120, 0, 0.095, 0.165, 0.213, 0.241, 0.250, 0.244, 0.224, 0.192, 0.152, 0.105, 0.054, 0];
    var x0 = -7.5, W = 15, yb = 0.6, A = 1.9, X = function (i) { return x0 + W * i / 36; };
    var flat = RB.map(function (v, i) { return [X(i), yb]; });
    function shape(arr, a) { return arr.map(function (v, i) { return [X(i), yb + v * (a || A)]; }); }
    var sx = [0, 12, 24, 36].map(X);
    var beam = S.path(flat, { color: K.blue, width: 5 });
    var ref = S.segment([x0, yb], [x0 + W, yb], { color: K.grey, width: 1.2, dash: 5 });
    var sups = sx.map(function (x) { return S.polygon([[x, yb - 0.08], [x - 0.35, yb - 0.6], [x + 0.35, yb - 0.6]], { color: K.white, width: 2 }); });
    var labs = ['A', 'B', 'C', 'D'].map(function (t, i) { return S.tex([sx[i], yb - 1.0], t, { color: K.white, size: 0.8 }); });
    var push = S.arrow([sx[1], yb - 2.2], [sx[1], yb - 0.7], { color: K.yellow, width: 3.5 });
    var one = S.tex([sx[1] + 0.6, yb + A + 0.4], '1', { color: K.yellow, size: 0.9 });
    var t1 = S.tex([0, 3.9], '\\text{ĐAH } R_B:\\ \\text{bỏ gối } B,\\ \\text{nâng } B \\text{ lên } 1', { color: K.white, size: 0.85 });
    // vùng tải
    function block(a, b, col) { return S.polygon([[X(a), -2.6], [X(a), -2.0], [X(b), -2.0], [X(b), -2.6]], { color: col || K.red, fill: col || K.red, fillOpacity: 0.35, width: 2 }); }
    var bR = [block(0, 24)], bM = [block(12, 24)], bB = [block(0, 24)];
    var tl = S.text([0, -3.4], 'hoạt tải đặt nơi tung độ dương', { color: K.red, size: 0.75 });
    var tl2 = S.text([0, -3.4], 'hoạt tải đặt nơi tung độ âm (mômen âm lớn nhất)', { color: K.red, size: 0.75 });
    var hinge9 = S.dot([X(18), yb + A], { color: K.yellow, r: 7 });
    var t2 = S.tex([0, 3.9], '\\text{ĐAH } M \\text{ giữa nhịp } BC:\\ \\text{đặt khớp, xoay tương đối } 1', { color: K.white, size: 0.85 });
    var hingeB = S.dot([sx[1], yb], { color: K.yellow, r: 7 });
    var t3 = S.tex([0, 3.9], '\\text{ĐAH } M_B:\\ \\text{khớp tại gối } B,\\ \\text{hai nhịp xoay ngược chiều}', { color: K.white, size: 0.85 });
    S.step('Dầm liên tục ba nhịp bằng nhau. Theo Müller-Breslau, đường ảnh hưởng của một đại lượng là hình dạng dầm khi ta bỏ liên kết tương ứng và tạo một chuyển vị đơn vị theo chiều dương của đại lượng đó.', [S.create([ref, beam]), S.create(sups, { delay: 0.3 }), S.write(labs, { delay: 0.6 })]);
    S.step('Phản lực tại $B$: bỏ gối $B$, nâng điểm $B$ lên một đơn vị. Dầm vẫn bị gối $A$, $C$, $D$ giữ, nên cong thành đường trơn, không gãy như dầm tĩnh định.', [S.write(t1), S.create(push, { delay: 0.3 }), S.transform(beam, shape(RB), { dur: 2, delay: 0.6 }), S.write(one, { delay: 2 })], { wait: 0.4 });
    S.step('Đường cong đi xuống dưới trục ở nhịp $CD$: tải ở đó làm giảm $R_B$. Muốn $R_B$ lớn nhất, chất hoạt tải lên nhịp $AB$ và $BC$, để trống nhịp $CD$.', [S.create(bR), S.write(tl, { delay: 0.4 })], { wait: 0.6 });
    S.step('Mômen giữa nhịp $BC$: đặt khớp tại mặt cắt và cho hai bên xoay tương đối một đơn vị. Nhịp $BC$ vồng lên, hai nhịp bên võng xuống.', [S.fadeOut([push, one, t1, tl].concat(bR)), S.transform(beam, flat, { dur: 0.8 }), S.write(t2, { delay: 0.6 }), S.transform(beam, shape(M9), { dur: 2, delay: 1 }), S.create(hinge9, { delay: 2.4 })], { wait: 0.4 });
    S.step('Vậy mômen dương lớn nhất giữa nhịp $BC$ có được khi chỉ chất tải nhịp $BC$; với dầm nhiều nhịp hơn: chất cách một nhịp một.', [S.create(bM), S.write(tl, { delay: 0.4 })], { wait: 0.6 });
    S.step('Mômen tại gối $B$: đặt khớp tại $B$ và xoay hai nhịp kề nhau. Tung độ âm ở hai nhịp kề $B$, dương ở nhịp $CD$.', [S.fadeOut([hinge9, t2, tl].concat(bM)), S.transform(beam, flat, { dur: 0.8 }), S.write(t3, { delay: 0.6 }), S.transform(beam, shape(MB), { dur: 2, delay: 1 }), S.create(hingeB, { delay: 2.4 })], { wait: 0.4 });
    S.step('Mômen âm lớn nhất tại gối $B$: chất tải hai nhịp kề gối, rồi cách một nhịp một ra xa. Cùng lý luận áp cho khung nhà cho ra cách bố trí hoạt tải kiểu bàn cờ.', [S.create(bB), S.write(tl2, { delay: 0.4 })], { wait: 1 });
  }
});
