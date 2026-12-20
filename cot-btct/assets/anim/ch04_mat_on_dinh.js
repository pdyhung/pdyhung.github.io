/* Hoạt hình ch04 bài 1: hình dạng mất ổn định của cột với các liên kết hai đầu khác nhau, chiều dài tính toán l0 = ψ·l
   là khoảng cách giữa hai điểm uốn liên tiếp (độ dài một nửa sóng hình sin). */
GeoAnim.register('ch04_mat_on_dinh', {
  bbox: [-8.6, 5.6, 8.6, -4.7],
  build: function (S, K) {
    var y0 = -3.3, H = 4.0, A = 0.7, n = 50, B1 = 4.4934;
    var X = [-6.3, -2.1, 2.1, 6.3];
    var shapes = [
      function (z) { return Math.sin(Math.PI * z); },                                   // khớp – khớp
      function (z) { return 1 - Math.cos(Math.PI * z / 2); },                           // ngàm – tự do
      function (z) { return (1 - Math.cos(2 * Math.PI * z)) / 2; },                     // ngàm – ngàm
      function (z) { var u = 1 - z; return (Math.sin(B1 * u) - B1 * u * Math.cos(B1)) / 1.37; } // ngàm chân – khớp đầu
    ];
    var names = ['\\psi = 1', '\\psi = 2', '\\psi = 0{,}5', '\\psi = 0{,}7'];
    var ranges = [[0, 1], [0, 2], [0.25, 0.75], [1 - Math.PI / B1, 1]];
    var cols = [], straight = [], bent = [], sup = [], loads = [], labs = [], brk = [], blab = [], dots = [];
    function pts(i, f) { var p = []; for (var k = 0; k <= n; k++) { var z = k / n; p.push([X[i] + A * f(z), y0 + H * z]); } return p; }
    function hatch(x, y, s) { var p = [[x - 0.55, y], [x + 0.55, y]]; var out = [S.segment(p[0], p[1], { color: K.white, width: 3 })]; for (var j = 0; j < 6; j++) { var xx = x - 0.5 + j * 0.2; out.push(S.segment([xx, y], [xx - 0.18, y + s * 0.25], { color: K.grey, width: 1.5 })); } return out; }
    function pin(x, y, s) { return [S.polygon([[x, y], [x - 0.3, y + s * 0.45], [x + 0.3, y + s * 0.45]], { color: K.white, width: 2 }), S.segment([x - 0.45, y + s * 0.5], [x + 0.45, y + s * 0.5], { color: K.white, width: 2 })]; }
    for (var i = 0; i < 4; i++) {
      straight[i] = pts(i, function () { return 0; });
      bent[i] = pts(i, shapes[i]);
      cols[i] = S.polyline(straight[i], { color: K.blue, width: 6 });
      var tx = X[i] + A * shapes[i](1);
      var bot = i === 0 ? pin(X[i], y0, -1) : hatch(X[i], y0, -1);
      var top = i === 0 ? pin(X[i], y0 + H, 1) : i === 2 ? hatch(X[i], y0 + H, 1) : i === 3 ? pin(X[i], y0 + H, 1) : [];
      sup[i] = bot.concat(top);
      loads[i] = S.arrow([X[i], y0 + H + 1.4], [X[i], y0 + H + (i === 1 ? 0.1 : 0.6)], { color: K.red, width: 3 });
      labs[i] = S.tex([X[i], y0 - 0.85], names[i], { color: K.yellow, size: 0.85 });
      var r = ranges[i], xb = X[i] + 1.55;
      brk[i] = [S.arrow([xb, y0 + H * (r[0] + r[1]) / 2], [xb, y0 + H * r[1]], { color: K.purple, width: 2 }), S.arrow([xb, y0 + H * (r[0] + r[1]) / 2], [xb, y0 + H * r[0]], { color: K.purple, width: 2 })];
      blab[i] = S.tex([xb + 0.45, y0 + H * (r[0] + r[1]) / 2], 'l_0', { color: K.purple, size: 0.8 });
      dots[i] = [r[0], r[1]].filter(function (z) { return z > 0.01 && z < 0.99; }).map(function (z) { return S.point([X[i] + A * shapes[i](z), y0 + H * z], { color: K.purple, r: 6 }); });
    }
    // phần kéo dài tưởng tượng của cột công xôn
    var ext = []; for (var k = 0; k <= n; k++) { var z = 1 + k / n; ext.push([X[1] + A * (2 - (1 - Math.cos(Math.PI * (2 - z) / 2))), y0 + H * z]); }
    var extL = S.polyline(ext, { color: K.blue, width: 2, dash: 6 });
    var lL = S.tex([X[0] - 1.1, y0 + H / 2], 'l', { color: K.white, size: 0.9 });
    var dimL = S.segment([X[0] - 0.75, y0], [X[0] - 0.75, y0 + H], { color: K.grey, width: 1.5, dash: 4 });
    var euler = S.tex([4.3, 3.4], 'N_{cr} = \\dfrac{\\pi^2 EI}{l_0^2}, \\qquad l_0 = \\psi\\, l', { color: K.white, size: 0.95 });
    S.step('Bốn cột cùng chiều dài $l$, cùng tiết diện, chỉ khác liên kết ở hai đầu: hai đầu khớp, công xôn, hai đầu ngàm, chân ngàm đầu khớp. Đặt lực nén dọc trục lên đỉnh mỗi cột.',
      [S.create(cols), S.lag(sup.map(function (s) { return S.create(s, { dur: 0.6 }); }), 0.15), S.create(dimL, { delay: 0.6 }), S.write(lL, { delay: 0.8 }), S.lag(loads.map(function (a) { return S.create(a, { dur: 0.6 }); }), 0.15, 1)]);
    S.step('Khi lực nén đạt giá trị tới hạn, cột hai đầu khớp cong thành một nửa sóng hình sin trên toàn chiều dài. Chiều dài của nửa sóng này chính là chiều dài tính toán: $l_0 = l$.',
      [S.transform(cols[0], bent[0], { dur: 1.8 }), S.create(brk[0], { delay: 1.6 }), S.write([blab[0], labs[0]], { delay: 1.9 })]);
    S.step('Cột công xôn: chân ngàm, đầu tự do. Hình dạng cong chỉ là một nửa của cột hai đầu khớp dài gấp đôi. Vì vậy $l_0 = 2l$, cột "mảnh" gấp đôi.',
      [S.transform(cols[1], bent[1], { dur: 1.8 }), S.shift(loads[1], [A, 0], { dur: 1.8 }), S.create(extL, { delay: 1.6 }), S.create(brk[1], { delay: 2 }), S.write([blab[1], labs[1]], { delay: 2.3 })]);
    S.step('Cột hai đầu ngàm cong theo một sóng đầy đủ. Hai điểm uốn nằm ở một phần tư và ba phần tư chiều cao; đoạn giữa hai điểm uốn làm việc như cột khớp dài $0{,}5l$.',
      [S.transform(cols[2], bent[2], { dur: 1.8 }), S.lag(dots[2].map(function (d) { return S.fadeIn(d); }), 0.2, 1.6), S.create(brk[2], { delay: 2 }), S.write([blab[2], labs[2]], { delay: 2.3 })]);
    S.step('Chân ngàm, đầu khớp: điểm uốn cách đầu khớp khoảng $0{,}7l$, nên $l_0 = 0{,}7l$. Quy luật chung: $l_0$ là khoảng cách giữa hai điểm có mômen bằng không trên đường cong mất ổn định.',
      [S.transform(cols[3], bent[3], { dur: 1.8 }), S.lag(dots[3].map(function (d) { return S.fadeIn(d); }), 0.2, 1.6), S.create(brk[3], { delay: 2 }), S.write([blab[3], labs[3]], { delay: 2.3 })]);
    S.step('Lực tới hạn tỉ lệ nghịch với bình phương $l_0$. Cột hai đầu ngàm chịu được gấp bốn lần cột hai đầu khớp, còn cột công xôn chỉ được một phần tư. Liên kết hai đầu quyết định cột ngắn hay mảnh.',
      [S.write(euler), S.indicate(labs, { delay: 1 })], { wait: 1 });
  }
});
