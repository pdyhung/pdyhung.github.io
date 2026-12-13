/* Hoạt hình ch24: ch24_tinh_chat_nhan_ma_tran */
(function () {
GeoAnim.register('ch24_tinh_chat_nhan_ma_tran', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  function cpos(Mt, i, j) { return [Mt.cx + (j - (Mt.n - 1) / 2) * Mt.dx, Mt.cy + ((Mt.m - 1) / 2 - i) * Mt.dy]; }
  function mat(cx, cy, M, color, o) {
    o = o || {};
    var Mt = { cx: cx, cy: cy, m: M.length, n: M[0].length, dx: o.dx || 1.5, dy: o.dy || 1.1, cells: [], all: [] };
    var size = o.size || 1.1, hx = Mt.n * Mt.dx / 2, hy = Mt.m * Mt.dy / 2, i, j;
    for (i = 0; i < Mt.m; i++) { Mt.cells.push([]); for (j = 0; j < Mt.n; j++) { var t = S.tex(cpos(Mt, i, j), String(M[i][j]), { color: color, size: size }); Mt.cells[i].push(t); Mt.all.push(t); } }
    Mt.L = S.polyline([[cx - hx + 0.22, cy + hy], [cx - hx, cy + hy], [cx - hx, cy - hy], [cx - hx + 0.22, cy - hy]], { color: K.white, width: 3 });
    Mt.R = S.polyline([[cx + hx - 0.22, cy + hy], [cx + hx, cy + hy], [cx + hx, cy - hy], [cx + hx - 0.22, cy - hy]], { color: K.white, width: 3 });
    Mt.br = [Mt.L, Mt.R]; Mt.hx = hx; Mt.hy = hy;
    return Mt;
  }
  function box(x0, y0, x1, y1, color, op) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: color, fill: color, fillOpacity: op || 0.2, width: 2 }); }
  function rowBox(Mt, i, color) { var y = Mt.cy + ((Mt.m - 1) / 2 - i) * Mt.dy; return box(Mt.cx - Mt.hx + 0.1, y - Mt.dy / 2 + 0.06, Mt.cx + Mt.hx - 0.1, y + Mt.dy / 2 - 0.06, color); }
  function colBox(Mt, j, color) { var x = Mt.cx + (j - (Mt.n - 1) / 2) * Mt.dx; return box(x - Mt.dx / 2 + 0.06, Mt.cy - Mt.hy + 0.05, x + Mt.dx / 2 - 0.06, Mt.cy + Mt.hy - 0.05, color); }
  function cellBox(Mt, i, j, color) { var p = cpos(Mt, i, j); return box(p[0] - Mt.dx / 2 + 0.1, p[1] - Mt.dy / 2 + 0.08, p[0] + Mt.dx / 2 - 0.1, p[1] + Mt.dy / 2 - 0.08, color, 0.3); }
  function pmx(A) { return '\\begin{pmatrix}' + A.map(function (r) { return r.join('&'); }).join('\\\\') + '\\end{pmatrix}'; }
  function mmul(A, B) { return A.map(function (r) { return B[0].map(function (_, j) { return r.reduce(function (s, v, k) { return s + v * B[k][j]; }, 0); }); }); }
  function colr(c, s) { return '\\textcolor{' + c + '}{' + s + '}'; }


    var A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]], AB = mmul(A, B), BA = mmul(B, A);
    if (JSON.stringify(AB) !== '[[19,22],[43,50]]' || JSON.stringify(BA) !== '[[23,34],[31,46]]') throw new Error('AB');
    var R = [[0, -1], [1, 0]], Sh = [[1, 1], [0, 1]], RS = mmul(R, Sh), SR = mmul(Sh, R);
    var e1 = S.tex([0, 2.6], 'AB = ' + pmx(A) + pmx(B) + ' = ' + colr(K.blue, pmx(AB)), { size: 1.1 });
    var e2 = S.tex([0, 0.2], 'BA = ' + pmx(B) + pmx(A) + ' = ' + colr(K.green, pmx(BA)), { size: 1.1 });
    var ne = S.tex([0, -2.2], 'AB \\neq BA', { color: K.red, size: 1.6 });
    /* hình học: hình chữ L qua hai phép biến đổi theo hai thứ tự */
    var L = [[0, 0], [2, 0], [2, 0.7], [0.7, 0.7], [0.7, 2], [0, 2]];
    var u1 = S.value(0), u2 = S.value(0), v1 = S.value(0), v2 = S.value(0);
    var oL = [-4.3, -1.3], oR = [4.3, -1.3], sc = 0.85;
    function rot(f, p) { var a = f * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return [c * p[0] - s * p[1], s * p[0] + c * p[1]]; }
    function shear(f, p) { return [p[0] + f * p[1], p[1]]; }
    function place(o, q) { return [o[0] + sc * q[0], o[1] + sc * q[1]]; }
    var gL = S.polygon(L.map(function (q) { return place(oL, q); }), { color: K.grey, width: 2, dash: 6 });
    var gR = S.polygon(L.map(function (q) { return place(oR, q); }), { color: K.grey, width: 2, dash: 6 });
    var pL = S.polygon(function () { return L.map(function (q) { return place(oL, rot(u2.s.v, shear(u1.s.v, q))); }); }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var pR = S.polygon(function () { return L.map(function (q) { return place(oR, shear(v2.s.v, rot(v1.s.v, q))); }); }, { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var tL = S.tex([oL[0], 3.7], 'RS:\\ \\text{trượt }S\\text{ rồi quay }R', { color: K.blue, size: 1.0 });
    var tR = S.tex([oR[0], 3.7], 'SR:\\ \\text{quay }R\\text{ rồi trượt }S', { color: K.green, size: 1.0 });
    var mL = S.tex([oL[0], -3.9], 'RS = ' + pmx(RS), { color: K.blue, size: 0.9 });
    var mR = S.tex([oR[0], -3.9], 'SR = ' + pmx(SR), { color: K.green, size: 0.9 });
    var dif = S.tex([0, -1.3], '\\neq', { color: K.red, size: 2 });
    var q1 = S.tex([0, 3.0], '(AB)C = A(BC)', { color: K.white, size: 1.3 });
    var q2 = S.tex([0, 1.6], 'A(B + C) = AB + AC', { color: K.white, size: 1.3 });
    var q3 = S.tex([0, 0.2], 'AI = IA = A,\\qquad AO = OA = O', { color: K.white, size: 1.3 });
    var q4 = S.tex([0, -1.4], 'k(AB) = (kA)B = A(kB)', { color: K.white, size: 1.3 });
    var sm1 = S.tex([0, -3.0], 'AB \\neq BA\\ \\text{(nói chung)}', { color: K.yellow, size: 1.4 });
    var sm2 = S.tex([0, -4.2], 'AB = O\\ \\not\\Rightarrow\\ A = O\\ \\text{hoặc}\\ B = O', { color: K.yellow, size: 1.2 });

    S.step('Hãy thử nhân hai ma trận $A$, $B$ theo thứ tự $AB$ (dòng nhân cột).',
      [S.write(e1, { dur: 2 })]);
    S.step('Đổi thứ tự: $BA$ cho một ma trận <b>khác hẳn</b>. Phép nhân ma trận nói chung <b>không giao hoán</b>.',
      [S.write(e2, { dur: 2 }), S.write(ne, { delay: 2.2 }), S.indicate(ne, { delay: 3 })]);
    S.step('Hình học cho thấy rõ hơn: lấy hình chữ L, một phép <b>trượt</b> $S$ và một phép <b>quay</b> $R$ $90^{\\circ}$. Hai bên sẽ làm hai thứ tự khác nhau.',
      [S.fadeOut([e1, e2, ne]), S.create([gL, gR], { delay: 0.6 }), S.fadeIn([pL, pR], { delay: 1 }), S.write([tL, tR], { delay: 1.4 })]);
    S.step('Bên trái: trượt trước, quay sau. Bên phải: quay trước, trượt sau.',
      [S.set(u1, { v: 1, dur: 1.5 }), S.set(u2, { v: 1, dur: 1.5, delay: 1.7 }), S.set(v1, { v: 1, dur: 1.5 }), S.set(v2, { v: 1, dur: 1.5, delay: 1.7 })]);
    S.step('Hai kết quả <b>khác nhau</b>: $RS \\neq SR$. Ma trận của cả hai phép đã nói điều đó.',
      [S.write([mL, mR]), S.write(dif, { delay: 0.8 }), S.indicate(dif, { delay: 1.6 })]);
    S.step('Nhưng nhiều tính chất quen thuộc vẫn đúng: kết hợp, phân phối, nhân với số, và $I$ như số $1$, $O$ như số $0$.',
      [S.fadeOut([gL, gR, pL, pR, tL, tR, mL, mR, dif]), S.lag([S.write(q1), S.write(q2), S.write(q3), S.write(q4)], 0.9, 0.6)]);
    S.step('Tổng kết: nhớ <b>thứ tự</b> khi nhân ma trận, và cẩn thận: $AB = O$ không suy ra $A = O$ hay $B = O$.',
      [S.write(sm1, { delay: 0.3 }), S.write(sm2, { delay: 1.2 }), S.indicate(sm1, { delay: 2 })]);

  }
});
})();
