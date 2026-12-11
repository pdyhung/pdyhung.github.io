/* Hoạt hình ch03 bài 2: trường hướng của y' = x − y và đường cong nghiệm qua (0; 1) */
GeoAnim.register('ch03_truong_huong', {
  bbox: [-5, 4.5, 5, -3.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (x, y) { return x - y; };
    var exact = function (x) { return x - 1 + 2 * Math.exp(-x); };
    var seg = function (x, y, col) { var m = f(x, y), d = 0.3 / Math.sqrt(1 + m * m); return S.segment([x - d, y - m * d], [x + d, y + m * d], { color: col || K.muted, width: 2.5 }); };
    var eq = S.tex([-4.8, 3.8], "y' = x - y", { color: K.yellow, size: 1.2, anchor: 'left' });
    var A1 = S.point([1, 2], { color: K.orange, r: 5, label: '(1;\\,2)', labelDir: [0.1, 0.45] });
    var s1 = seg(1, 2, K.orange), t1 = S.tex([-4.8, 2.7], "f(1; 2) = 1 - 2 = -1", { color: K.orange, size: 0.95, anchor: 'left' });
    var A2 = S.point([2, 0], { color: K.green, r: 5, label: '(2;\\,0)', labelDir: [0.1, 0.45] });
    var s2 = seg(2, 0, K.green), t2 = S.tex([-4.8, 1.7], "f(2; 0) = 2 - 0 = 2", { color: K.green, size: 0.95, anchor: 'left' });
    var all = [], i, j;
    for (i = -4; i <= 4; i++) for (j = -3; j <= 3; j++) if (!((i === 1 && j === 2) || (i === 2 && j === 0))) all.push(seg(i, j));
    var P0 = S.point([0, 1], { color: K.yellow, r: 6, label: 'A', labelDir: [-0.4, 0.4] });
    var cur = S.graph(exact, -1.1, 4.8, { color: K.yellow, width: 4 });
    var tx = S.tex([-4.8, 2.7], "y(0) = 1", { color: K.yellow, size: 1.0, anchor: 'left' });
    S.step("Phương trình $y' = x - y$ cho biết <b>độ dốc</b> của nghiệm tại mỗi điểm $(x;\\,y)$, dù ta chưa biết nghiệm.", [S.write(eq)]);
    S.step("Tại $(1;\\,2)$: độ dốc $= 1 - 2 = -1$. Vẽ một đoạn thẳng ngắn có độ dốc đó.", [S.show(A1), S.create(s1), S.write(t1, { delay: 0.5 })]);
    S.step("Tại $(2;\\,0)$: độ dốc $= 2 - 0 = 2$, đoạn thẳng dốc lên.", [S.show(A2), S.create(s2), S.write(t2, { delay: 0.5 })]);
    S.step("Lặp lại ở mọi điểm của một lưới: ta được <b>trường hướng</b> (direction field).", [S.fadeOut([t1, t2]), S.lag(all.map(function (o) { return S.create(o, { dur: 0.4 }); }), 0.03)]);
    S.step("Chọn điều kiện đầu $y(0) = 1$, tức điểm $A(0;\\,1)$ nằm trên đường cong nghiệm.", [S.show(P0), S.write(tx)]);
    S.step("Từ $A$, đi theo các đoạn thẳng ở mỗi điểm: đường cong luôn <b>tiếp xúc</b> với trường hướng. Đó là đồ thị nghiệm riêng.", [S.create(cur, { dur: 3.5 })]);
    S.step("Kết luận: có thể đọc hình dạng của nghiệm (tăng, giảm, tiến về đường nào) từ trường hướng mà không cần giải phương trình.", [S.indicate(cur, { dur: 1.2 })], { wait: 1 });
  }
});
