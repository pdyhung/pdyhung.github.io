/* ch03_tao_loi.js — Replace selection, Reload, Lock. */
GeoAnim.register('ch03_tao_loi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function sq(x, y, o) { return S.polygon([[x, y], [x + 2, y], [x + 2, y + 2], [x, y + 2]], o); }
    var a = sq(-6, -1, { color: K.white, fill: K.teal, fillOpacity: 0.35, width: 3 });
    var edge = S.segment([-4, -1], [-4, 1], { color: K.red, width: 7 });
    var miss = S.text([-5, 1.8], 'sót một phần', { color: K.red, size: 0.85 });
    var chk = S.text([2, 1], '☐ Replace selection with component', { color: K.yellow });
    var chk2 = S.text([2, 1], '☑ Replace selection with component', { color: K.green });
    var box = S.polygon([[-6.15, -1.15], [-3.85, -1.15], [-3.85, 1.15], [-6.15, 1.15]], { color: K.blue, width: 4 });
    var list = S.text([2, -0.6], 'Components ▸ In Model: có định nghĩa', { color: K.muted, size: 0.85 });
    var ids = [0, 1, 2].map(function (i) { return sq(-6 + i * 3.4, -4.4, { color: K.white, fill: K.blue, fillOpacity: 0.55, width: 2 }); });
    var nw = [0, 1, 2].map(function (i) { return S.circle([-5 + i * 3.4, -3.4], 1.1, { color: K.white, fill: K.orange, fillOpacity: 0.75, width: 2 }); });
    var lock = S.polygon([[0.7, -4.5], [3.1, -4.5], [3.1, -2.3], [0.7, -2.3]], { color: K.red, width: 6 });
    var cap = S.text([0, 4.2], 'Tạo component', { color: K.white });
    var cap2 = S.text([0, 4.2], 'Reload: thay mọi bản cùng lúc', { color: K.orange });
    var cap3 = S.text([0, 4.2], 'Lock: khung đỏ, không sửa được', { color: K.red });
    S.step('Quét chọn thiếu một mặt rồi bấm G. Ô “Replace selection” <b>không</b> tự tích.', [S.create(a), S.create(edge, { delay: 0.8 }), S.write(miss, { delay: 1 }), S.write(chk, { delay: 1.2 }), S.write(cap)]);
    S.step('Create: định nghĩa vào khay Components, nhưng khối trong mô hình vẫn là hình rời.', [S.write(list)]);
    S.step('Cách đúng: nhấp 3 lần chọn đủ, thấy ô tự tích, rồi Create. Khối thành component.', [S.fadeOut([edge, miss, chk, list], { dur: 0.3 }), S.write(chk2, { delay: 0.3 }), S.create(box, { delay: 0.8 })]);
    S.step('Ba bản sao của một component cùng nằm trong mô hình.', [S.create(ids, { delay: 0.5 }), S.fadeOut([chk2, a, box], { dur: 0.4 })]);
    S.step('Chuột phải ▸ <b>Reload…</b> trỏ tới tệp .skp khác: cả ba bản đổi theo.', [S.fadeOut(cap, { dur: 0.3 }), S.write(cap2), S.fadeOut(ids, { dur: 0.6 }), S.fadeIn(nw, { delay: 0.7 })]);
    S.step('<b>Lock</b> một bản: khung đỏ, không Move, không copy, không sửa; Unlock để mở.', [S.fadeOut(cap2, { dur: 0.3 }), S.write(cap3, { delay: 0.3 }), S.create(lock, { delay: 0.5 })]);
  }
});
