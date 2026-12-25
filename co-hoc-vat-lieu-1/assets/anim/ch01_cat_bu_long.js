/* Hoạt hình ch01 bài 4: bu lông một mặt cắt, hai mặt cắt, rồi ứng suất dập. */
GeoAnim.register('ch01_cat_bu_long', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Y = 2.1, s = S.value(0), g = S.value(0), hop = function (a, b, c, d) { return [[a, d], [b, d], [b, c], [a, c]]; };
    /* cảnh A: hai bản */
    var tam = function (x0, x1, y0, y1, d, op) { return S.polygon(function () { var q = d * s.s.v; return hop(x0 + q, x1 + q, Y + y0, Y + y1); }, { color: K.white, fill: K.grey, fillOpacity: op, width: 2.5 }); };
    var bl = function (y0, y1, d, mu) { return S.polygon(function () { var q = d * s.s.v; return mu === 1 ? [[q - 0.45, Y + y0], [q + 0.45, Y + y0], [q + 0.45, Y + y1], [q + 0.85, Y + y1], [q + 0.85, Y + y1 + 0.45], [q - 0.85, Y + y1 + 0.45], [q - 0.85, Y + y1], [q - 0.45, Y + y1]] : [[q - 0.45, Y + y1], [q + 0.45, Y + y1], [q + 0.45, Y + y0], [q + 0.85, Y + y0], [q + 0.85, Y + y0 - 0.45], [q - 0.85, Y + y0 - 0.45], [q - 0.85, Y + y0], [q - 0.45, Y + y0]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2.5 }); };
    var a1 = tam(-5.6, 1.6, 0, 1, -1, 0.4), a2 = tam(-1.6, 5.6, -1, 0, 1, 0.22), b1 = bl(0, 1, -1, 1), b2 = bl(-1, 0, 1, 0);
    var P1 = S.arrow(function () { return [-5.6 - s.s.v, Y + 0.5]; }, function () { return [-7 - s.s.v, Y + 0.5]; }, { color: K.blue, width: 6 }), P2 = S.arrow(function () { return [5.6 + s.s.v, Y - 0.5]; }, function () { return [7 + s.s.v, Y - 0.5]; }, { color: K.blue, width: 6 });
    var tP1 = S.tex([-6.4, Y + 1.15], 'P', { color: K.blue }), tP2 = S.tex([6.4, Y - 1.2], 'P', { color: K.blue });
    var mc = S.segment([-1.3, Y], [1.3, Y], { color: K.red, width: 6 });
    /* phần trên của bu lông tách riêng */
    var ry = -2.4, tr = S.polygon([[-5.45, ry], [-4.55, ry], [-4.55, ry + 1], [-4.15, ry + 1], [-4.15, ry + 1.45], [-5.85, ry + 1.45], [-5.85, ry + 1], [-5.45, ry + 1]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2.5 });
    var luc = S.arrow([-4.0 + 0.6, ry + 0.5], [-4.5, ry + 0.5], { color: K.blue, width: 5 }), tl = S.tex([-2.9, ry + 0.5], 'P', { color: K.blue });
    var mV = S.arrow([-5.6, ry - 0.25], [-4.3, ry - 0.25], { color: K.orange, width: 6 }), tV = S.tex([-5, ry - 0.85], 'V = P', { color: K.orange });
    var tron = S.circle([0, ry + 0.3], 0.95, { color: K.orange, fill: K.orange, fillOpacity: 0.35 }), tA = S.tex([0, ry + 0.3], 'A', { color: K.white }), td = S.tex([0, ry - 1.2], 'A = \\tfrac{\\pi d^2}{4}', { color: K.muted });
    var c1 = S.tex([4.3, ry + 0.3], '\\tau = \\frac{V}{A} = \\frac{P}{A}', { color: K.yellow, size: 1.15 });
    /* cảnh B: ba bản */
    var tb = function (x0, x1, y0, y1, d, op) { return S.polygon(function () { var q = d * g.s.v; return hop(x0 + q, x1 + q, Y + y0, Y + y1); }, { color: K.white, fill: K.grey, fillOpacity: op, width: 2.5 }); };
    var c = [tb(-1.6, 5.6, -0.6, 0.6, 1, 0.22), tb(-5.6, 1.6, 0.6, 1.4, -1, 0.4), tb(-5.6, 1.6, -1.4, -0.6, -1, 0.4)];
    var than = [S.polygon(function () { var q = g.s.v; return hop(q - 0.45, q + 0.45, Y - 0.6, Y + 0.6); }, { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2.5 })].concat([1, -1].map(function (d) { return S.polygon(function () { var q = -g.s.v, y = function (v) { return Y + d * v; }; return [[q - 0.45, y(0.6)], [q + 0.45, y(0.6)], [q + 0.45, y(1.4)], [q + 0.85, y(1.4)], [q + 0.85, y(1.8)], [q - 0.85, y(1.8)], [q - 0.85, y(1.4)], [q - 0.45, y(1.4)]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2.5 }); }));
    var LB = [S.arrow(function () { return [5.6 + g.s.v, Y]; }, function () { return [7 + g.s.v, Y]; }, { color: K.blue, width: 6 }), S.arrow(function () { return [-5.6 - g.s.v, Y + 1]; }, function () { return [-6.7 - g.s.v, Y + 1]; }, { color: K.blue, width: 5 }), S.arrow(function () { return [-5.6 - g.s.v, Y - 1]; }, function () { return [-6.7 - g.s.v, Y - 1]; }, { color: K.blue, width: 5 })];
    var TB = [S.tex([6.4, Y + 0.7], 'P', { color: K.blue }), S.tex([-6.5, Y + 1.75], 'P/2', { color: K.blue }), S.tex([-6.5, Y - 1.8], 'P/2', { color: K.blue })];
    var m2 = [0.6, -0.6].map(function (y) { return S.segment([-1.3, Y + y], [1.3, Y + y], { color: K.red, width: 6 }); });
    var c2 = S.tex([0, -1.9], '2V = P \\;\\Rightarrow\\; \\tau = \\frac{P}{2A}', { color: K.yellow, size: 1.15 });
    /* dập: bản giữa bị kéo sang phải tì vào mặt TRÁI của thân bu lông */
    var dap = [], i; for (i = 0; i < 4; i++) dap.push(S.arrow([-1.5, Y - 0.45 + 0.3 * i], [-0.48, Y - 0.45 + 0.3 * i], { color: K.purple, width: 4 }));
    var c3 = S.tex([0, -3.6], '\\sigma_d = \\frac{P}{d\\,t}\\quad\\text{(diện tích chiếu } d \\times t)', { color: K.purple, size: 1.05 });
    S.step('Hai bản thép chồng nhau, giữ bằng một bu lông, bị kéo về hai phía.', [S.create([a1, a2]), S.create([b1, b2], { delay: 0.8 }), S.create([P1, P2], { delay: 1.4 }), S.write([tP1, tP2], { delay: 1.8 })]);
    S.step('Hai bản muốn trượt lên nhau. Bu lông bị cắt đúng tại <b>mặt tiếp xúc</b>.', [S.create(mc), S.indicate(mc, { delay: 1.2 })]);
    S.step('Tách phần bu lông phía trên. Bản trên đẩy nó sang trái lực $P$, nên mặt cắt phải giữ lại bằng $V = P$.', [S.create(tr), S.create(luc, { delay: 0.8 }), S.write(tl, { delay: 1.1 }), S.create(mV, { delay: 1.6 }), S.write(tV, { delay: 2 })]);
    S.step('Chia $V$ cho diện tích thân bu lông: đó là <b>ứng suất tiếp</b> trung bình.', [S.create(tron), S.write([tA, td], { delay: 0.6 }), S.write(c1, { delay: 1.3 })]);
    S.step('Khi quá tải, thân bu lông đứt phẳng như bị kéo cắt.', [S.fadeOut([mc, tP1, tP2]), S.set(s, { v: 0.8 }, { dur: 1.6, delay: 0.5 })]);
    S.step('Bây giờ kẹp bản kéo giữa <b>hai</b> bản ốp. Bu lông bị cắt ở hai mặt.', [S.fadeOut([a1, a2, b1, b2, P1, P2, tr, luc, tl, mV, tV, tron, tA, td, c1]), S.create(c, { delay: 0.8 }), S.create(than, { delay: 1.3 }), S.create(LB, { delay: 1.8 }), S.write(TB, { delay: 2.1 }), S.create(m2, { delay: 2.6 })]);
    S.step('Đoạn giữa chịu $P$ và được hai mặt cắt cùng giữ. Mỗi mặt chỉ chịu $V = P/2$.', [S.write(c2), S.fadeOut(TB, { delay: 0.8 }), S.fadeOut(m2, { delay: 0.8 }), S.set(g, { v: 0.55 }, { dur: 1.2, delay: 1.2 }), S.set(g, { v: 0 }, { dur: 1, delay: 3.2 })]);
    S.step('Còn một kiểu hỏng khác: thành lỗ ép mạnh vào thân bu lông. Đó là <b>ứng suất dập</b>.', [S.create(dap), S.write(c3, { delay: 1 }), S.indicate(c2, { delay: 2.4 })], { wait: 1.5 });
  }
});
