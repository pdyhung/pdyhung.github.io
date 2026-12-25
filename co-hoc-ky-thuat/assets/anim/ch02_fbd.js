/* Hoạt hình ch02 bài 2: tách khối trên dốc nhẵn thành FBD, chọn lực đúng và loại lực sai. */
GeoAnim.register('ch02_fbd', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = 30, e = CO.polar(1, a), nv = CO.polar(1, a + 90), G = [-7.2, -3], at = function (s, h) { return CO.add(G, CO.mul(s, e), CO.mul(h, nv)); };
    var doc = S.polygon([G, [G[0] + 6.4 * e[0], G[1]], CO.add(G, CO.mul(6.4, e))], { color: K.grey, fill: K.grey, fillOpacity: 0.25 });
    var box = function (c, col) { return [CO.add(c, CO.mul(-0.8, e), CO.mul(-0.6, nv)), CO.add(c, CO.mul(0.8, e), CO.mul(-0.6, nv)), CO.add(c, CO.mul(0.8, e), CO.mul(0.6, nv)), CO.add(c, CO.mul(-0.8, e), CO.mul(0.6, nv))]; };
    var C0 = at(3.1, 0.6), khoi = S.polygon(box(C0), { color: K.white, fill: K.blue, fillOpacity: 0.35 });
    var day = S.segment(at(3.9, 0.6), at(5.6, 0.6), { color: K.white, width: 3 }), coc = S.segment(at(5.6, 0), at(5.6, 1), { color: K.grey, width: 7 });
    var goc = S.tex([G[0] + 1.55, G[1] + 0.35], '30^\\circ', { size: 0.8, color: K.muted });
    var O = [2.6, -0.3], Wv = [0, -3], Tv = CO.polar(1.5, a), Nv = CO.polar(2.6, a + 90);
    var khung = S.circle(C0, 1.35, { color: K.yellow, dash: 8 });
    var cham = S.point(O, { color: K.white, r: 9 });
    var fW = S.arrow(O, CO.add(O, Wv), { color: K.blue, width: 6 }), fT = S.arrow(O, CO.add(O, Tv), { color: K.orange, width: 6 }), fN = S.arrow(O, CO.add(O, Nv), { color: K.orange, width: 6 });
    var lW = S.tex(CO.add(O, Wv, [0.45, 0.2]), '\\vec W', { color: K.blue }), lT = S.tex(CO.add(O, Tv, [0.4, 0.2]), '\\vec T', { color: K.orange }), lN = S.tex(CO.add(O, Nv, [-0.45, 0]), '\\vec N', { color: K.orange });
    var sai = S.arrow(O, CO.add(O, CO.polar(1.8, a - 90)), { color: K.red, width: 5, dash: 8 });
    var gach = S.tex(CO.add(O, CO.polar(1.8, a - 90), [1.7, 0.1]), '\\times\\ \\text{lực ép lên dốc}', { color: K.red, size: 0.8 });
    var ms = S.arrow(CO.add(O, [0, 0]), CO.add(O, CO.polar(1.2, a + 180)), { color: K.red, width: 5, dash: 8 });
    var gms = S.tex(CO.add(O, CO.polar(1.2, a + 180), [-0.6, -0.35]), '\\times\\ \\text{ma sát}', { color: K.red, size: 0.8 });
    var tr = [S.arrow(O, CO.add(O, CO.polar(3, a)), { color: K.muted, width: 1.5 }), S.arrow(O, CO.add(O, CO.polar(3.3, a + 90)), { color: K.muted, width: 1.5 })];
    var lx = [S.tex(CO.add(O, CO.polar(3.35, a)), 'x', { color: K.muted, size: 0.8 }), S.tex(CO.add(O, CO.polar(3.65, a + 90)), 'y', { color: K.muted, size: 0.8 })];
    var pt = S.tex([4.4, -4.3], 'T = W\\sin 30^\\circ,\\qquad N = W\\cos 30^\\circ', { color: K.yellow, size: 0.85 });
    S.step('Khối đứng yên trên dốc <b>nhẵn</b>, được dây giữ. Có những lực nào tác dụng lên khối?', [S.create(doc), S.create(khoi, { delay: 0.3 }), S.create(day, { delay: 0.6 }), S.create(coc, { delay: 0.6 }), S.write(goc, { delay: 0.8 })]);
    S.step('Bước 1 và 2: <b>chọn</b> khối, rồi <b>tách</b> nó ra khỏi dốc và dây. Ta coi nó như một chất điểm.', [S.create(khung), S.create(cham, { delay: 0.8 })]);
    S.step('Trái Đất hút khối: trọng lượng $\\vec W$ thẳng đứng xuống.', [S.create(fW), S.write(lW, { delay: 0.6 })]);
    S.step('Cắt dây ở đâu thì có lực căng ở đó: $\\vec T$ dọc dây, chỉ kéo.', [S.indicate(day), S.create(fT, { delay: 0.5 }), S.write(lT, { delay: 1 })]);
    S.step('Mặt dốc nhẵn đẩy khối theo phương <b>vuông góc</b> với mặt: phản lực $\\vec N$.', [S.indicate(doc), S.create(fN, { delay: 0.5 }), S.write(lN, { delay: 1 })]);
    S.step('Lực khối ép lên dốc <b>không</b> được vẽ: nó tác dụng lên dốc, không phải lên khối.', [S.create(sai), S.write(gach, { delay: 0.6 })]);
    S.step('Ma sát cũng không: dốc nhẵn.', [S.fadeOut(sai), S.fadeOut(gach), S.create(ms, { delay: 0.4 }), S.write(gms, { delay: 0.8 })]);
    S.step('Bước 4: ghi trục. Chọn $x$ dọc dốc thì $\\vec T$ nằm trên $x$, $\\vec N$ nằm trên $y$. Sơ đồ đã sẵn sàng cho phương trình.', [S.fadeOut(ms), S.fadeOut(gms), S.create(tr), S.write(lx[0]), S.write(lx[1]), S.write(pt, { delay: 1 })], { wait: 1 });
  }
});
