/* Hoạt hình ch07 bài 2: làm B rồi A trên lưới, đọc cột của AB, rồi quy tắc dòng nhân cột. */
GeoAnim.register('ch07_hop_thanh', {
  bbox: [-4.6, 4.3, 11.2, -4.3],
  build: function (S, K) {
    var A = [[0, -1], [1, 0]], B = [[1, 1], [0, 1]], I = [[1, 0], [0, 1]], AB = [[0, -1], [1, 1]];
    var p = S.value(0), q = S.value(0);
    function lerp(P, Q, t) { return P.map(function (r, i) { return r.map(function (a, j) { return a + t * (Q[i][j] - a); }); }); }
    function M() { return q.s.v > 0 ? lerp(B, AB, q.s.v) : lerp(I, B, p.s.v); }
    function im(x, y) { var m = M(); return [m[0][0] * x + m[0][1] * y, m[1][0] * x + m[1][1] * y]; }
    var bg = [], grid = [];
    for (var k = -2; k <= 2; k++) {
      bg.push(S.segment([k, -2], [k, 2], { color: K.grey, width: 1 }), S.segment([-2, k], [2, k], { color: K.grey, width: 1 }));
      (function (k) {
        grid.push(S.segment(function () { return im(k, -2); }, function () { return im(k, 2); }, { color: K.teal, width: k ? 1.5 : 2.5 }));
        grid.push(S.segment(function () { return im(-2, k); }, function () { return im(2, k); }, { color: K.teal, width: k ? 1.5 : 2.5 }));
      })(k);
    }
    var sq = S.polygon(function () { return [im(0, 0), im(1, 0), im(1, 1), im(0, 1)]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var e1 = S.arrow([0, 0], function () { return im(1, 0); }, { color: K.blue, width: 6 });
    var e2 = S.arrow([0, 0], function () { return im(0, 1); }, { color: K.orange, width: 6 });
    var t0 = S.tex([7.6, 3.6], '{\\color{#6aa8ff}\\vec e_1},\\;{\\color{#ff9b4a}\\vec e_2}', { size: 1 });
    var tB = [S.tex([6, 2.2], 'B=' + LA.texM(B), { size: 0.95 }), S.tex([9.3, 2.2], 'A=' + LA.texM(A), { size: 0.95 })];
    var t1 = S.tex([7.6, 0.6], 'B\\vec e_1=' + LA.texV([1, 0]) + ',\\;B\\vec e_2=' + LA.texV([1, 1]), { size: 0.9 });
    var t2 = S.tex([7.6, -1], 'A(B\\vec e_1)=' + LA.texV([0, 1]) + ',\\;A(B\\vec e_2)=' + LA.texV([-1, 1]), { size: 0.9 });
    var t3 = S.tex([7.6, -2.8], 'AB=\\left[\\begin{array}{rr}{\\color{#6aa8ff}0}&{\\color{#ff9b4a}-1}\\\\{\\color{#6aa8ff}1}&{\\color{#ff9b4a}1}\\end{array}\\right]', { size: 1.1 });
    var r1 = S.tex([7.6, 0.4], '(AB)_{12}=\\underbrace{[\\,0\\;\\;{-1}\\,]}_{\\text{dòng 1 của }A}\\underbrace{' + LA.texV([1, 1]) + '}_{\\text{cột 2 của }B}', { size: 0.95 });
    var r2 = S.tex([7.6, -1.4], '=0\\cdot1+(-1)\\cdot1=-1', { color: K.yellow, size: 1.05 });

    S.step('Lưới ban đầu với hai vectơ cơ sở $\\vec e_1$, $\\vec e_2$. Ta sẽ làm $B$ trước, rồi $A$.', [S.create(bg), S.create(grid, { delay: 0.3 }), S.fadeIn(sq, { delay: 1 }), S.create([e1, e2], { delay: 1 }), S.write(t0, { delay: 1 }), S.write(tB[0], { delay: 1.4 }), S.write(tB[1], { delay: 1.7 })]);
    S.step('Phép thứ nhất: $B$ <b>trượt ngang</b> cả mặt phẳng.', [S.set(p, { v: 1 }, { dur: 2.2 }), S.write(t1, { delay: 1.8 })], { wait: 0.6 });
    S.step('Phép thứ hai: $A$ <b>quay $90^\\circ$</b> những gì $B$ vừa tạo ra.', [S.set(q, { v: 1 }, { dur: 2.2 }), S.write(t2, { delay: 1.8 })], { wait: 0.6 });
    S.step('Gộp hai phép thành một. Vị trí cuối của $\\vec e_1$, $\\vec e_2$ là hai <b>cột</b> của ma trận tích $AB$.', [S.write(t3), S.indicate(e1, { delay: 1 }), S.indicate(e2, { delay: 1.8 })]);
    S.step('Muốn tính riêng một ô: lấy <b>dòng</b> của $A$ nhân với <b>cột</b> của $B$.', [S.fadeOut([t1, t2], { dur: 0.6 }), S.write(r1, { delay: 0.7 }), S.write(r2, { delay: 2.2 })]);
    S.step('Viết $AB$ nhưng thực hiện từ phải sang trái: $B$ trước, $A$ sau, vì $(AB)\\vec x=A(B\\vec x)$.', [S.indicate(t3), S.indicate(sq, { delay: 0.8 })], { wait: 1 });
  }
});
