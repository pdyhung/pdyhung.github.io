// Hoạt hình ch03: tên miền → DNS → IP → máy chủ.
GeoAnim.register('ch03_dns', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    function hop(x, y, w, h, c, t, s) { var b = S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, width: 3, fill: c, fillOpacity: 0.13 }); return { b: b, t: [S.text([x, y + h / 2 - 0.6], '<b>' + t + '</b>', { color: c })].concat((s || []).map(function (z, i) { return S.text([x, y + h / 2 - 1.4 - i * 0.75], z, { color: K.white, size: 0.85 }); })) }; }
    function hien(o, d) { return [S.create(o.b, { delay: d || 0 }), S.write(o.t, { delay: (d || 0) + 0.5 })]; }
    function mt(a, b, c) { return S.arrow(a, b, { color: c, width: 3 }); }
    function chu(x, y, t, c) { return S.text([x, y], t, { color: c, size: 0.85 }); }
    var A = hop(-5, 0, 4, 3, K.blue, 'Trình duyệt', ['minhan.vn']), D = hop(2.5, 2.6, 5.4, 2.8, K.yellow, 'DNS', ['minhan.vn → 185.199.108.153']), G = hop(3.6, -2.4, 5, 2.8, K.orange, 'GitHub Pages', ['185.199.108.153']);
    var a1 = mt([-2.9, 1], [-0.4, 2.7], K.yellow), t1 = chu(-3, 2.5, 'IP là gì?', K.yellow), a2 = mt([-0.4, 1.7], [-2.9, 0.1], K.green), t2 = chu(-0.2, 0.6, '185.199.108.153', K.green);
    var a3 = mt([-2.9, -0.7], [0.9, -2.1], K.blue), t3 = chu(0.1, -0.7, 'Cho trang minhan.vn', K.blue), a4 = mt([0.9, -3], [-2.9, -1.4], K.green), t4 = chu(-2, -3, 'index.html', K.green);
    S.step('Bạn gõ <b>minhan.vn</b>. Máy tính chỉ tìm nhau bằng địa chỉ IP, nên trước hết phải đổi tên thành số.', hien(A));
    S.step('Trình duyệt hỏi <b>DNS</b>, cuốn danh bạ của Internet. Bản ghi A bạn đã thêm nằm ở đây.', hien(D).concat([S.create(a1, { delay: 1 }), S.write(t1, { delay: 1.3 })]));
    S.step('DNS trả lời bằng địa chỉ IP. Kết quả được nhớ tạm một thời gian, nên đổi bản ghi phải chờ.', [S.create(a2), S.write(t2, { delay: 0.4 })]);
    S.step('Trình duyệt đến đúng địa chỉ đó và nói rõ mình cần trang của <b>minhan.vn</b>.', hien(G).concat([S.create(a3, { delay: 1 }), S.write(t3, { delay: 1.3 })]));
    S.step('GitHub tìm kho đã khai báo Custom domain trùng tên và gửi trang về.', [S.create(a4), S.write(t4, { delay: 0.4 })], { wait: 1.5 });
  }
});
