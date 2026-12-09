/* Hoạt hình ch16 b5: chứng minh bằng tọa độ - tứ giác nối trung điểm là hình bình hành */
GeoAnim.register('ch16_chung_minh', {
  bbox: [-7, 6, 11, -5], grid: true, gridStep: 1, axes: false,
  build: function (S, K) {
    var shapes = [
      [[-5.5, -2.5], [1.5, -3.5], [3.2, 2], [-3.5, 4.2]],
      [[-5.5, -1], [0.5, -4], [3, 0.5], [-1.5, 4.5]],
      [[-5.5, -3], [2.5, -3.5], [-1, 0.5], [-4, 4]]
    ];
    var u = S.value(0);
    function V(i) {
      var s = Math.max(0, Math.min(2, u.s.v)), k = Math.min(Math.floor(s), 1), f = s - k;
      var p = shapes[k][i], q = shapes[k + 1][i];
      return [p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])];
    }
    function mid(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
    function N(x) { return S.fmt(Math.abs(x) < 0.005 ? 0 : x, 2); }
    function pt(P) { return '(' + N(P[0]) + ';\\ ' + N(P[1]) + ')'; }
    var Vs = [0, 1, 2, 3].map(function (i) { return function () { return V(i); }; });
    var names = ['A', 'B', 'C', 'D'], dirs = [[-0.6, -0.5], [0.4, -0.6], [0.5, 0.35], [-0.6, 0.4]];
    var pts = Vs.map(function (f, i) { return S.point(f, { color: K.blue, label: names[i], labelDir: dirs[i] }); });
    var sides = [0, 1, 2, 3].map(function (i) { return S.segment(pts[i], pts[(i + 1) % 4], { color: K.blue, width: 3.5 }); });
    var Ms = [0, 1, 2, 3].map(function (i) { return function () { return mid(V(i), V((i + 1) % 4)); }; });
    var mnames = ['P', 'Q', 'R', 'S'], mdirs = [[0, -0.6], [0.5, 0], [0.2, 0.5], [-0.5, 0]];
    var mpts = Ms.map(function (f, i) { return S.point(f, { color: K.yellow, label: mnames[i], labelDir: mdirs[i] }); });
    var msides = [0, 1, 2, 3].map(function (i) { return S.segment(mpts[i], mpts[(i + 1) % 4], { color: K.yellow, width: 4 }); });
    var diagAC = S.segment(pts[0], pts[2], { color: K.grey, dash: 7, width: 2.5 }), diagBD = S.segment(pts[1], pts[3], { color: K.grey, dash: 7, width: 2.5 });
    var PR = S.segment(mpts[0], mpts[2], { color: K.pink, width: 3 }), QS = S.segment(mpts[1], mpts[3], { color: K.pink, width: 3 });
    var Om = S.point(function () { return mid(Ms[0](), Ms[2]()); }, { color: K.pink, r: 5 });
    var px = 4.6;
    var rPR = S.tex([px, 4.9], function () { return 'M_{PR} = ' + pt(mid(Ms[0](), Ms[2]())); }, { color: K.pink, anchor: 'left', size: 0.9 });
    var rQS = S.tex([px, 3.6], function () { return 'M_{QS} = ' + pt(mid(Ms[1](), Ms[3]())); }, { color: K.pink, anchor: 'left', size: 0.9 });
    var p1 = S.tex([px, 1.9], 'M_{PR} = \\dfrac{P + R}{2} = \\dfrac{A + B + C + D}{4}', { color: K.white, anchor: 'left', size: 0.8 });
    var p2 = S.tex([px, 0.6], 'M_{QS} = \\dfrac{Q + S}{2} = \\dfrac{B + C + D + A}{4}', { color: K.white, anchor: 'left', size: 0.8 });
    var p3 = S.tex([px, -0.8], 'M_{PR} = M_{QS}', { color: K.yellow, anchor: 'left', size: 1.05 });
    function len(p, q) { return Math.hypot(q[0] - p[0], q[1] - p[1]); }
    var rL = S.tex([px, -2.3], function () { return 'PQ = ' + N(len(Ms[0](), Ms[1]())) + ',\\ \\ \\dfrac{AC}{2} = ' + N(len(V(0), V(2)) / 2); }, { color: K.grey, anchor: 'left', size: 0.85 });
    var rK = S.tex([px, -3.7], 'PQ \\parallel AC \\parallel SR', { color: K.grey, anchor: 'left', size: 0.85 });

    S.step('Vẽ một tứ giác $ABCD$ bất kỳ. Ta sẽ nối trung điểm của bốn cạnh liên tiếp.',
      [S.lag(pts.map(function (p) { return S.create(p); }), 0.2), S.create(sides, { delay: 0.8, dur: 1.6 })]);
    S.step('Lấy trung điểm $P, Q, R, S$ của $AB, BC, CD, DA$ và nối lại: ta được tứ giác $PQRS$. Nó trông như một hình bình hành.',
      [S.lag(mpts.map(function (p) { return S.create(p); }), 0.25), S.create(msides, { delay: 1.2, dur: 1.8 })]);
    S.step('Biến dạng $ABCD$ thành hình khác, kể cả tứ giác lõm: $PQRS$ vẫn là hình bình hành! Hai đường chéo $PR$, $QS$ luôn cắt nhau tại trung điểm chung.',
      [S.create([PR, QS]), S.create(Om, { delay: 0.5 }), S.write(rPR, { delay: 0.7 }), S.write(rQS, { delay: 1 }), S.set(u, { v: 1 }, { dur: 2.4, delay: 1.5 }), S.set(u, { v: 2 }, { dur: 2.4, delay: 4.4 }), S.set(u, { v: 0 }, { dur: 2.4, delay: 7.3 })], { wait: 0.6 });
    S.step('Nhưng thử vài hình chỉ là minh họa. Để chứng minh cho <b>mọi</b> tứ giác, ta tính bằng tọa độ: trung điểm của $PR$ và của $QS$ đều là $\\frac{A+B+C+D}{4}$.',
      [S.write(p1, { dur: 1.6 }), S.write(p2, { delay: 1.4, dur: 1.6 }), S.write(p3, { delay: 2.8 }), S.indicate(Om, { delay: 2.8 })], { wait: 0.8 });
    S.step('Hai đường chéo cắt nhau tại trung điểm của mỗi đường nên $PQRS$ là <b>hình bình hành</b>, đúng với mọi vị trí của $A, B, C, D$.',
      [S.indicate(msides, { dur: 1.4 }), S.indicate(p3, { delay: 0.4 })], { wait: 0.6 });
    S.step('Cách khác: $PQ$ là đường trung bình của tam giác $ABC$ nên $PQ \\parallel AC$ và $PQ = \\frac{1}{2}AC$. Tương tự $SR \\parallel AC$.',
      [S.create(diagAC, { dur: 1.3 }), S.write(rL, { delay: 0.8 }), S.write(rK, { delay: 1.4 }), S.indicate(msides[0], { delay: 1.8 }), S.set(u, { v: 2 }, { dur: 2.4, delay: 2.2 })], { wait: 0.6 });
    S.step('<b>Tổng kết:</b> chọn tọa độ, tính bằng công thức trung điểm / khoảng cách / hệ số góc rồi kết luận. Tứ giác nối trung điểm luôn là hình bình hành.',
      [S.indicate(p3, { dur: 1.2 }), S.indicate(msides, { delay: 0.5, dur: 1.2 })], { wait: 1.2 });
  }
});
