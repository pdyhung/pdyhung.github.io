/* Chương 2 bài 2: từ khối ba chiều tới phân tố phẳng và các trạng thái đặc biệt. */
GeoAnim.register('ch02_ung_suat_phang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = S.value(1), c = [-3.6, 0], a = 1.4;
    var dx = function () { return 0.95 * k.s.v; }, dy = function () { return 0.75 * k.s.v; };
    var goc = function (u, v, back) { return function () { return [c[0] + u * a + (back ? dx() : 0), c[1] + v * a + (back ? dy() : 0)]; }; };
    var mat = S.polygon([[c[0] - a, -a], [c[0] + a, -a], [c[0] + a, a], [c[0] - a, a]], { color: K.white, fill: K.grey, fillOpacity: 0.2 });
    var sau = [];
    [[[-1, 1], [1, 1]], [[1, 1], [1, -1]]].forEach(function (e) { sau.push(S.segment(goc(e[0][0], e[0][1], 1), goc(e[1][0], e[1][1], 1), { color: K.grey })); });
    [[-1, 1], [1, 1], [1, -1]].forEach(function (p) { sau.push(S.segment(goc(p[0], p[1]), goc(p[0], p[1], 1), { color: K.grey })); });
    var zO = [c[0] - 0.2, -0.15], zT = [zO[0] - 1.5, -1.2];
    var sz = S.arrow(zO, zT, { color: K.purple, width: 5 }), tz = S.tex([zT[0] - 0.1, zT[1] - 0.45], '\\sigma_z,\\ \\tau_{zx},\\ \\tau_{zy}', { color: K.purple });
    S.step('Khối phân tố ba chiều có ứng suất trên cả ba cặp mặt.', [S.create([mat].concat(sau)), S.create(sz, { delay: 0.8 }), S.write(tz, { delay: 1.2 })]);
    var z0 = S.tex([3.5, 3], '\\sigma_z = \\tau_{zx} = \\tau_{zy} = 0', { color: K.purple, size: 1.2 });
    S.step('Trên một <b>mặt tự do</b> (không ai đẩy, không ai kéo), ba thành phần trên mặt $z$ bằng 0.', [S.write(z0), S.fadeOut([sz, tz], { delay: 1.2 })]);
    S.step('Khi đó chỉ còn ứng suất trong mặt phẳng $xy$. Ta vẽ phân tố thành một hình vuông.', [S.set(k, { v: 0 }, { dur: 1.8 }), S.fadeOut(sau, { delay: 1.8 })]);
    var lop = function (s) { var G = VL.shape.phanTo(c, a, 0, s, { L: 1.3 }); return CO.anim(S, G.sig, { color: K.blue, width: 4 }).concat(CO.anim(S, G.tau, { color: K.orange, width: 4 })); };
    var tong = lop({ x: 1, y: 1, xy: 1 });
    var nx = S.tex([c[0] + 3.55, 0], '\\sigma_x', { color: K.blue }), ny = S.tex([c[0], 3.3], '\\sigma_y', { color: K.blue }), nt = S.tex([c[0] + 2.1, 1.55], '\\tau_{xy}', { color: K.orange });
    var mt = S.tex([3.5, 1.3], '[\\sigma] = \\begin{bmatrix} \\sigma_x & \\tau_{xy} \\\\ \\tau_{xy} & \\sigma_y \\end{bmatrix}', { color: K.white, size: 1.2 });
    S.step('Còn lại <b>ba</b> số: $\\sigma_x$, $\\sigma_y$, $\\tau_{xy}$. Đó là <b>ứng suất phẳng</b>.', [S.create(tong), S.write([nx, ny, nt], { delay: 0.8 }), S.write(mt, { delay: 1.2 })]);
    var ten = function (s) { return S.tex([3.5, -1], s, { color: K.yellow, size: 1.2 }); };
    var truoc = tong.concat([nx, ny, nt]);
    [['\\text{Kéo đơn trục: chỉ } \\sigma_x', { x: 1, y: 0, xy: 0 }, 'Thanh kéo ở Chương 1 là <b>đơn trục</b>: chỉ có $\\sigma_x$.'],
      ['\\text{Hai trục: } \\sigma_x,\\ \\sigma_y', { x: 1, y: 1, xy: 0 }, 'Vỏ bình chịu áp bị kéo theo <b>hai trục</b>, không có ứng suất tiếp trên các mặt này.'],
      ['\\text{Trượt thuần túy: chỉ } \\tau_{xy}', { x: 0, y: 0, xy: 1 }, 'Mặt ngoài trục bị xoắn: <b>trượt thuần túy</b>.'],
      ['\\text{Thủy tĩnh phẳng: } \\sigma_x = \\sigma_y', { x: -1, y: -1, xy: 0 }, 'Ép đều mọi phía trong mặt phẳng, $\\sigma_x = \\sigma_y$: <b>thủy tĩnh phẳng</b>.']].forEach(function (q) {
      var moi = lop(q[1]), tn = ten(q[0]);
      S.step(q[2], [S.fadeOut(truoc), S.create(moi, { delay: 0.6 }), S.write(tn, { delay: 1 })]);
      truoc = moi.concat([tn]);
    });
    var tk = S.tex([3.5, -2.8], '\\text{3 số } \\sigma_x,\\ \\sigma_y,\\ \\tau_{xy}', { color: K.green, size: 1.3 });
    S.step('Mọi trường hợp trên đều chỉ là giá trị khác nhau của ba con số.', [S.write(tk), S.indicate(mt, { delay: 1 })], { wait: 1.5 });
  }
});
