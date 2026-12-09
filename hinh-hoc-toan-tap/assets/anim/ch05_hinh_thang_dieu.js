/* Hoạt hình ch05 bài 4: đường trung bình hình thang (ghép thành hình bình hành) và hình diều (gấp theo trục đối xứng) */
GeoAnim.register('ch05_hinh_thang_dieu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    /* --- hình thang ABCD, AB // CD, đáy a = 6, c = 3, cao 3, cân --- */
    var a = 6, c = 3, h = 3, off = (a - c) / 2;
    var A = [-7.2, -3.2], B = [A[0] + a, A[1]], D = [A[0] + off, A[1] + h], C = [D[0] + c, D[1]];
    var N = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], M = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2];
    var M2 = [2 * N[0] - M[0], 2 * N[1] - M[1]];
    function rot(p) { return [2 * N[0] - p[0], 2 * N[1] - p[1]]; }
    var tr = S.polygon([A, B, C, D], { color: K.white, fill: K.teal, fillOpacity: 0.2, width: 3 });
    var pts = [S.point(A, { color: K.white, label: 'A', labelDir: [-0.4, -0.35] }), S.point(B, { color: K.white, label: 'B', labelDir: [0.4, -0.35] }),
      S.point(C, { color: K.white, label: 'C', labelDir: [0.4, 0.3] }), S.point(D, { color: K.white, label: 'D', labelDir: [-0.4, 0.3] })];
    var ab = S.segment(A, B, { color: K.blue, width: 5 }), dc = S.segment(D, C, { color: K.green, width: 5 });
    var la = S.tex([(A[0] + B[0]) / 2 - 1.2, A[1] - 0.6], 'a = 6', { color: K.blue, size: 0.9 });
    var lc = S.tex([(D[0] + C[0]) / 2, D[1] + 0.5], 'c = 3', { color: K.green, size: 0.9 });
    var par = S.tex([0, 3.8], 'AB \\parallel CD', { color: K.white, size: 1.1 });
    var legs = [S.ticks(A, D, 1, { color: K.yellow }), S.ticks(B, C, 1, { color: K.yellow })];
    var iso = S.tex([0, 2.8], 'AD = BC \\;(\\text{hình thang cân})', { color: K.yellow, size: 0.95 });
    var tR = S.value(0);
    function rotP(p) { var r = tR.s.v * Math.PI / 180, dx = p[0] - N[0], dy = p[1] - N[1]; return [N[0] + dx * Math.cos(r) - dy * Math.sin(r), N[1] + dx * Math.sin(r) + dy * Math.cos(r)]; }
    var ghost = S.polygon([A, B, C, D].map(function (p) { return function () { return rotP(p); }; }), { color: K.pink, fill: K.pink, fillOpacity: 0.25, width: 3 });
    var Np = S.point(N, { color: K.yellow, label: 'N', labelDir: [0.5, 0.35] });
    var Mp = S.point(M, { color: K.yellow, label: 'M', labelDir: [-0.5, 0.35] });
    var mn = S.segment(M, N, { color: K.yellow, width: 5 }), nm2 = S.segment(N, M2, { color: K.yellow, width: 4, dash: 8 });
    var big = S.tex([(A[0] + rot(B)[0]) / 2, A[1] - 1.5], 'a + c = ' + (a + c), { color: K.white, size: 0.95 });
    var mid = S.tex([0, 1.5], 'MN = \\dfrac{a + c}{2} = \\dfrac{' + a + ' + ' + c + '}{2} = ' + S.fmt((a + c) / 2, 1), { color: K.yellow, size: 1.1 });
    var trAll = [tr, ghost, ab, dc, la, lc, par, iso, Np, Mp, mn, nm2, big, mid].concat(pts).concat(legs);

    /* --- hình diều ABCD: OA = 4, OC = 2, OB = OD = 3 --- */
    var O = [-2, -0.5], KA = [O[0], O[1] + 4], KC = [O[0], O[1] - 2], KB = [O[0] - 3, O[1]], KD = [O[0] + 3, O[1]];
    var tF = S.value(1);
    function fB2() { return [O[0] - 3 * tF.s.v, O[1]]; }
    var kite = S.polygon([KA, KB, KC, KD], { color: K.white, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var kp = [S.point(KA, { color: K.white, label: 'A', labelDir: [0, 0.45] }), S.point(KB, { color: K.white, label: 'B', labelDir: [-0.45, 0] }),
      S.point(KC, { color: K.white, label: 'C', labelDir: [0, -0.5] }), S.point(KD, { color: K.white, label: 'D', labelDir: [0.45, 0] })];
    var Op = S.point(O, { color: K.yellow, r: 4, label: 'O', labelDir: [0.35, -0.35] });
    var dAC = S.segment(KA, KC, { color: K.red, width: 3, dash: 8 }), dBD = S.segment(KB, KD, { color: K.teal, width: 3, dash: 8 });
    var kt = [S.ticks(KA, KB, 1, { color: K.yellow }), S.ticks(KA, KD, 1, { color: K.yellow }), S.ticks(KC, KB, 2, { color: K.orange }), S.ticks(KC, KD, 2, { color: K.orange })];
    var kl1 = S.tex([3.0, 3.4], 'AB = AD = 5', { color: K.yellow, anchor: 'left' });
    var kl2 = S.tex([3.0, 2.4], 'CB = CD = \\sqrt{13}', { color: K.orange, anchor: 'left' });
    var fold = S.polygon([KA, fB2, KC], { color: K.pink, fill: K.pink, fillOpacity: 0.4, width: 3 });
    var rt = S.angle(KD, Op, KA, { right: true, r: 0.5, color: K.white, width: 2 });
    var kl3 = S.tex([3.0, 1.2], 'AC \\perp BD,\\; OB = OD', { color: K.white, anchor: 'left', size: 0.85 });
    var rect = S.polygon([[O[0] - 3, O[1] + 4], [O[0] + 3, O[1] + 4], [O[0] + 3, O[1] - 2], [O[0] - 3, O[1] - 2]], { color: K.grey, dash: 8, width: 2 });
    var ks1 = S.tex([3.0, -0.2], 'S = \\dfrac{AC \\cdot BD}{2}', { color: K.yellow, anchor: 'left', size: 1.1 });
    var ks2 = S.tex([3.0, -1.5], '= \\dfrac{6 \\cdot 6}{2} = 18', { color: K.yellow, anchor: 'left', size: 1.1 });
    var fin = [S.tex([3.0, -3.0], 'MN = \\tfrac{a+c}{2}\\ \\text{(hình thang)}', { color: K.yellow, size: 0.8, anchor: 'left' }), S.tex([3.0, -4.0], 'S = \\tfrac{AC \\cdot BD}{2}\\ \\text{(hình diều)}', { color: K.yellow, size: 0.8, anchor: 'left' })];

    S.step('Một <b>hình thang</b> $ABCD$: hai cạnh đối $AB$ và $CD$ song song, gọi là hai đáy ($a = 6$, $c = 3$).',
      [S.create(tr, { dur: 1.4 }), S.lag(pts.map(function (p) { return S.create(p); }), 0.2), S.create([ab, dc], { delay: 1 }), S.write([la, lc], { delay: 1.6 }), S.write(par, { delay: 1.2 })]);
    S.step('Hai cạnh bên bằng nhau: đây là <b>hình thang cân</b>.',
      [S.create(legs, { dur: 0.8 }), S.write(iso, { delay: 0.5 })]);
    S.step('Lấy bản sao của hình thang rồi <b>quay $180^\\circ$</b> quanh trung điểm $N$ của cạnh bên $BC$…',
      [S.create(Np), S.fadeIn(ghost, { dur: 0.5, delay: 0.4 }), S.set(tR, { v: 180 }, { dur: 3, delay: 1 })], { wait: 0.4 });
    S.step('…hai hình thang ghép thành một <b>hình bình hành</b> có đáy dài $a + c = 9$.',
      [S.write(big)]);
    S.step('Đường nối trung điểm hai cạnh bên $M$, $N$ chỉ bằng <b>một nửa</b> đáy ấy. Đó là đường trung bình: $MN = \\dfrac{a + c}{2}$.',
      [S.create([Mp]), S.create(mn, { delay: 0.3 }), S.create(nm2, { delay: 0.9 }), S.write(mid, { delay: 1.5 })], { wait: 1 });
    S.step('Sang <b>hình diều</b>: hai cặp cạnh kề bằng nhau, $AB = AD$ và $CB = CD$.',
      [S.fadeOut(trAll, { dur: 0.7 }), S.create(kite, { dur: 1.4, delay: 0.8 }), S.lag(kp.map(function (p) { return S.create(p, { delay: 1 }); }), 0.2), S.create(kt, { delay: 2.2 }), S.write(kl1, { delay: 2.4 }), S.write(kl2, { delay: 2.9 })]);
    S.step('Gấp tam giác $ABC$ theo $AC$: $B$ rơi đúng vào $D$. $AC$ là <b>trục đối xứng</b>, vuông góc với $BD$ tại trung điểm $O$.',
      [S.create([dAC, dBD], { dur: 0.8 }), S.create(Op, { delay: 0.5 }), S.fadeIn(fold, { delay: 0.8, dur: 0.4 }), S.set(tF, { v: -1 }, { dur: 2.6, delay: 1.3 }), S.create(rt, { delay: 3.9 }), S.write(kl3, { delay: 3.9 })], { wait: 0.5 });
    S.step('Hình diều bằng <b>một nửa</b> hình chữ nhật bao quanh nó: $S = \\dfrac{AC \\cdot BD}{2} = 18$.',
      [S.fadeOut(fold, { dur: 0.4 }), S.create(rect, { dur: 1.4 }), S.write(ks1, { delay: 1 }), S.write(ks2, { delay: 1.6 })]);
    S.step('<b>Tóm lại:</b> đường trung bình hình thang bằng nửa tổng hai đáy; hình diều có trục đối xứng $AC$ và diện tích bằng nửa tích hai đường chéo.',
      [S.write(fin), S.indicate([ks1, kl3], { delay: 0.5 })], { wait: 1.5 });
  }
});
