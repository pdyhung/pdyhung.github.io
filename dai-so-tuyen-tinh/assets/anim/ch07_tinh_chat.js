/* Hoạt hình ch07 bài 3: AB khác BA; nhưng kết hợp và đơn vị thì luôn đúng. */
GeoAnim.register('ch07_tinh_chat', {
  bbox: [-8, 4.8, 8, -5.2],
  build: function (S, K) {
    var A = [[0, -1], [1, 0]], B = [[2, 0], [0, 1]], I = [[1, 0], [0, 1]];
    var F = [[0, 0], [0, 2], [1.4, 2], [1.4, 1.6], [0.4, 1.6], [0.4, 1.2], [1.1, 1.2], [1.1, 0.8], [0.4, 0.8], [0.4, 0]];
    function mm(P, Q) { return LA.num(LA.mm(P, Q)); }
    function lerp(P, Q, t) { return P.map(function (r, i) { return r.map(function (a, j) { return a + t * (Q[i][j] - a); }); }); }
    var u = S.value(0), v = S.value(0);
    function panel(cx, first, second, color) {
      function M() { return v.s.v > 0 ? lerp(first, mm(second, first), v.s.v) : lerp(I, first, u.s.v); }
      var ax = [S.segment([cx - 3.6, 0], [cx + 3.6, 0], { color: K.grey, width: 1 }), S.segment([cx, -2], [cx, 3.2], { color: K.grey, width: 1 })];
      var ghost = S.polygon(F.map(function (p) { return [cx + p[0], p[1]]; }), { color: K.grey, width: 1.5, dash: 5 });
      var f = S.polygon(function () { var m = M(); return F.map(function (p) { return [cx + m[0][0] * p[0] + m[0][1] * p[1], m[1][0] * p[0] + m[1][1] * p[1]]; }); }, { color: color, fill: color, fillOpacity: 0.35 });
      return [ax, ghost, f];
    }
    var L = panel(-3.6, B, A, K.green), Rp = panel(4, A, B, K.orange);
    var hA = S.tex([-4, 4.2], 'AB:\\;\\text{giãn rồi quay}', { color: K.green }), hB = S.tex([4, 4.2], 'BA:\\;\\text{quay rồi giãn}', { color: K.orange });
    var tA = S.tex([-4, -2.7], 'AB=' + LA.texM(mm(A, B)), { color: K.green }), tB = S.tex([4, -2.7], 'BA=' + LA.texM(mm(B, A)), { color: K.orange });
    var ne = S.tex([0, -2.7], '\\ne', { color: K.yellow, size: 1.6 });
    var as = S.tex([0, -3.9], '(AB)C=A(BC)\\qquad A(B+C)=AB+AC', { color: K.yellow, size: 0.95 });
    var id = S.tex([0, -4.7], 'AI=IA=A', { color: K.teal, size: 1 });

    S.step('$A$ quay $90^\\circ$, $B$ giãn ngang gấp đôi. Hai bên cùng xuất phát từ một chữ F.', [S.create([L[0], Rp[0]]), S.create([L[1], Rp[1]], { delay: 0.5 }), S.fadeIn([L[2], Rp[2]], { delay: 1 }), S.write(hA, { delay: 1 }), S.write(hB, { delay: 1.4 })]);
    S.step('Bước một: bên trái giãn ($B$) trước; bên phải quay ($A$) trước.', [S.set(u, { v: 1 }, { dur: 2 })], { wait: 0.6 });
    S.step('Bước hai: bên trái quay tiếp; bên phải giãn tiếp.', [S.set(v, { v: 1 }, { dur: 2 })], { wait: 0.6 });
    S.step('Hai kết quả khác nhau: phép nhân ma trận <b>không giao hoán</b>, $AB\\ne BA$.', [S.write(tA), S.write(tB, { delay: 0.5 }), S.write(ne, { delay: 1.2 })]);
    S.step('Nhưng nhóm thế nào cũng được (<b>kết hợp</b>) và được phép khai triển ngoặc (<b>phân phối</b>), miễn giữ đúng thứ tự.', [S.write(as)], { wait: 1 });
    S.step('Ma trận đơn vị $I$ là phép "đứng yên", đóng vai trò của số $1$.', [S.write(id), S.indicate(id, { delay: 1 })], { wait: 1 });
  }
});
