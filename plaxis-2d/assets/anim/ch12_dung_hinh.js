/* Dựng mô hình nửa hố: biên, tường, mặt tiếp xúc, các cụm đất đào, thanh chống kiểu Fixed-end anchor */
GeoAnim.register('ch12_dung_hinh', {
  bbox: [-2, 2.4, 19, -13.8],
  build: function (S, K) {
    var D = window.DA1W, k = 0.25, X = function (m) { return m * k; }, y = function (z) { return -z * k; }, a = 4 * D.H, Wm = D.B / 2 + a, zD = 50, xw = X(D.B / 2), cols = [K.yellow, K.orange, K.green, K.teal, K.purple], top = 0, lay = [];
    D.layers.forEach(function (l, i) { var b = Math.min(zD, top + l.h); lay.push(S.polygon([[0, y(top)], [X(Wm), y(top)], [X(Wm), y(b)], [0, y(b)]], { color: cols[i], fill: cols[i], fillOpacity: 0.16, width: 1 })); top += l.h; });
    var box = S.polygon([[0, 0], [X(Wm), 0], [X(Wm), y(zD)], [0, y(zD)]], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.04 });
    var tb = S.text([X(Wm) * 0.68, 1.0], 'nửa mô hình: ' + (D.B / 2) + ' + ' + a + ' = ' + Wm + ' m rộng, ' + zD + ' m sâu', { color: K.white, size: 1.1 });
    var ax = S.segment([0, 0.5], [0, y(zD) - 0.3], { color: K.purple, dash: 9, width: 3 }), ta = S.text([0.15, y(zD) - 0.75], 'trục đối xứng', { color: K.purple, size: 1.05, anchor: 'left' });
    var rb = S.arrow([X(Wm) + 0.3, y(20)], [X(Wm) + 1.1, y(20)], { color: K.grey, width: 3 }), tr = S.text([X(Wm) - 0.2, y(23)], 'biên phải: ux = 0', { color: K.grey, size: 1.0, anchor: 'right' }), tdn = S.text([X(Wm) - 0.2, y(zD) - 0.55], 'đáy: ux = uy = 0', { color: K.grey, size: 1.0, anchor: 'right' });
    var wall = S.segment([xw, 0], [xw, y(D.L)], { color: K.white, width: 8 }), tw = S.text([xw + 0.3, y(D.L) - 1.1], 'plate: tường', { color: K.white, size: 1.05, anchor: 'left' });
    var i1 = S.segment([xw - 0.2, y(D.H)], [xw - 0.2, y(D.L)], { color: K.pink, dash: 5, width: 3 }), i2 = S.segment([xw + 0.2, 0], [xw + 0.2, y(D.L)], { color: K.pink, dash: 5, width: 3 }), ti = S.text([xw + 0.45, y(24)], 'interface', { color: K.pink, size: 1.05, anchor: 'left' });
    var lv = [1.5, 5, 8, 11, 13], ls = lv.map(function (z) { return S.segment([0, y(z)], [xw - 0.1, y(z)], { color: K.grey, dash: 6, width: 2 }); }), tl = S.text([xw / 2, y(15.5)], '5 cụm đào', { color: K.grey, size: 1.05 });
    var an = D.struts.map(function (t) { return S.arrow([xw, y(t.z)], [0.2, y(t.z)], { color: K.red, width: 4 }); }), tan = S.text([xw / 2, y(19)], 'Fixed-end anchor', { color: K.red, size: 1.05 });
    var qs = [0, 1, 2, 3].map(function (dx) { return S.arrow([xw + 0.4 + dx * 0.4, 0.9], [xw + 0.4 + dx * 0.4, 0.05], { color: K.pink, width: 3 }); });
    S.step('Bắt đầu bằng đường viền đất. Vì hố đối xứng, chỉ vẽ một nửa: bên trái là trục đối xứng.', [S.create(box), S.fadeIn(tb, { delay: 0.6 }), S.create(ax, { delay: 0.4 }), S.fadeIn(ta, { delay: 0.9 })]);
    S.step('Biên phải cách tường ' + a + ' m (' + (a / D.H) + ' lần độ sâu đào) và đáy sâu ' + zD + ' m, đủ xa để biên không làm sai chuyển vị gần tường.', [S.fadeIn([rb, tr, tdn])]);
    S.step('Vẽ các đường phân lớp: năm lớp từ bảng địa chất.', [S.fadeIn(lay)]);
    S.step('Vẽ tường bằng <b>Plate</b>: tường là phần tử uốn, có EA và EI.', [S.create(wall), S.fadeIn(tw, { delay: 0.5 })]);
    S.step('Gắn <b>Interface</b> hai bên tường để đất trượt được dọc tường. Phía hố chỉ cần phần dưới đáy hố.', [S.create([i1, i2], { delay: 0.2 }), S.fadeIn(ti, { delay: 0.6 })]);
    S.step('Cắt phần đất trong hố thành các cụm đã đào ở các độ sâu −1,5; −5; −8; −11 và −13 m. Mỗi cụm sẽ bị tắt ở một giai đoạn.', [S.lag(ls.map(function (a) { return S.create(a); }), 0.3), S.fadeIn(tl, { delay: 1.8 })]);
    S.step('Bốn thanh chống vẽ nửa chiều dài: một đầu ở tường, đầu kia ở trục đối xứng. Dùng <b>Fixed-end anchor</b>.', [S.lag(an.map(function (a) { return S.create(a); }), 0.3), S.fadeIn(tan, { delay: 1.4 })]);
    S.step('Cuối cùng, tải thi công cạnh tường. Mô hình đã đủ đối tượng; vật liệu sẽ gán sau khi hình học hoàn chỉnh.', [S.create(qs)], { wait: 1 });
  }
});
