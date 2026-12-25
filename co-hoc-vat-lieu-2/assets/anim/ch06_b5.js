/* Hoạt hình ch06 bài 5: bản đồ cả sách: tải → nội lực → ứng suất → biến dạng, cho ba kiểu chịu lực. */
GeoAnim.register('ch06_b5', {
  bbox: [-8, 4.8, 8, -4.8],
  build: function (S, K) {
    var cx = [-5.5, -1.8, 1.9, 5.6], ry = [2, -0.3, -2.6];
    var o = function (i, j, tex, col) {
      var x = cx[j], y = ry[i];
      return [S.polygon([[x - 1.6, y - 0.8], [x + 1.6, y - 0.8], [x + 1.6, y + 0.8], [x - 1.6, y + 0.8]], { color: col, fill: col, fillOpacity: 0.12, width: 3 }), S.tex([x, y], tex, { color: col, size: 1.05 })];
    };
    var dau = ['\\text{tải}', '\\text{nội lực}', '\\text{ứng suất}', '\\text{biến dạng}'].map(function (t, j) { return S.tex([cx[j], 3.6], t, { color: K.grey, size: 1.15 }); });
    var keo = [o(0, 0, 'P', K.blue), o(0, 1, 'N', K.blue), o(0, 2, '\\sigma = N/A', K.blue), o(0, 3, '\\delta = \\dfrac{NL}{EA}', K.blue)];
    var binh = [o(1, 0, 'p', K.green), o(1, 1, '\\text{cân bằng}', K.green), o(1, 2, '\\sigma_v = \\dfrac{pD}{2t}', K.green), o(1, 3, '\\Delta D', K.green)];
    var xoan = [o(2, 0, 'M', K.purple), o(2, 1, 'T', K.purple), o(2, 2, '\\tau = \\dfrac{T\\rho}{J}', K.orange), o(2, 3, '\\varphi = \\dfrac{TL}{GJ}', K.teal)];
    var mui = function (i) { return [0, 1, 2].map(function (j) { return S.arrow([cx[j] + 1.65, ry[i]], [cx[j + 1] - 1.65, ry[i]], { color: K.white, width: 2 }); }); };
    var nguoc = S.path([[cx[3], ry[2] - 0.85], [cx[3], -4.1], [cx[1], -4.1], [cx[1], ry[2] - 0.85]], { color: K.yellow, width: 4, dash: 10 });
    var tn = S.tex([(cx[1] + cx[3]) / 2, -4.5], '\\text{siêu tĩnh: biến dạng phải tương thích}', { color: K.yellow });
    var hang = function (a, i) { var all = []; a.forEach(function (q) { all = all.concat(q); }); return S.lag([S.create(all), S.create(mui(i))], 0.6); };
    S.step('Cả sách đi theo một con đường: từ <b>tải</b> tìm <b>nội lực</b>, rồi <b>ứng suất</b> và <b>biến dạng</b>.', [S.create(dau)]);
    S.step('Kéo nén (sách Cơ học vật liệu 1): $N$, $\\sigma = N/A$, $\\delta = NL/(EA)$.', [hang(keo, 0)], { wait: 0.8 });
    S.step('Bình thành mỏng (Chương 1 và 2): cắt bình, cân bằng với áp suất, ra $\\sigma_v$ và $\\sigma_d$.', [hang(binh, 1)], { wait: 0.8 });
    S.step('Xoắn (Chương 3 đến 6): $T$, $\\tau = T\\rho/J$, $\\varphi = TL/(GJ)$. Cùng khuôn với kéo nén.', [hang(xoan, 2)], { wait: 0.8 });
    S.step('Khi cân bằng không đủ, đi <b>ngược</b> từ biến dạng về nội lực: điều kiện tương thích.', [S.create(nguoc), S.write(tn, { delay: 0.6 })]);
    S.step('Bước cuối của mọi bài toán: so ứng suất, biến dạng với giới hạn cho phép.', [S.indicate(xoan[2][1]), S.indicate(binh[2][1], { delay: 0.3 }), S.indicate(keo[2][1], { delay: 0.6 })], { wait: 1.5 });
  }
});
