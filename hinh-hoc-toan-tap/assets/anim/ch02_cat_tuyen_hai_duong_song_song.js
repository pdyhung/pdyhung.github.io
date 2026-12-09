/* Hoạt hình ch02 bài 5: cát tuyến cắt hai đường thẳng song song: so le trong, đồng vị, trong cùng phía */
GeoAnim.register('ch02_cat_tuyen_hai_duong_song_song', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var M = [-1.5, 0], h = 1.6, rad = Math.PI / 180;
    var tT = S.value(62), tPsi = S.value(0);
    function d() { return [Math.cos(tT.s.v * rad), Math.sin(tT.s.v * rad)]; }
    function P() { var e = d(), s = h / Math.sin(tT.s.v * rad); return [M[0] + e[0] * s, h]; }
    function Q() { var e = d(), s = h / Math.sin(tT.s.v * rad); return [M[0] - e[0] * s, -h]; }
    function u() { return [Math.cos(tPsi.s.v * rad), Math.sin(tPsi.s.v * rad)]; }
    function pl(p, v, k) { return [p[0] + v[0] * k, p[1] + v[1] * k]; }
    function td(k) { var e = d(); return [e[0] * k, e[1] * k]; }
    var a = S.segment([-6.2, h], [3.4, h], { color: K.white, width: 4 });
    var b = S.segment(function () { return pl(Q(), u(), -4.7); }, function () { return pl(Q(), u(), 4.7); }, { color: K.white, width: 4 });
    var t = S.segment(function () { return pl(P(), d(), 1.5); }, function () { return pl(Q(), d(), -1.5); }, { color: K.yellow, width: 4 });
    var la = S.tex([-6.6, h], 'a', { color: K.white }), lb = S.tex(function () { return pl(Q(), u(), -5.2); }, 'b', { color: K.white });
    var lt = S.tex(function () { return pl(P(), d(), 1.9); }, 't', { color: K.yellow });
    var Pp = S.point(P, { color: K.white, label: 'P', labelDir: [0.4, 0.3] });
    var Qp = S.point(Q, { color: K.white, label: 'Q', labelDir: [-0.45, -0.3] });
    function R(p, k) { return function () { return pl(p(), [1, 0], k); }; }
    function Ru(k) { return function () { return pl(Q(), u(), k); }; }
    function Up(k) { return function () { return pl(P(), d(), k); }; }
    function Dn(k) { return function () { return pl(P(), d(), -k); }; }
    function Uq(k) { return function () { return pl(Q(), d(), k); }; }
    var o = function (c, r, lab) { return { r: r, color: c, fill: c, fillOpacity: 0.3, label: lab }; };
    // so le trong: tại P (cạnh trái a, tia PQ) và tại Q (cạnh phải b, tia QP)
    var slP = S.angle(R(P, -3), P, function () { return pl(P(), d(), -3); }, o(K.blue, 0.8));
    var slQ = S.angle(Ru(3), Q, Uq(3), o(K.blue, 0.8));
    var dvP = S.angle(R(P, 3), P, Up(3), o(K.green, 0.8));
    var dvQ = S.angle(Ru(3), Q, Uq(3), o(K.green, 0.8));
    var cpP = S.angle(R(P, 3), P, Dn(3), o(K.orange, 0.8));
    var cpQ = S.angle(Ru(3), Q, Uq(3), o(K.orange, 0.8));
    var sl2P = S.angle(R(P, -3), P, function () { return pl(P(), d(), -3); }, o(K.blue, 0.8));
    var sl2Q = S.angle(Ru(3), Q, Uq(3), o(K.blue, 0.8));
    var tx = 5.3;
    function tt(y, f, c, sz) { return S.tex([tx, y], f, { color: c, size: sz || 1 }); }
    var v = function () { return tT.s.v; };
    var sA = tt(3.2, function () { return '\\widehat{P}=' + S.fmt(v(), 0) + '^\\circ'; }, K.blue);
    var sB = tt(2.0, function () { return '\\widehat{Q}=' + S.fmt(v(), 0) + '^\\circ'; }, K.blue);
    var sC = tt(0.6, '\\widehat{P}=\\widehat{Q}', K.white, 1.05);
    var gA = tt(3.2, function () { return '\\widehat{P}=' + S.fmt(v(), 0) + '^\\circ'; }, K.green);
    var gB = tt(2.0, function () { return '\\widehat{Q}=' + S.fmt(v(), 0) + '^\\circ'; }, K.green);
    var gC = tt(0.6, '\\widehat{P}=\\widehat{Q}', K.white, 1.05);
    var oA = tt(3.2, function () { return '\\widehat{P}=' + S.fmt(180 - v(), 0) + '^\\circ'; }, K.orange);
    var oB = tt(2.0, function () { return '\\widehat{Q}=' + S.fmt(v(), 0) + '^\\circ'; }, K.orange);
    var oC = tt(0.6, '\\widehat{P}+\\widehat{Q}=180^\\circ', K.white, 0.95);
    var cA = tt(3.2, function () { return '\\widehat{P}=' + S.fmt(v(), 0) + '^\\circ'; }, K.blue);
    var cB = tt(2.0, function () { return '\\widehat{Q}=' + S.fmt(v() - tPsi.s.v, 1) + '^\\circ'; }, K.blue);
    var cC = S.text([tx, 0.6], function () { return Math.abs(tPsi.s.v) < 0.05 ? '<b>bằng nhau</b>: $a\\parallel b$' : 'khác nhau: $a\\not\\parallel b$'; }, { color: K.yellow, size: 0.95 });
    var fin = [S.text([tx, 3.4], 'so le trong bằng nhau', { color: K.blue, size: 0.9 }), S.text([tx, 2.2], 'đồng vị bằng nhau', { color: K.green, size: 0.9 }), S.text([tx, 1.0], 'trong cùng phía bù nhau', { color: K.orange, size: 0.9 }), S.text([tx, -0.4], '$\\Longleftrightarrow\\ a\\parallel b$', { color: K.yellow, size: 1.1 })];

    S.step('Hai đường thẳng $a$, $b$ song song và một <b>cát tuyến</b> $t$ cắt chúng tại $P$, $Q$. Có $8$ góc, ta xét các cặp góc đặc biệt.',
      [S.create([a, b], { dur: 1.2 }), S.create([la, lb], { delay: 0.6 }), S.create(t, { delay: 1 }), S.create([Pp, Qp, lt], { delay: 1.8 })]);
    S.step('Hai góc <b>so le trong</b> nằm giữa $a$, $b$ và ở hai phía của cát tuyến. Khi $a\\parallel b$ chúng bằng nhau.',
      [S.create([slP, slQ]), S.write([sA, sB], { delay: 0.8 }), S.write(sC, { delay: 1.4 })], { wait: 0.8 });
    S.step('Nghiêng cát tuyến thế nào thì hai góc so le trong vẫn bằng nhau.',
      [S.set(tT, { v: 110 }, { dur: 2.2 }), S.set(tT, { v: 75 }, { dur: 2, delay: 2.4 })], { wait: 0.6 });
    S.step('Hai góc <b>đồng vị</b> ở cùng vị trí trên hai đường thẳng: cũng bằng nhau.',
      [S.fadeOut([slP, slQ, sA, sB, sC]), S.create([dvP, dvQ], { delay: 0.6 }), S.write([gA, gB], { delay: 1.2 }), S.write(gC, { delay: 1.8 }), S.set(tT, { v: 58 }, { dur: 2.2, delay: 2.2 })], { wait: 0.6 });
    S.step('Hai góc <b>trong cùng phía</b> thì <b>bù nhau</b>: tổng bằng $180^\\circ$.',
      [S.fadeOut([dvP, dvQ, gA, gB, gC]), S.create([cpP, cpQ], { delay: 0.6 }), S.write([oA, oB], { delay: 1.2 }), S.write(oC, { delay: 1.8 }), S.set(tT, { v: 100 }, { dur: 2.2, delay: 2.2 })], { wait: 0.6 });
    S.step('Ngược lại: nếu hai đường thẳng không song song, cặp góc so le trong không bằng nhau. Hãy nghiêng $b$ đi một chút.',
      [S.set(tT, { v: 62 }, { dur: 0.8 }), S.fadeOut([cpP, cpQ, oA, oB, oC]), S.create([sl2P, sl2Q], { delay: 0.9 }), S.write([cA, cB], { delay: 1.2 }), S.write(cC, { delay: 1.8 }), S.set(tPsi, { v: 14 }, { dur: 2, delay: 2.2 })], { wait: 0.8 });
    S.step('Trả $b$ về vị trí sao cho hai góc so le trong bằng nhau: lúc đó $a\\parallel b$. Đây là <b>dấu hiệu nhận biết</b> hai đường thẳng song song.',
      [S.set(tPsi, { v: 0 }, { dur: 2.2 }), S.indicate([sl2P, sl2Q], { delay: 2.4 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> với cát tuyến cắt hai đường thẳng, $a\\parallel b$ khi và chỉ khi các cặp góc so le trong, đồng vị bằng nhau, trong cùng phía bù nhau.',
      [S.fadeOut([sl2P, sl2Q, cA, cB, cC]), S.fadeIn(fin, { delay: 0.5 }), S.indicate(fin[3], { delay: 1.5 })], { wait: 1.5 });
  }
});
