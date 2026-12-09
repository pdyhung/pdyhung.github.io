/* Hoạt hình ch01 bài 3: song song, vuông góc, khoảng cách */
GeoAnim.register('ch01_song_song_vuong_goc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180;
    function dirPt(p, tv) { return function () { return [p[0] + Math.cos(tv.s.v * D), p[1] + Math.sin(tv.s.v * D)]; }; }
    /* ---- Pha 1: cắt nhau → song song ---- */
    var A0 = [-4, -2], aD = 15, P0 = [0, 2.2];
    var tb = S.value(70);
    var la = S.line(A0, [A0[0] + Math.cos(aD * D), A0[1] + Math.sin(aD * D)], { color: K.blue, width: 3.5 });
    var Pp = S.point(P0, { color: K.white, label: 'P', labelDir: [0.4, 0.4] });
    var lb = S.line(P0, dirPt(P0, tb), { color: K.green, width: 3.5 });
    function inter() {
      var da = [Math.cos(aD * D), Math.sin(aD * D)], db = [Math.cos(tb.s.v * D), Math.sin(tb.s.v * D)];
      var cr = db[0] * da[1] - db[1] * da[0];
      if (Math.abs(cr) < 1e-9) return [99, 99];
      var w = [A0[0] - P0[0], A0[1] - P0[1]];
      var s = (w[0] * da[1] - w[1] * da[0]) / cr;
      return [P0[0] + s * db[0], P0[1] + s * db[1]];
    }
    var I = S.point(inter, { color: K.yellow, r: 6, label: 'O', labelDir: [0.4, -0.45] });
    var nCommon = S.text([4.3, -1.6], function () { return 'số điểm chung: $' + (Math.abs(Math.sin((tb.s.v - aD) * D)) < 1e-6 ? '0' : '1') + '$'; }, { color: K.yellow });
    var par = S.tex([4.3, -2.6], 'b \\parallel a', { color: K.green, size: 1.3 });
    var tA = S.tex([-6.6, -3.3], 'a', { color: K.blue, size: 1.1 });
    var uniq = S.text([4.3, -3.7], 'Qua $P$ chỉ có <b>một</b> đường song song với $a$', { color: K.green, size: 0.8 });
    S.step('Cho đường thẳng $a$ và điểm $P$ nằm ngoài $a$. Ta kẻ qua $P$ một đường thẳng $b$.',
      [S.create(la, { dur: 1.2 }), S.write(tA, { delay: 0.6 }), S.create(Pp, { delay: 1 }), S.create(lb, { delay: 1.4 }), S.create(I, { delay: 2 }), S.fadeIn(nCommon, { delay: 2 })]);
    S.step('Xoay $b$ quanh $P$: nó <b>cắt</b> $a$ tại một điểm chung $O$. Góc càng gần với $a$ thì $O$ càng trôi xa.',
      [S.set(tb, { v: 130 }, { dur: 2 }), S.set(tb, { v: 40 }, { dur: 2.4, delay: 2.1 })], { wait: 0.4 });
    S.step('Khi $b$ có cùng độ nghiêng với $a$, điểm chung biến mất: $b$ <b>song song</b> với $a$. Chỉ có đúng <b>một</b> vị trí như vậy (tiên đề Euclid).',
      [S.set(tb, { v: aD }, { dur: 2.2 }), S.fadeOut(I, { delay: 1.4, dur: 0.6 }), S.write(par, { delay: 2.4 }), S.fadeIn(uniq, { delay: 2.8 })], { wait: 1 });
    /* ---- Pha 2: vuông góc ---- */
    var O = [-2.5, 0], tn = S.value(50);
    var m = S.line(O, [O[0] + 1, O[1]], { color: K.blue, width: 3.5 });
    var n = S.line(O, dirPt(O, tn), { color: K.green, width: 3.5 });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.8, -0.8] });
    var X = S.point([O[0] + 2, 0]), N = S.point(dirPt(O, tn));
    var ang = S.angle(X, Op, N, { r: 0.9, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var angT = S.tex([4.8, 3], function () { return '\\alpha = ' + S.fmt(ang.measure(), 0) + '^\\circ'; }, { color: K.yellow, size: 1.3 });
    var perp = S.tex([4.8, 1.4], 'm \\perp n', { color: K.white, size: 1.4 });
    var q = 0.5, rs = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(function (s) {
      return S.polyline([[O[0] + s[0] * q, O[1]], [O[0] + s[0] * q, O[1] + s[1] * q], [O[0], O[1] + s[1] * q]], { color: K.white, width: 2.5 });
    });
    var ph1 = [la, Pp, lb, I, nCommon, par, tA, uniq];
    S.step('Bây giờ cho hai đường thẳng $m$, $n$ cắt nhau tại $O$ và xoay $n$. Góc $\\alpha$ giữa chúng thay đổi.',
      [S.fadeOut(ph1, { dur: 0.8 }), S.create(m, { delay: 0.8 }), S.create(Op, { delay: 0.8 }), S.create(n, { delay: 1.2 }), S.create(ang, { delay: 1.8 }), S.fadeIn(angT, { delay: 1.8 }),
       S.set(tn, { v: 140 }, { dur: 2, delay: 2.4 }), S.set(tn, { v: 60 }, { dur: 2, delay: 4.5 })], { wait: 0.4 });
    S.step('Khi $\\alpha = 90^\\circ$, cả <b>bốn</b> góc tạo ra đều vuông: hai đường thẳng <b>vuông góc</b>, viết $m \\perp n$.',
      [S.set(tn, { v: 90 }, { dur: 1.6 }), S.create(rs, { delay: 1.8 }), S.write(perp, { delay: 2.2 })], { wait: 1 });
    /* ---- Pha 3: khoảng cách ---- */
    var dy = -2.5, Ap = [-1, 2];
    var d = S.line([0, dy], [1, dy], { color: K.blue, width: 3.5 });
    var A = S.point(Ap, { color: K.green, label: 'A', labelDir: [0.4, 0.4] });
    var H = S.point([Ap[0], dy], { color: K.yellow, label: 'H', labelDir: [0.1, -0.6] });
    var tM = S.value(-5);
    var M = S.point(function () { return [tM.s.v, dy]; }, { color: K.orange, label: 'M', labelDir: [0, -0.6] });
    var AM = S.segment(A, M, { color: K.orange, width: 3 });
    var AH = S.segment(A, H, { color: K.yellow, width: 5 });
    var rH = S.angle([Ap[0] + 1, dy], H, A, { right: true, r: 0.45, color: K.yellow });
    var dTxt = S.tex([5, 2.6], function () { return 'AM = ' + S.fmt(Math.hypot(tM.s.v - Ap[0], dy - Ap[1]), 2); }, { color: K.orange, size: 1.2 });
    var hTxt = S.tex([5, 0.6], 'AH = ' + S.fmt(Ap[1] - dy, 1), { color: K.yellow, size: 1.2 });
    S.step('Khoảng cách từ $A$ đến $d$: nối $A$ với một điểm $M$ chạy trên $d$. Độ dài $AM$ thay đổi theo $M$.',
      [S.fadeOut([m, n, Op, ang, angT, perp].concat(rs), { dur: 0.8 }), S.create(d, { delay: 0.8 }), S.create(A, { delay: 1 }), S.create([M, AM], { delay: 1.4 }), S.fadeIn(dTxt, { delay: 1.4 }),
       S.set(tM, { v: 5 }, { dur: 2.5, delay: 2.2 })], { wait: 0.3 });
    S.step('$AM$ ngắn nhất khi $AM \\perp d$ tại chân đường vuông góc $H$. Độ dài $AH$ là <b>khoảng cách</b> từ $A$ đến $d$.',
      [S.set(tM, { v: Ap[0] }, { dur: 2.2 }), S.fadeOut(M, { delay: 2.3, dur: 0.3 }), S.create(H, { delay: 2.2 }), S.create(AH, { delay: 2.4 }), S.create(rH, { delay: 2.6 }), S.write(hTxt, { delay: 2.8 }), S.indicate(AH, { delay: 3.4 })], { wait: 0.5 });
    var tN = S.value(-6.5), yb = Ap[1];
    var bLine = S.line([0, yb], [1, yb], { color: K.green, width: 3.5 });
    var Nn = S.point(function () { return [tN.s.v, yb]; }, { color: K.pink, r: 5 });
    var Nseg = S.segment(Nn, function () { return [tN.s.v, dy]; }, { color: K.pink, width: 4 });
    var Ntxt = S.tex([5, -0.8], 'h = ' + S.fmt(yb - dy, 1) + '\\ \\text{(không đổi)}', { color: K.pink, size: 1.1 });
    S.step('Nếu $b \\parallel d$ đi qua $A$, mọi điểm của $b$ đều cách $d$ <b>cùng một</b> khoảng: khoảng cách giữa hai đường song song.',
      [S.fadeOut([M, AM, dTxt], { dur: 0.6 }), S.create(bLine, { delay: 0.6 }), S.create([Nn, Nseg], { delay: 1.2 }), S.write(Ntxt, { delay: 1.4 }),
       S.set(tN, { v: 2.5 }, { dur: 4, delay: 1.8 })], { wait: 0.5 });
    S.step('<b>Tóm lại:</b> qua $P$ ngoài $a$ có một đường song song với $a$; vuông góc là cắt nhau thành góc $90^\\circ$; khoảng cách là độ dài đoạn vuông góc.',
      [S.indicate(AH, { dur: 1.2 }), S.indicate(Nseg, { delay: 0.8, dur: 1.2 })], { wait: 1.5 });
  }
});
