/* Độ cứng thanh chống trên mỗi mét tường: EA, bước Ls, nửa bề rộng hố */
GeoAnim.register('ch12_tai_luoi', {
  bbox: [-9, 6, 9, -6.8],
  build: function (S, K) {
    var D = window.DA1W, T = D.thep.H400, EA = D.Es * T.A, k = PK.strutK(D.Es, T.A, D.Ls, D.B / 2), Ls = D.Ls, u = 0.6, n = 3, i;
    var wl = S.segment([-7, 5.2], [-7, -3.2], { color: K.white, width: 8 }), wr = S.segment([7, 5.2], [7, -3.2], { color: K.white, width: 8 }), tw = S.text([0, 5.4], 'mặt bằng: hai tường vây, B = ' + D.B + ' m', { color: K.white, size: 1.05 });
    var st = []; for (i = 0; i < n; i++) st.push(S.segment([-6.8, 3.6 - i * Ls * u], [6.8, 3.6 - i * Ls * u], { color: K.red, width: 6 }));
    var dim = S.arrow([-8, 3.6], [-8, 3.6 - Ls * u], { color: K.yellow, width: 2 }), dim2 = S.arrow([-8, 3.6 - Ls * u], [-8, 3.6], { color: K.yellow, width: 2 }), tdl = S.tex([-8.5, 3.6 - Ls * u / 2], 'L_s', { color: K.yellow, size: 0.95 });
    var strip = S.polygon([[-6.8, 3.6 - 1 * u * 0.5], [6.8, 3.6 - u * 0.5], [6.8, 3.6 - u * 1.5], [-6.8, 3.6 - u * 1.5]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 }), tsr = S.text([0, 3.6 - u * 1.5 - 0.5], 'dải 1 m của mô hình PLAXIS', { color: K.blue, size: 1.0 });
    var f1 = S.tex([0, -4.1], 'EA = E\\,A = ' + S.fmt(EA, 0) + '\\ \\text{kN}', { color: K.red, size: 0.95 }), f2 = S.tex([0, -5.1], 'k = \\dfrac{EA}{L_s\\,(B/2)} = ' + S.fmt(k, 0) + '\\ \\text{kN/m/m}', { color: K.yellow, size: 0.95 });
    var hf = S.segment([0, 3.1], [0, -3.2], { color: K.purple, dash: 8, width: 2 }), th = S.text([0.25, -1.0], 'tâm hố: giữa thanh đứng yên', { color: K.purple, size: 1.0, anchor: 'left' });
    var f3 = S.tex([0, -6.1], 'k_{H350} = ' + S.fmt(PK.strutK(D.Es, D.thep.H350.A, Ls, D.B / 2), 0) + ' \\lt k_{H400}', { color: K.green, size: 0.9 });
    S.step('Thanh chống thật dài ' + D.B + ' m nối hai tường, nhưng cứ cách ' + D.Ls + ' m mới có một thanh.', [S.create([wl, wr]), S.fadeIn(tw, { delay: 0.4 }), S.lag(st.map(function (a) { return S.create(a); }), 0.3, 0.6), S.fadeIn([dim, dim2, tdl], { delay: 1.8 })]);
    S.step('Mô hình PLAXIS chỉ có một lát cắt dày 1 m. Lát cắt ấy chỉ nhận <b>một phần ' + D.Ls + '</b> của một thanh.', [S.fadeIn(strip), S.fadeIn(tsr, { delay: 0.4 })]);
    S.step('Độ cứng của một thanh H400: $EA = E\\,A$ với $A = ' + S.fmt(T.A * 1e4, 1) + '$ cm².', [S.write(f1)]);
    S.step('Chia cho bước $L_s$ để quy về mỗi mét tường.', [S.indicate(dim), S.indicate(dim2, { delay: 0.2 })]);
    S.step('Chỉ vẽ nửa hố nên đầu thanh ở tâm hố đứng yên; chiều dài tính độ cứng là $B/2$.', [S.create(hf), S.fadeIn(th, { delay: 0.5 })]);
    S.step('Kết quả: $k$ là độ cứng lò xo trên mỗi mét tường, đơn vị kN/m/m.', [S.write(f2), S.indicate(f2, { delay: 0.8 })]);
    S.step('Thanh H350 ở tầng 1 mềm hơn H400 vì tiết diện nhỏ hơn. Nhập nhầm đơn vị ở bước này làm sai độ cứng cả hệ chống.', [S.write(f3)], { wait: 1 });
  }
});
