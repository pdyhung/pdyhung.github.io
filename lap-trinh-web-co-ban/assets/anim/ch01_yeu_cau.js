// Hoạt hình ch01: trình duyệt hỏi, máy chủ trả tệp.
GeoAnim.register('ch01_yeu_cau', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    function hop(x, y, w, h, c, t, s) { var b = S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, width: 3, fill: c, fillOpacity: 0.13 }); return { b: b, t: [S.text([x, y + h / 2 - 0.6], '<b>' + t + '</b>', { color: c })].concat((s || []).map(function (z, i) { return S.text([x, y + h / 2 - 1.4 - i * 0.75], z, { color: K.white, size: 0.85 }); })) }; }
    function hien(o, d) { return [S.create(o.b, { delay: d || 0 }), S.write(o.t, { delay: (d || 0) + 0.5 })]; }
    function mt(a, b, c) { return S.arrow(a, b, { color: c, width: 3 }); }
    function chu(x, y, t, c) { return S.text([x, y], t, { color: c, size: 0.85 }); }
    var A = hop(-5, 0.5, 4.2, 4.6, K.blue, 'Trình duyệt', ['trên máy bạn']), B = hop(5, 0.5, 4.2, 4.6, K.orange, 'Máy chủ', ['index.html', 'style.css', 'anh.jpg']);
    var a1 = mt([-2.7, 2], [2.7, 2], K.yellow), t1 = chu(0, 2.6, 'Cho tôi index.html', K.yellow), a2 = mt([2.7, 0.9], [-2.7, 0.9], K.green), t2 = chu(0, 0.35, 'Đây, mã HTML', K.green);
    var a3 = mt([-2.7, -0.6], [2.7, -0.6], K.yellow), t3 = chu(0, -1.05, 'Cho thêm style.css, anh.jpg', K.yellow), a4 = mt([2.7, -1.6], [-2.7, -1.6], K.green), v = chu(-5, -0.4, 'dựng trang ✔', K.green), k = chu(0, -3.2, 'HTML: nội dung · CSS: kiểu dáng · JS: hành vi', K.white);
    S.step('Trang web là các <b>tệp</b> nằm trên một máy luôn nối mạng, gọi là <b>máy chủ</b>. Trên máy bạn là <b>trình duyệt</b>.', hien(A).concat(hien(B, 0.8)));
    S.step('Bạn gõ địa chỉ. Trình duyệt gửi một <b>yêu cầu</b>: cho tôi tệp index.html.', [S.create(a1), S.write(t1, { delay: 0.4 })]);
    S.step('Máy chủ gửi tệp về. Đó chỉ là chữ, chưa phải hình ảnh trang web.', [S.create(a2), S.write(t2, { delay: 0.4 })]);
    S.step('Đọc HTML, trình duyệt thấy cần thêm CSS và ảnh nên hỏi tiếp.', [S.create(a3), S.write(t3, { delay: 0.4 }), S.create(a4, { delay: 1.4 })]);
    S.step('Đủ nguyên liệu, trình duyệt <b>dựng</b> trang và vẽ ra màn hình.', [S.write(v), S.write(k, { delay: 0.6 })], { wait: 1.5 });
  }
});
