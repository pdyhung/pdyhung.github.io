/* Hoạt hình ch03 bài 3: tháp ba tầng A(0;0) B(0;4) C(3;0), mỗi tầng 4 m; gió 8 kN theo y chia cho A3, C3; W = 12 kN tại C3. Cắt tầng 2. */
GeoAnim.register('ch03_cat_thap', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-5, -3.6], k = 0.5; var q = function (p) { return [O[0] + k * (0.94 * p[1] - 0.62 * p[0]), O[1] + k * (p[2] - 0.42 * p[0] - 0.12 * p[1])]; };
    var XY = { A: [0, 0], B: [0, 4], C: [3, 0] }, nt = function (c, i) { return XY[c].concat(4 * i); }, up = S.value(0), n = CO.n;
    var H = 8, W = 12, qBC = 3 * H / 2 / 12, qCA = -3 * H / 2 / 12, qAB = 3 * H / 2 / 12, NC = -W, NB = -(12 - 4) * H / 4, NA = -W - NB - NC - 4 * (qBC + qCA + qAB);
    var len = function (p) { return function () { return q([p[0], p[1], p[2] + up.s.v]); }; }, duoi = [], tren = [], i;
    var tt = function (p, m) { tren.push(S.segment(len(p[0]), len(p[1]), { color: K.white, width: m || 3.5 })); }, dd = function (p) { duoi.push(S.segment(q(p[0]), q(p[1]), { color: K.white, width: 3.5 })); };
    var tang = function (a) { var b = a + 1; return [['A', a, 'A', b], ['B', a, 'B', b], ['C', a, 'C', b], ['A', a, 'B', b], ['C', a, 'A', b], ['C', a, 'B', b]].map(function (m) { return [nt(m[0], m[1]), nt(m[2], m[3])]; }); };
    for (i = 0; i < 4; i++) [['A', 'B'], ['B', 'C'], ['C', 'A']].forEach(function (m) { var p = [nt(m[0], i), nt(m[1], i)]; if (i < 2) dd(p); else tt(p); });
    tang(0).forEach(function (p) { dd(p); }); tang(2).forEach(function (p) { tt(p); });
    var z = 6, giua = tang(1), cat = giua.map(function (p) { return CO.add(p[0], CO.mul((z - p[0][2]) / 4, CO.sub(p[1], p[0]))); });
    giua.forEach(function (p, j) { dd([p[0], cat[j]]); tt([cat[j], p[1]]); });
    var mp = S.value(12.6), tam = S.polygon(function () { return [[-1, -1], [4, -1], [4, 5], [-1, 5]].map(function (p) { return q([p[0], p[1], mp.s.v]); }); }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.22, width: 2 });
    var tn = ['A', 'B', 'C'].map(function (c, j) { var p = q(XY[c].concat(0)); return S.tex([p[0] + [0.05, 0.4, -0.35][j], p[1] + [-0.38, 0, -0.2][j]], c, { color: K.white, size: 0.85 }); });
    /* tải */
    var A3 = nt('A', 3), C3 = nt('C', 3), g = function (p, d) { return S.arrow(function () { return len(CO.sub(p, d))(); }, len(p), { color: K.blue, width: 5 }); };
    var tai = [g(A3, [0, 2, 0]), g(C3, [0, 2, 0]), g(C3, [0, 0, -2.2])], nl = [S.tex(function () { var a = len([0, -1, 12])(); return [a[0], a[1] + 0.4]; }, '4', { color: K.blue, size: 0.85 }), S.tex(function () { var a = len([3, -2, 12])(); return [a[0] - 0.35, a[1]]; }, '4', { color: K.blue, size: 0.85 }), S.tex(function () { var a = len([3, 0, 14.2])(); return [a[0] - 0.6, a[1]]; }, '12', { color: K.blue, size: 0.85 })];
    /* lực tại mặt cắt: thứ tự chân A, B, C, chéo AB, CA, CB */
    var mau = [K.orange, K.orange, K.orange, K.green, K.green, K.green];
    var luc = giua.map(function (p, j) { var u = CO.unit(CO.sub(p[0], p[1])); return S.arrow(len(cat[j]), len(CO.add(cat[j], CO.mul(2, u))), { color: mau[j], width: 5 }); });
    var truc = function (a, b) { return S.segment(len(a), len(b), { color: K.purple, width: 5, dash: 9 }); };
    var tA = truc([0, 0, 3.4], [0, 0, 13.4]), tB = truc([0, 4, 3.4], [0, 4, 13.4]), tC = truc([3, 0, 3.4], [3, 0, 13.4]), tDE = truc([0, -1.6, 8], [0, 5.6, 8]), tAC = truc([-2, 0, 4], [5.4, 0, 4]);
    var X = 3.4, dong = function (y, s, c) { return S.tex([X, y], s, { color: c || K.yellow, size: 0.9 }); };
    var t0 = S.text([X, 4.1], 'Phần trên: sáu ẩn, sáu phương trình', { color: K.white, size: 0.95 });
    var d1 = dong(3, '\\text{Trục đứng } A:\\ 3\\cdot 4 - 12q_{BC} = 0 \\Rightarrow q_{BC} = ' + n(qBC), K.green), d2 = dong(2.1, '\\text{Qua } B:\\ 3\\cdot 4 + 12q_{CA} = 0 \\Rightarrow q_{CA} = ' + n(qCA), K.green), d3 = dong(1.2, '\\text{Qua } C:\\ -3\\cdot 4 + 12q_{AB} = 0 \\Rightarrow q_{AB} = ' + n(qAB), K.green);
    var d4 = dong(0, '\\text{Trục } A_2B_2:\\ 3\\cdot 12 + 3N_C = 0 \\Rightarrow N_C = ' + n(NC), K.orange), d5 = dong(-0.9, '\\text{Trục } A_1C_1:\\ -8\\cdot 8 - 4N_B = 0 \\Rightarrow N_B = ' + n(NB), K.orange), d6 = dong(-1.8, '\\sum F_z = 0 \\Rightarrow N_A = ' + n(NA) + '\\text{ kN}', K.orange);
    var tk = S.text([X, -3.2], 'Thanh chéo chịu cắt và xoắn · Chân tháp chịu nén và uốn', { color: K.yellow, size: 0.76 });
    var mo = function (giu) { return luc.map(function (l, j) { return S.set(l, { opacity: j === giu ? 1 : 0.18 }); }); };
    S.step('Tháp ăng ten ba tầng: gió đẩy ngang, thiết bị đè xuống một góc. Tính lực các thanh ở tầng giữa.', [S.create(duoi.concat(tren)), S.write(tn, { delay: 0.8 }), S.create(tai, { delay: 1 }), S.write(nl, { delay: 1.4 })]);
    S.step('Thay vì gỡ từng nút, đưa một <b>mặt phẳng</b> cắt ngang qua đúng tầng cần tìm.', [S.fadeIn(tam), S.set(mp, { v: 6 }, { dur: 2, delay: 0.6 })]);
    S.step('Nhấc phần trên ra. Mặt cắt đi qua <b>sáu</b> thanh nên lộ ra sáu lực.', [S.set(up, { v: 2.2 }, { dur: 1.4 }), S.set(duoi, { opacity: 0.25 }), S.create(luc, { delay: 1.4 }), S.write(t0, { delay: 1.4 })]);
    S.step('Lấy mômen quanh đường thẳng đứng chứa chân $A$. Lực nào <b>cắt</b> trục hoặc <b>song song</b> với trục thì biến mất. Chỉ còn thanh chéo mặt $BC$.', [S.create(tA), S.lag(mo(5), 0.05, 0.8), S.write(d1, { delay: 1.4 })]);
    S.step('Đổi trục sang chân $B$, rồi chân $C$: có nốt hai thanh chéo kia.', [S.fadeOut(tA), S.create(tB), S.set(luc[5], { opacity: 0.18 }), S.set(luc[4], { opacity: 1 }), S.write(d2, { delay: 0.6 }), S.fadeOut(tB, { delay: 2 }), S.create(tC, { delay: 2.2 }), S.set(luc[4], { opacity: 0.18 }, { delay: 2.2 }), S.set(luc[3], { opacity: 1 }, { delay: 2.2 }), S.write(d3, { delay: 2.8 })]);
    S.step('Muốn tìm chân $C$, chọn trục nằm trong mặt $AB$ và đi qua hai nút $A_2$, $B_2$. Năm lực kia đều cắt trục này.', [S.fadeOut(tC), S.set(luc[3], { opacity: 0.18 }), S.create(tDE, { delay: 0.4 }), S.set(luc[2], { opacity: 1 }, { delay: 0.6 }), S.write(d4, { delay: 1 })]);
    S.step('Tìm chân $B$: trục đi qua $A_1$ và $C_1$.', [S.fadeOut(tDE), S.set(luc[2], { opacity: 0.18 }), S.create(tAC, { delay: 0.4 }), S.set(luc[1], { opacity: 1 }, { delay: 0.6 }), S.write(d5, { delay: 1 })]);
    S.step('Tổng lực đứng cho chân $A$. Sáu phương trình, mỗi phương trình một ẩn.', [S.fadeOut(tAC), S.set(luc, { opacity: 1 }), S.write(d6, { delay: 0.5 }), S.write(tk, { delay: 1.4 })], { wait: 1.5 });
  }
});
