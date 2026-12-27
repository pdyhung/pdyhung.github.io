// Hoạt hình ch08: form → PHP → MySQL → chuyển hướng.
GeoAnim.register('ch08_luong', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    function hop(x, y, w, h, c, t, s) { var b = S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, width: 3, fill: c, fillOpacity: 0.13 }); return { b: b, t: [S.text([x, y + h / 2 - 0.6], '<b>' + t + '</b>', { color: c })].concat((s || []).map(function (z, i) { return S.text([x, y + h / 2 - 1.4 - i * 0.75], z, { color: K.white, size: 0.85 }); })) }; }
    function hien(o, d) { return [S.create(o.b, { delay: d || 0 }), S.write(o.t, { delay: (d || 0) + 0.5 })]; }
    function mt(a, b, c) { return S.arrow(a, b, { color: c, width: 3 }); }
    function chu(x, y, t, c) { return S.text([x, y], t, { color: c, size: 0.85 }); }
    var A = hop(-5.6, 0.6, 3.4, 4.8, K.blue, 'Trình duyệt', ['form']), P = hop(0, 0.6, 3.4, 4.8, K.orange, 'PHP', ['kiểm tra', 'prepare']), M = hop(5.6, 0.6, 3.4, 4.8, K.green, 'MySQL', ['hoc_sinh']);
    var a1 = mt([-3.8, 2], [-1.8, 2], K.yellow), t1 = chu(-2.8, 2.6, 'POST', K.yellow), a2 = mt([1.8, 2], [3.8, 2], K.yellow), t2 = chu(2.8, 2.6, 'INSERT', K.yellow), a3 = mt([-1.8, 0.8], [-3.8, 0.8], K.pink), t3 = chu(-2.8, 1.3, 'Location', K.pink);
    var a4 = mt([-3.8, -0.5], [-1.8, -0.5], K.blue), t4 = chu(-2.8, -0.05, 'GET', K.blue), a5 = mt([1.8, -0.5], [3.8, -0.5], K.blue), t5 = chu(2.8, -0.05, 'SELECT', K.blue), a6 = mt([3.8, -1.3], [1.8, -1.3], K.green), t6 = chu(2.8, -1.75, 'các dòng', K.green), a7 = mt([-1.8, -1.3], [-3.8, -1.3], K.green), t7 = chu(-2.8, -1.75, 'HTML', K.green), n = chu(0, -3.3, 'Nhấn F5 chỉ lặp lại GET, không lưu trùng', K.yellow);
    S.step('Ba bên tham gia: trình duyệt, PHP và MySQL. Trình duyệt <b>không bao giờ</b> nói chuyện thẳng với MySQL.', hien(A).concat(hien(P, 0.5), hien(M, 1)));
    S.step('Bấm Lưu: form gửi dữ liệu bằng <b>POST</b>.', [S.create(a1), S.write(t1, { delay: 0.4 })]);
    S.step('PHP kiểm tra dữ liệu, rồi thêm vào bảng bằng câu lệnh chuẩn bị sẵn.', [S.indicate(P.t[1]), S.create(a2, { delay: 0.6 }), S.write(t2, { delay: 1 })]);
    S.step('Lưu xong, PHP không gửi trang mà bảo trình duyệt <b>chuyển hướng</b>.', [S.create(a3), S.write(t3, { delay: 0.4 })]);
    S.step('Trình duyệt mở trang danh sách bằng GET. PHP hỏi MySQL và nhận về các dòng.', [S.create(a4), S.write(t4, { delay: 0.3 }), S.create(a5, { delay: 0.9 }), S.write(t5, { delay: 1.2 }), S.create(a6, { delay: 1.8 }), S.write(t6, { delay: 2.1 })]);
    S.step('PHP dựng HTML gửi về, trong đó đã có dòng vừa thêm.', [S.create(a7), S.write(t7, { delay: 0.4 }), S.write(n, { delay: 1 })], { wait: 1.5 });
  }
});
