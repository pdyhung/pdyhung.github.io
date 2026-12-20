/* Hoạt hình chương 7: khung hai nhịp chịu lực ngang → hình biến dạng → điểm uốn → khớp giả định → phân lực cắt → mômen. */
GeoAnim.register('ch07_phuong_phap_cong', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var X = [-5, 0, 5], y0 = -2.8, h = 4.2, yt = y0 + h, k = S.value(0), D = 0.9;
    function colPts(xc) { return function () { var p = []; for (var i = 0; i <= 30; i++) { var s = i / 30; p.push([xc + k.s.v * D * (3 * s * s - 2 * s * s * s), y0 + s * h]); } return p; }; }
    function girPts(a, b) { return function () { var p = []; for (var i = 0; i <= 30; i++) { var t = i / 30; p.push([a + (b - a) * t + k.s.v * D, yt - k.s.v * 0.9 * t * (1 - t) * (1 - 2 * t) * 2.2]); } return p; }; }
    var cols = X.map(function (x) { return S.path(colPts(x), { color: K.white, width: 5 }); });
    var girs = [S.path(girPts(X[0], X[1]), { color: K.white, width: 5 }), S.path(girPts(X[1], X[2]), { color: K.white, width: 5 })];
    var ground = S.segment([-6.6, y0], [6.6, y0], { color: K.grey, width: 2 });
    var hatch = X.map(function (x) { return S.path([[x - 0.6, y0], [x + 0.6, y0], [x + 0.6, y0 - 0.25], [x - 0.6, y0 - 0.25]], { color: K.grey, width: 2, fill: K.grey, closed: true, fillOpacity: 0.4 }); });
    var P = S.arrow(function () { return [-7.6 + k.s.v * D, yt]; }, function () { return [-5.15 + k.s.v * D, yt]; }, { color: K.red, width: 3.5 });
    var lP = S.tex([-6.6, yt + 0.55], 'P', { color: K.red });
    // điểm uốn
    var dots = X.map(function (x) { return S.dot(function () { return [x + k.s.v * D * 0.5, y0 + h / 2]; }, { color: K.yellow, r: 7 }); })
      .concat([S.dot(function () { return [-2.5 + k.s.v * D, yt]; }, { color: K.yellow, r: 7 }), S.dot(function () { return [2.5 + k.s.v * D, yt]; }, { color: K.yellow, r: 7 })]);
    var tInf = S.text([0, 3.9], 'điểm uốn: M = 0 ở giữa cột và giữa dầm', { color: K.yellow, size: 0.8 });
    // lực cắt tại khớp giữa cột
    var vy = y0 + h / 2, V = [['V/4', 1.2], ['V/2', 2.2], ['V/4', 1.2]];
    var va = X.map(function (x, i) { return S.arrow([x + 0.25 + V[i][1], vy], [x + 0.25, vy], { color: K.green, width: 3 }); });
    var vl = X.map(function (x, i) { return S.tex([x + 0.9 + V[i][1] / 2, vy + 0.5], V[i][0], { color: K.green, size: 0.8 }); });
    var fV = S.tex([0, -3.9], 'V = P:\\ \\ \\text{cột biên } \\tfrac{V}{2n},\\ \\text{cột giữa } \\tfrac{V}{n}\\ \\ (n = 2 \\text{ nhịp})', { color: K.white, size: 0.85 });
    // mômen cột
    var mc = X.map(function (x, i) { var a = V[i][1] * 0.45; return S.polygon([[x, y0], [x - a, y0], [x + a, yt], [x, yt]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 }); });
    var fM = S.tex([0, -3.9], 'M_{\\text{cột}} = V_c\\,\\dfrac{h}{2},\\qquad M_{\\text{dầm}}:\\ \\text{cân bằng nút}', { color: K.white, size: 0.85 });
    var mg = [S.polygon([[X[0], yt], [X[0], yt - 0.55], [X[1], yt + 0.55], [X[1], yt]], { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 2 }),
      S.polygon([[X[1], yt], [X[1], yt - 0.55], [X[2], yt + 0.55], [X[2], yt]], { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 2 })];
    S.step('Khung hai nhịp, chân ngàm, chịu lực ngang $P$ ở cao trình dầm. Khung này siêu tĩnh bậc sáu.', [S.create([ground].concat(hatch)), S.create(cols.concat(girs), { delay: 0.3 }), S.create(P, { delay: 0.8 }), S.write(lP, { delay: 1 })]);
    S.step('Dưới lực ngang, khung lệch sang phải. Cột uốn hai chiều: nửa dưới cong một phía, nửa trên cong phía ngược lại. Dầm cũng cong hình chữ S.', [S.set(k, { v: 1 }, { dur: 2.2 })], { wait: 0.4 });
    S.step('Nơi độ cong đổi chiều là điểm uốn, ở đó mômen bằng không: gần giữa mỗi cột và gần giữa mỗi nhịp dầm. Phương pháp cổng giả thiết đúng các vị trí này.', [S.create(dots), S.write(tInf, { delay: 0.5 })]);
    S.step('Đặt khớp tại các điểm uốn. Giả thiết thêm: cột giữa phục vụ hai nhịp nên chịu lực cắt gấp đôi cột biên. Tổng lực cắt các cột bằng lực cắt tầng $V$.', [S.set(k, { v: 0.35 }, { dur: 1 }), S.fadeOut(tInf), S.create(va, { delay: 0.4 }), S.write(vl, { delay: 0.8 }), S.write(fV, { delay: 1 })], { wait: 0.6 });
    S.step('Mỗi nửa cột là một công xôn nhỏ: mômen đầu cột bằng lực cắt nhân nửa chiều cao, đổi dấu qua khớp giữa cột.', [S.fadeOut(fV), S.create(mc, { delay: 0.3 }), S.write(fM, { delay: 0.8 })]);
    S.step('Mômen đầu dầm lấy từ cân bằng mômen tại nút, rồi lực cắt dầm, lực dọc cột. Hệ đã trở thành tĩnh định: chỉ cần ba phương trình cân bằng.', [S.create(mg), S.indicate(dots)], { wait: 1 });
  }
});
