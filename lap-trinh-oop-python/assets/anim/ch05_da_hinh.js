// Hoạt hình ch05: cùng một lời gọi, mỗi đối tượng làm theo cách của mình.
GeoAnim.register('ch05_da_hinh', {
  bbox: [-7.6, 4.2, 7.6, -4.2],
  build: function (S, K) {
    function box(x, y, w, h, c, o) { return S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, width: 3, fill: c, fillOpacity: o == null ? 0.15 : o }); }
    var m = box(0, 3, 6.4, 1.2, K.yellow), mt = S.text([0, 3], 'con_vat.keu()', { color: K.yellow });
    var d = [[-5, 'Cho', '“Gâu gâu”', K.orange], [0, 'Meo', '“Meo meo”', K.blue], [5, 'Vit', '“Quạc quạc”', K.green]].map(function (x) { return { a: S.arrow([x[0] * 0.4, 2.3], [x[0], 0.6], { color: K.grey }), b: box(x[0], -0.4, 3.6, 1.8, x[3]), t: S.text([x[0], -0.1], '<b>' + x[1] + '</b>', { color: x[3] }), k: S.text([x[0], -0.8], 'có keu() riêng', { color: K.white }), s: S.text([x[0], -2.4], x[2], { color: x[3] }) }; });
    S.step('Vòng lặp chỉ biết một câu: con_vat.keu(). Nó không hỏi đó là con gì.', [S.create(m), S.write(mt, { delay: 0.4 })]);
    S.step('Ba đối tượng thuộc ba lớp khác nhau, nhưng đều <b>biết</b> keu().', [S.create(d.map(function (x) { return x.b; })), S.write(d.map(function (x) { return [x.t, x.k]; }).flat(), { delay: 0.5 })]);
    S.step('Cùng lời gọi đó, mỗi đối tượng trả lời theo cách của lớp mình. Đó là <b>đa hình</b>.', [S.lag(S.create(d.map(function (x) { return x.a; })), 0.7), S.lag(S.write(d.map(function (x) { return x.s; })), 0.7, 0.6)]);
    S.step('Thêm lớp Bo có keu()? Vòng lặp vẫn chạy, <b>không phải sửa một dòng nào</b>.', [S.indicate(m), S.indicate(mt)], { wait: 1.5 });
  }
});
