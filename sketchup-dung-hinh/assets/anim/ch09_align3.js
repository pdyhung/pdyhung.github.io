/* ch09_align3.js — Thứ tự ba điểm của Align. */
GeoAnim.register('ch09_align3', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function sq(cx, c) { return S.polygon([[cx - 2, -2], [cx + 2, -2], [cx + 2, 2], [cx - 2, 2]], { color: c, fill: c, fillOpacity: 0.2, width: 3 }); }
    var s1 = sq(-4, K.orange), s2 = sq(4, K.blue);
    var src = [[-6, 2], [-2, 2], [-2, -2]], dst = [[6, 2], [2, 2], [2, -2]];
    var p = src.map(function (q, i) { return S.point(q, { color: K.orange, r: 9, label: String(i + 1), labelDir: [0.2, 0.45] }); });
    var d = dst.map(function (q, i) { return S.point(q, { color: K.blue, r: 9, label: String(i + 1), labelDir: [0.2, 0.45] }); });
    var a1 = S.arc([-4, 0], 1.2, 150, -90, { color: K.orange, width: 3 }), a2 = S.arc([4, 0], 1.2, 30, 270, { color: K.blue, width: 3 });
    var ar1 = S.arrow([-3.9, -1.2], [-4.5, -1.2], { color: K.orange, width: 4 }), ar2 = S.arrow([3.9, -1.2], [4.5, -1.2], { color: K.blue, width: 4 });
    var h1 = S.text([-4, -3], 'mặt nguồn', { color: K.orange }), h2 = S.text([4, -3], 'mặt đích', { color: K.blue });
    var n1 = S.text([-4, -3.9], 'thuận chiều kim đồng hồ', { color: K.orange, size: 0.85 }), n2 = S.text([4, -3.9], 'ngược chiều kim đồng hồ', { color: K.blue, size: 0.85 });
    var res = S.text([0, 4], 'hai mặt úp vào nhau, khối nằm ngoài', { color: K.yellow });
    S.step('Chọn khối, gọi Align (plugin), rồi bấm 3 điểm trên mặt nguồn.', [S.create(s1), S.write(h1)].concat(p.map(function (o, i) { return S.fadeIn(o, { delay: 0.6 + i * 0.7 }); })));
    S.step('Nhìn từ ngoài mặt đó, ghi nhớ chiều đi $1 \\to 2 \\to 3$.', [S.create(a1), S.create(ar1, { delay: 1 }), S.write(n1)]);
    S.step('Trên mặt đích, bấm 3 điểm tương ứng theo chiều <b>ngược lại</b> (cũng nhìn từ ngoài).', [S.create(s2), S.write(h2)].concat(d.map(function (o, i) { return S.fadeIn(o, { delay: 0.6 + i * 0.7 }); })).concat([S.create(a2, { delay: 2.6 }), S.create(ar2, { delay: 3.5 }), S.write(n2, { delay: 2.8 })]));
    S.step('Điểm cùng số chồng lên nhau, khối được úp đúng ra ngoài.', [S.write(res), S.indicate(p[0]), S.indicate(d[0])]);
    S.step('Cùng chiều thì khối bị lật vào trong: Undo và bấm lại.', [S.indicate(a2, { color: K.red })]);
  }
});
