/* Hoạt hình ch01 bài 2: đẩy một chiếc tủ — điểm đặt, phương, chiều, độ lớn; đẩy cao thì lật, đẩy thấp thì trượt. 1 đơn vị hình = 70 N. */
GeoAnim.register('ch01_bon_yeu_to', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var y0 = -3, h = 5, w = 2, D = Math.PI / 180, ya = S.value(-0.5), th = S.value(0), dx = S.value(0), F = S.value(100), ch = S.value(1);   // cao độ điểm đặt; góc lật; độ trượt; độ lớn; chiều
    function P(x, y) { var c = Math.cos(-th.s.v * D), s = Math.sin(-th.s.v * D), u = x - w, v = y - y0; return [w + dx.s.v + u * c - v * s, y0 + u * s + v * c]; }     // quay quanh góc phải dưới rồi trượt
    var A = function () { return P(0, ya.s.v); };
    var nen = CO.anim(S, CO.shape.ground(-7.5, 7.5, y0, 0.3), { color: K.grey, width: 1.8 });
    var tu = S.polygon(function () { return [P(0, y0), P(w, y0), P(w, y0 + h), P(0, y0 + h)]; }, { color: K.white, fill: K.white, fillOpacity: 0.13 });
    var canh = S.path(function () { return [P(w / 2, y0), P(w / 2, y0 + h)]; }, { color: K.white, width: 1.5 });
    var dA = S.point(A, { color: K.yellow, r: 7 }), nA = S.tex(function () { var p = A(); return [p[0] + 0.5, p[1] - 0.42]; }, 'A', { color: K.yellow, size: 0.9 });
    var pt = S.segment(function () { return [-7.6, A()[1]]; }, function () { return [4.2, A()[1]]; }, { color: K.purple, width: 2, dash: 8 });
    var duoi = function () { var p = A(); return [p[0] - F.s.v / 70, p[1]]; }, goc = function () { return ch.s.v > 0 ? duoi() : A(); }, ngon = function () { return ch.s.v > 0 ? A() : duoi(); };
    var lu = S.arrow(goc, ngon, { color: K.blue, width: 6 }), so = S.tex(function () { var p = duoi(); return [p[0] + 0.9, p[1] + 0.55]; }, function () { return S.fmt(F.s.v, 0) + '\\text{ N}'; }, { color: K.blue, size: 0.9 });
    var L = [['\\text{1. Điểm đặt}', K.yellow], ['\\text{2. Phương}', K.purple], ['\\text{3. Chiều}', K.green], ['\\text{4. Độ lớn}', K.blue]].map(function (q, i) { return S.tex([4.7, 4.3 - 0.85 * i], q[0], { color: q[1], size: 0.85, anchor: 'left' }); });
    S.step('Cần dời một chiếc tủ cao. Nói “đẩy $200$ N” đã đủ để người khác làm theo chưa?', [S.create(nen), S.create(tu, { delay: 0.5 }), S.create(canh, { delay: 1 })]);
    S.step('Trước hết, đẩy <b>vào đâu</b>? Điểm đặt $A$ có thể ở thấp hay ở cao.', [S.create(dA), S.write(nA, { delay: 0.3 }), S.write(L[0], { delay: 0.3 }), S.set(ya, { v: 1.4 }, { delay: 1, dur: 1 }), S.set(ya, { v: -0.5 }, { delay: 2.1, dur: 1 })]);
    S.step('Thứ hai, lực nằm dọc theo <b>đường thẳng nào</b>? Đó là phương, hay đường tác dụng.', [S.create(pt), S.write(L[1], { delay: 0.4 })]);
    S.step('Trên cùng một đường, lực vẫn có hai <b>chiều</b>: kéo về bên trái, hoặc đẩy sang phải.', [S.set(ch, { v: -1 }, { dur: 0.01 }), S.create(lu, { delay: 0.05 }), S.write(L[2], { delay: 0.4 }), S.set(ch, { v: 1 }, { delay: 2, dur: 0.4 })]);
    S.step('Cuối cùng là <b>độ lớn</b>: mũi tên càng dài, lực càng mạnh.', [S.fadeIn(so), S.write(L[3], { delay: 0.3 }), S.set(F, { v: 200 }, { delay: 0.6, dur: 1.4 })]);
    S.step('Bây giờ đẩy $200$ N ở gần nóc: tủ chực <b>lật</b> quanh góc dưới bên phải.', [S.set(ya, { v: 1.6 }, { dur: 0.9 }), S.set(th, { v: 13 }, { delay: 1.1, dur: 1.4 })]);
    S.step('Cũng $200$ N ấy, đẩy gần chân tủ: tủ <b>trượt</b> đi mà không lật.', [S.set(th, { v: 0 }, { dur: 0.8 }), S.set(ya, { v: -2.4 }, { delay: 0.8, dur: 0.8 }), S.set(dx, { v: 1.7 }, { delay: 1.8, dur: 1.6 })]);
    S.step('Hai lực cùng độ lớn, cùng hướng, nhưng khác đường tác dụng. Muốn mô tả đủ một lực, phải nói cả <b>bốn</b> điều.', [S.lag(L.map(function (t) { return S.indicate(t); }), 0.45)], { wait: 1 });
  }
});
