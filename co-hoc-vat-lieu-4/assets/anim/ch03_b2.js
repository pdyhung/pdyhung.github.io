// Hoạt hình ch03 bài 2: tải tam giác dừng giữa dầm = dốc tới cuối − dốc − tải đều (cộng tác dụng các số hạng hàm gián đoạn).
GeoAnim.register('ch03_b2', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var x0 = -6, x1 = -2, x2 = 1, x3 = 6, yb = 0, k = 0.9;   // dốc bắt đầu tại x1, dừng tại x2; đỉnh = (x2 − x1)·k
    var beam = S.polygon([[x0, yb], [x3, yb], [x3, yb - 0.35], [x0, yb - 0.35]], { color: K.white, width: 2, fill: K.grey, fillOpacity: 0.25 });
    var h = (x2 - x1) * k, H = (x3 - x1) * k;
    var tri = S.polygon([[x1, yb], [x2, yb + h], [x2, yb]], { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.3 });
    var big = S.polygon([[x1, yb], [x3, yb + H], [x3, yb]], { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.2 });
    var neg1 = S.polygon([[x2, yb + h], [x3, yb + H], [x3, yb + h]], { color: K.red, width: 3, fill: K.red, fillOpacity: 0.25 });
    var neg2 = S.polygon([[x2, yb], [x2, yb + h], [x3, yb + h], [x3, yb]], { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.25 });
    var t0 = S.text([x1 + 1.3, yb + 3.6], 'Tải thật: dốc từ a tới b rồi dừng', { color: K.blue });
    var ta = S.tex([x1, yb - 0.8], 'a', { color: K.white }), tb = S.tex([x2, yb - 0.8], 'b', { color: K.white });
    var e1 = S.tex([0, -2.0], '-\\frac{w_0}{(b-a)}\\frac{\\langle x-a\\rangle^3}{3!}', { color: K.blue, size: 1.05 });
    var e2 = S.tex([0, -3.0], '+\\frac{w_0}{(b-a)}\\frac{\\langle x-b\\rangle^3}{3!}', { color: K.red, size: 1.05 });
    var e3 = S.tex([0, -4.0], '+\\,w_0\\frac{\\langle x-b\\rangle^2}{2!}', { color: K.orange, size: 1.05 });
    var t1 = S.text([4.6, 4.3], 'dốc kéo dài tới cuối dầm', { color: K.blue }), t2 = S.text([4.6, 3.6], 'trừ một dốc từ b', { color: K.red }), t3 = S.text([4.6, 2.9], 'trừ một tải đều từ b', { color: K.orange });
    S.step('Một hàm gián đoạn luôn “kéo dài tới cuối dầm”. Vậy viết thế nào cho tải tam giác <b>dừng</b> ở $b$?', [S.create(beam), S.create(tri, { delay: 0.5 }), S.write([t0, ta, tb], { delay: 0.8 })]);
    S.step('Bước 1: cứ viết một tải dốc bắt đầu từ $a$, kéo dài tới cuối dầm. Số hạng này thừa một phần.', [S.fadeOut(t0), S.fadeIn(big), S.write(t1, { delay: 0.3 }), S.write(e1, { delay: 0.6 })]);
    S.step('Bước 2: trừ một tải dốc cùng độ dốc bắt đầu từ $b$ (tam giác đỏ).', [S.fadeIn(neg1), S.write(t2, { delay: 0.3 }), S.write(e2, { delay: 0.6 })]);
    S.step('Bước 3: còn thừa một dải chữ nhật cao $w_0$: trừ thêm một tải đều bắt đầu từ $b$.', [S.fadeIn(neg2), S.write(t3, { delay: 0.3 }), S.write(e3, { delay: 0.6 })]);
    S.step('Ba số hạng cộng lại đúng bằng tải thật. Dấu “+” vì trừ tải hướng xuống nghĩa là thêm mômen dương.', [S.fadeOut([big, neg1, neg2], { dur: 1.2 }), S.indicate(tri, { delay: 1 })], { wait: 1.5 });
  }
});
