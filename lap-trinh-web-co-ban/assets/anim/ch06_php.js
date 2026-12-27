// Hoạt hình ch06: PHP chạy ở máy chủ, trình duyệt chỉ nhận HTML.
GeoAnim.register('ch06_php', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    function hop(x, y, w, h, c, t, s) { var b = S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, width: 3, fill: c, fillOpacity: 0.13 }); return { b: b, t: [S.text([x, y + h / 2 - 0.6], '<b>' + t + '</b>', { color: c })].concat((s || []).map(function (z, i) { return S.text([x, y + h / 2 - 1.4 - i * 0.75], z, { color: K.white, size: 0.85 }); })) }; }
    function hien(o, d) { return [S.create(o.b, { delay: d || 0 }), S.write(o.t, { delay: (d || 0) + 0.5 })]; }
    function mt(a, b, c) { return S.arrow(a, b, { color: c, width: 3 }); }
    function chu(x, y, t, c) { return S.text([x, y], t, { color: c, size: 0.85 }); }
    var A = hop(-5, 0.4, 4.2, 5, K.blue, 'Trình duyệt', []), B = hop(4.4, 0.4, 5.6, 5, K.orange, 'Máy chủ', ['index.php:', '&lt;p&gt;2 + 3 =', '&lt;?php echo 2 + 3; ?&gt;', '&lt;/p&gt;']);
    var a1 = mt([-2.7, 1.8], [1.4, 1.8], K.yellow), t1 = chu(-0.6, 2.4, 'Cho tôi index.php', K.yellow), kq = chu(4.4, -1.6, 'PHP chạy: in ra 5', K.pink), a2 = mt([1.4, -0.5], [-2.7, -0.5], K.green), t2 = chu(-0.65, 0.1, '&lt;p&gt;2 + 3 = 5&lt;/p&gt;', K.green), v = chu(-5, 0.6, '2 + 3 = 5', K.white), n = chu(0, -3.3, 'Xem nguồn trang: không thấy dòng PHP nào', K.yellow);
    S.step('Tệp <b>index.php</b> trên máy chủ có HTML xen với mã PHP.', hien(A).concat(hien(B, 0.6)));
    S.step('Trình duyệt yêu cầu tệp, giống hệt khi xin tệp HTML.', [S.create(a1), S.write(t1, { delay: 0.4 })]);
    S.step('Máy chủ thấy đuôi .php nên <b>chạy mã trước</b>, thay đoạn PHP bằng thứ nó in ra.', [S.indicate(B.t[3]), S.write(kq, { delay: 0.8 })]);
    S.step('Thứ gửi về chỉ là HTML thuần.', [S.create(a2), S.write(t2, { delay: 0.4 })]);
    S.step('Người xem thấy kết quả, không bao giờ thấy mã PHP của bạn.', [S.write(v), S.write(n, { delay: 0.6 })], { wait: 1.5 });
  }
});
