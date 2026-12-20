/* Chuyển vị thật, nội suy bằng phần tử 2 nút (bậc nhất) rồi 3 nút (bậc hai); biến dạng là độ dốc */
GeoAnim.register('ch03_ham_dang', {
  bbox: [-1.3, 4.1, 7.5, -2.5],
  build: function (S, K) {
    var A = 3, L = 6, ed = 0.55, e0 = -1.2, emax = A * Math.PI / L, fmt = S.fmt;
    function f(x) { return A * Math.sin(Math.PI * x / L); } function d(x) { return A * Math.PI / L * Math.cos(Math.PI * x / L); }
    function ye(e) { return e0 + ed * e / emax; }
    function lin(xa, xb, x) { var s = (x - xa) / (xb - xa); return (1 - s) * f(xa) + s * f(xb); }
    function quad(xa, xb, x) { var s = (x - xa) / (xb - xa), um = f((xa + xb) / 2); return (1 - s) * (1 - 2 * s) * f(xa) + 4 * s * (1 - s) * um + s * (2 * s - 1) * f(xb); }
    function dq(xa, xb, x) { var s = (x - xa) / (xb - xa), um = f((xa + xb) / 2); return ((4 * s - 3) * f(xa) + (4 - 8 * s) * um + (4 * s - 1) * f(xb)) / (xb - xa); }
    var xs = [0, 2, 4, 6], i, j, pl = [], pq = [], el1 = [], el2 = [];
    for (i = 0; i < 3; i++) { var a = [], b = [], c = [], c2 = []; for (j = 0; j <= 20; j++) { var x = 2 * i + 2 * j / 20; b.push([x, quad(2 * i, 2 * i + 2, x)]); c2.push([x, ye(dq(2 * i, 2 * i + 2, x))]); } pq.push(b); el2.push(c2); }
    var ax = S.segment([0, 0], [6.4, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, -0.2], [0, 3.8], { color: K.grey, width: 2 }), ax2 = S.segment([0, e0], [6.4, e0], { color: K.grey, width: 2 }), ay2 = S.arrow([0, e0 - 0.75], [0, e0 + 0.95], { color: K.grey, width: 2 });
    var tu = S.tex([-0.75, 3.5], 'u', { color: K.blue, size: 1.2 }), te = S.tex([-0.75, e0 + 0.7], '\\varepsilon', { color: K.blue, size: 1.2 }), tx = S.tex([6.9, 0.05], 'x', { color: K.grey });
    var exact = S.graph(f, 0, 6, { color: K.blue, width: 4 }), exE = S.polyline(function () { var a = []; for (var k = 0; k <= 60; k++) { var x = 6 * k / 60; a.push([x, ye(d(x))]); } return a; }, { color: K.blue, width: 4 });
    var nodes = xs.map(function (x, k) { return S.point([x, f(x)], { color: K.red, r: 6, label: 'u_' + (k + 1), labelDir: [0, 0.55] }); });
    var linE = []; for (i = 0; i < 3; i++) linE.push(S.segment([xs[i], f(xs[i])], [xs[i + 1], f(xs[i + 1])], { color: K.orange, width: 4 }));
    var stepE = S.polyline([[0, ye((f(2) - f(0)) / 2)], [2, ye((f(2) - f(0)) / 2)], [2, ye((f(4) - f(2)) / 2)], [4, ye((f(4) - f(2)) / 2)], [4, ye((f(6) - f(4)) / 2)], [6, ye((f(6) - f(4)) / 2)]], { color: K.orange, width: 4 });
    var err = S.segment([3, f(3)], [3, lin(2, 4, 3)], { color: K.yellow, width: 5 });
    var mids = [1, 3, 5].map(function (x) { return S.point([x, f(x)], { color: K.red, r: 6 }); });
    var quadE = pq.map(function (p) { return S.polyline(p, { color: K.orange, width: 4 }); }), quadS = el2.map(function (p) { return S.polyline(p, { color: K.orange, width: 4 }); });
    var e1 = Math.abs(f(3) - lin(2, 4, 3)), e2max = 0; for (j = 0; j <= 60; j++) { var xx = 6 * j / 60, ee = Math.min(2, Math.floor(xx / 2)); e2max = Math.max(e2max, Math.abs(f(xx) - quad(2 * ee, 2 * ee + 2, xx))); }
    var shape1 = S.tex([3.1, -2.2], 'u(x)=N_1u_1+N_2u_2,\\quad N_1=1-\\xi,\\ N_2=\\xi', { color: K.yellow, size: 0.95 });
    var shape2 = S.tex([3.1, -2.2], 'u=N_1u_1+N_2u_2+N_3u_3,\\quad N_2=4\\xi(1-\\xi)', { color: K.yellow, size: 0.95 });
    S.step('Một đường thẳng đứng trong đất chuyển vị theo một đường cong <b>chưa biết</b> (đường xanh). Biến dạng là độ dốc của nó.', [S.create([ax, ay, ax2, ay2]), S.write([tu, te, tx], { delay: 0.3 }), S.create(exact, { delay: 0.5 }), S.create(exE, { delay: 1 })]);
    S.step('Ta không tìm cả đường cong, chỉ tìm chuyển vị tại vài <b>nút</b> (chấm đỏ).', [S.lag(nodes.map(function (n) { return S.create(n); }), 0.25)]);
    S.step('Giữa hai nút, phần tử <b>nối thẳng</b>: hàm dạng bậc nhất. Giữa phần tử lại cho kết quả sai khác.', [S.lag(linE.map(function (n) { return S.create(n); }), 0.3), S.create(err, { delay: 1.1 })]);
    S.step('Ở giữa phần tử thứ hai, sai số chuyển vị là $' + fmt(e1, 2) + '$ trên đỉnh $3$.', [S.indicate(err)]);
    S.step('Độ dốc mỗi đoạn thẳng là hằng số, nên biến dạng là <b>bậc thang</b>, nhảy tại các nút.', [S.create(stepE, { dur: 1.6 }), S.write(shape1, { delay: 0.8 })]);
    S.step('Thêm một nút giữa mỗi phần tử: hàm dạng <b>bậc hai</b>. Đường cam bám sát đường xanh.', [S.fadeOut([linE[0], linE[1], linE[2], stepE, err, shape1], { dur: 0.5 }), S.lag(mids.map(function (n) { return S.create(n); }), 0.2, 0.4), S.lag(quadE.map(function (p) { return S.create(p, { dur: 0.9 }); }), 0.3, 0.9)]);
    S.step('Sai số lớn nhất giảm còn $' + fmt(e2max, 3) + '$, và biến dạng không còn là bậc thang mà <b>đổi dần</b> trong phần tử.', [S.lag(quadS.map(function (p) { return S.create(p, { dur: 0.9 }); }), 0.3), S.write(shape2, { delay: 0.5 })]);
    S.step('Cùng số phần tử, hàm dạng bậc cao cho kết quả tốt hơn. PLAXIS dùng tam giác 6 và 15 nút cũng vì lý do này.', [S.indicate(quadS, { color: K.yellow })], { wait: 1 });
  }
});
