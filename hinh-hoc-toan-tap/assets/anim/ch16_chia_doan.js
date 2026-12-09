/* Hoạt hình ch16 b2: chia đoạn thẳng theo tỉ số m : n, trọng tâm */
GeoAnim.register('ch16_chia_doan', {
  bbox: [-2, 8.6, 16.5, -2.2], grid: true, gridStep: 1, axes: true,
  build: function (S, K) {
    var Ax = 0, Ay = 0, Bx = 9, By = 6, Cx = 2, Cy = 7;
    var t = S.value(2 / 3);
    function N(x) { return S.fmt(Math.abs(x) < 0.005 ? 0 : x, Math.abs(x - Math.round(x)) < 0.005 ? 0 : 2); }
    function ratio() {
      var T = [[1, 1], [1, 2], [2, 1], [3, 1], [1, 3]], v = t.s.v;
      for (var i = 0; i < T.length; i++) if (Math.abs(T[i][0] / (T[i][0] + T[i][1]) - v) < 0.004) return T[i];
      return null;
    }
    function mn() { var r = ratio(); return r ? r : [t.s.v, 1 - t.s.v]; }
    function Px() { return Ax + t.s.v * (Bx - Ax); }
    function Py() { return Ay + t.s.v * (By - Ay); }
    var A = S.point([Ax, Ay], { color: K.white, label: 'A(0;0)', labelDir: [-0.9, -0.55] });
    var B = S.point([Bx, By], { color: K.white, label: 'B(9;6)', labelDir: [0.2, 0.55] });
    var AB = S.segment(A, B, { color: K.grey, width: 3 });
    var D1 = S.point([3, 2], { color: K.white, r: 4 }), D2 = S.point([6, 4], { color: K.white, r: 4 });
    var stepV = S.arrow([0, 0], [3, 2], { color: K.pink, width: 4 });
    var stepL = S.tex([1.9, 0.5], '(3;\\,2)', { color: K.pink, size: 0.9 });
    var P = S.point(function () { return [Px(), Py()]; }, { color: K.yellow, r: 6, label: 'P', labelDir: [0.1, 0.6] });
    var AP = S.segment(A, P, { color: K.green, width: 5 });
    var PB = S.segment(P, B, { color: K.orange, width: 5 });
    var projX = S.segment(P, function () { return [Px(), 0]; }, { color: K.muted, dash: 6, width: 2 });
    var projY = S.segment(P, function () { return [0, Py()]; }, { color: K.muted, dash: 6, width: 2 });
    var px = 10.2;
    var rR = S.tex([px, 7.6], function () { var r = mn(); return 'AP : PB = ' + (ratio() ? r[0] + ' : ' + r[1] : N(r[0]) + ' : ' + N(r[1])); }, { color: K.yellow, anchor: 'left' });
    function frm(k, a, b) { var r = mn(), m = r[0], n = r[1]; return k + '_P = \\dfrac{' + N(n) + '\\cdot ' + a + ' + ' + N(m) + '\\cdot ' + b + '}{' + N(m + n) + '} = ' + N(k === 'x' ? Px() : Py()); }
    var rX = S.tex([px, 5.9], function () { return frm('x', Ax, Bx); }, { color: K.green, anchor: 'left', size: 0.9 });
    var rY = S.tex([px, 4.1], function () { return frm('y', Ay, By); }, { color: K.orange, anchor: 'left', size: 0.9 });
    var rP = S.tex([px, 2.5], function () { return 'P(' + N(Px()) + ';\\ ' + N(Py()) + ')'; }, { color: K.yellow, anchor: 'left' });
    var C = S.point([Cx, Cy], { color: K.white, label: 'C(2;7)', labelDir: [-0.3, 0.6] });
    var BC = S.segment([Bx, By], [Cx, Cy], { color: K.grey, width: 3 }), CA = S.segment([Cx, Cy], [Ax, Ay], { color: K.grey, width: 3 });
    var Mx = (Bx + Cx) / 2, My = (By + Cy) / 2, Gx = (Ax + Bx + Cx) / 3, Gy = (Ay + By + Cy) / 3;
    var M = S.point([Mx, My], { color: K.pink, label: 'M', labelDir: [0.4, 0.4] });
    var G = S.point([Gx, Gy], { color: K.yellow, r: 6, label: 'G', labelDir: [0.4, -0.5] });
    var AM = S.segment(A, M, { color: K.pink, width: 3 });
    var rG1 = S.tex([px, 6.2], 'x_G = \\dfrac{0 + 9 + 2}{3} = ' + N(Gx), { color: K.yellow, anchor: 'left', size: 0.9 });
    var rG2 = S.tex([px, 4.4], 'y_G = \\dfrac{0 + 6 + 7}{3} = ' + N(Gy), { color: K.yellow, anchor: 'left', size: 0.9 });
    var rG3 = S.tex([px, 2.7], 'AG : GM = 2 : 1', { color: K.pink, anchor: 'left' });
    var fin = S.tex([px, 1.0], 'P = \\left(\\dfrac{n x_A + m x_B}{m+n};\\ \\dfrac{n y_A + m y_B}{m+n}\\right)', { color: K.white, anchor: 'left', size: 0.8 });

    S.step('Hai làng $A(0;0)$ và $B(9;6)$ nối bằng một con đường thẳng. Ta muốn đặt trạm xe buýt $P$ trên đường sao cho $AP$ dài gấp đôi $PB$.',
      [S.create(A), S.create(B, { delay: 0.3 }), S.create(AB, { delay: 0.8, dur: 1.3 })]);
    S.step('$AP : PB = 2 : 1$ nghĩa là chia đường thành $2 + 1 = 3$ phần bằng nhau. Mỗi phần ứng với độ dời $\\left(\\frac{9}{3}; \\frac{6}{3}\\right) = (3;2)$.',
      [S.create([D1, D2], { delay: 0.2 }), S.create(stepV, { delay: 0.8 }), S.write(stepL, { delay: 1.6 })]);
    S.step('Trạm $P$ nằm ở cuối phần thứ hai tính từ $A$: đi hai phần xanh lá, còn lại một phần cam.',
      [S.create(P), S.create(AP, { delay: 0.5 }), S.create(PB, { delay: 1.2 }), S.write(rR, { delay: 1.6 }), S.fadeOut(stepV, { delay: 0.1 }), S.fadeOut(stepL, { delay: 0.1 })]);
    S.step('Chiếu $P$ xuống hai trục: mỗi tọa độ cũng đi được đúng $\\frac{2}{3}$ quãng đường. Trọng số "bắt chéo": $A$ nhân với $n$, $B$ nhân với $m$.',
      [S.create([projX, projY]), S.write(rX, { delay: 0.8 }), S.write(rY, { delay: 1.6 }), S.write(rP, { delay: 2.4 })], { wait: 0.8 });
    S.step('Cho $P$ trượt: tỉ số $1:1$ là trung điểm, rồi $1:2$, rồi $3:1$. Công thức luôn đúng, và $P$ càng gần đầu mút nào thì tỉ số càng lệch về phía đó.',
      [S.set(t, { v: 0.5 }, { dur: 1.6 }), S.set(t, { v: 1 / 3 }, { dur: 1.6, delay: 3.4 }), S.set(t, { v: 0.75 }, { dur: 1.6, delay: 6.8 })], { wait: 1.5 });
    S.step('Áp dụng cho tam giác $ABC$: trọng tâm $G$ nằm trên trung tuyến $AM$ và chia nó theo tỉ số $AG : GM = 2 : 1$.',
      [S.fadeOut([P, AP, PB, projX, projY, D1, D2, rR, rX, rY, rP]), S.create(C, { delay: 0.6 }), S.create([BC, CA], { delay: 0.9 }), S.create(M, { delay: 1.6 }), S.create(AM, { delay: 1.9 }), S.create(G, { delay: 2.6 }), S.write(rG3, { delay: 2.8 })], { wait: 0.6 });
    S.step('Dùng công thức điểm chia, $G$ có tọa độ bằng <b>trung bình cộng</b> ba đỉnh.',
      [S.write(rG1), S.write(rG2, { delay: 0.8 }), S.indicate(G, { delay: 1.2 })]);
    S.step('<b>Tổng kết:</b> $P$ chia $AB$ theo tỉ số $m : n$ thì $P$ là trung bình có trọng số của $A$ và $B$ (trọng số bắt chéo).',
      [S.write(fin, { dur: 1.8 }), S.indicate(fin, { delay: 1.8 })], { wait: 1.2 });
  }
});
