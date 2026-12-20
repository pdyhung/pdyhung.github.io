/* Bốn chương trình của 8.6 xếp lại thành các thẻ của bản mới */
GeoAnim.register('ch01_bon_thanh_nam', {
  bbox: [-8, 4.8, 8, -4.8],
  build: function (S, K) {
    function box(x, y, w, h, c) { return S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, fill: c, fillOpacity: 0.22 }); }
    var O = [['Input', -5.7, K.blue], ['Calculations', -1.9, K.orange], ['Output', 1.9, K.green], ['Curves', 5.7, K.green]], N = [['Soil', -6.6, K.blue], ['Structures', -4, K.blue], ['Mesh', -1.4, K.blue], ['Flow', 1.2, K.blue], ['Staged', 3.8, K.orange], ['Output', 6.5, K.green]];
    var ob = [], ot = [], nb = [], nt = [];
    O.forEach(function (o) { ob.push(box(o[1], 2.4, 3.4, 1.3, o[2])); ot.push(S.text([o[1], 2.4], o[0], { color: K.white })); });
    N.forEach(function (o) { nb.push(box(o[1], -2.4, 2.35, 1.3, o[2])); nt.push(S.text([o[1], -2.4], o[0], { color: K.white, size: 0.9 })); });
    var h1 = S.text([0, 4], 'PLAXIS 8.6: bốn chương trình riêng', { size: 1.1 }), h2 = S.text([0, -4], 'Bản mới: các thẻ trong một cửa sổ', { size: 1.1 });
    function ar(a, b, c) { return S.arrow([a, 1.65], [b, -1.65], { color: c, width: 2.5 }); }
    var a1 = [ar(-6.4, -6.6, K.blue), ar(-5.8, -4, K.blue), ar(-5.3, -1.4, K.blue), ar(-4.7, 1.2, K.blue)], a2 = [ar(-1.5, 3.8, K.orange)], a3 = [ar(2.3, 6.3, K.green), ar(5.8, 6.7, K.green)];
    S.step('PLAXIS 8.6 gồm <b>bốn chương trình</b>. Bạn đi lần lượt từ trái sang phải.', [S.write(h1), S.lag(S.create(ob, { dur: 0.7 }), 0.3), S.lag(S.write(ot), 0.3, 0.4)]);
    S.step('<b>Input</b> để vẽ và khai báo; <b>Calculations</b> để lập các giai đoạn và tính.', [S.indicate(ob[0]), S.indicate(ob[1], { delay: 1 })]);
    S.step('<b>Output</b> để xem kết quả; <b>Curves</b> để vẽ đường cong theo bước tính.', [S.indicate(ob[2]), S.indicate(ob[3], { delay: 1 })]);
    S.step('Bản mới gom phần nhập và tính vào một cửa sổ có <b>năm thẻ</b>, kèm chương trình Output.', [S.write(h2), S.lag(S.create(nb, { dur: 0.6 }), 0.2), S.lag(S.write(nt), 0.2, 0.3)]);
    S.step('Phần Input cũ tách thành bốn thẻ: <b>Soil, Structures, Mesh, Flow conditions</b>.', [S.lag(S.create(a1, { dur: 0.7 }), 0.25)]);
    S.step('Calculations cũ thành thẻ <b>Staged construction</b>; Curves nhập vào <b>Output</b>.', [S.create(a2), S.lag(S.create(a3), 0.3, 0.7)]);
    S.step('Giao diện đổi, <b>trình tự suy nghĩ không đổi</b>: đất → kết cấu → lưới → nước → giai đoạn → kết quả.', [S.lag(S.indicate(nb, { dur: 0.6 }), 0.45)], { wait: 1 });
  }
});
