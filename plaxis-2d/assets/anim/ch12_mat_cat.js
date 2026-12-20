/* Mặt cắt Đồ án 1: địa tầng, nước, tường, tải, hố đào, bốn tầng chống (số liệu lấy từ window.DA1W) */
GeoAnim.register('ch12_mat_cat', {
  bbox: [-17.5, 3.6, 17.5, -18.6],
  build: function (S, K) {
    var D = window.DA1W, s = 0.55, y = function (z) { return -z * s; }, cols = [K.yellow, K.orange, K.green, K.teal, K.purple], zmax = 33.5, top = 0, lay = [], nm = [], i;
    D.layers.forEach(function (l, k) {
      var b = Math.min(zmax, top + l.h), zt = k === 1 ? top + l.h * 0.78 : (k === 4 ? top - 1.2 : top + (b - top) / 2);
      lay.push(S.polygon([[-17, y(top)], [17, y(top)], [17, y(b)], [-17, y(b)]], { color: cols[k], fill: cols[k], fillOpacity: 0.16, width: 1 }));
      nm.push(S.text([-17, y(zt)], D.short[k], { color: cols[k], size: 1.45, anchor: 'left' })); top += l.h;
    });
    var wl = S.segment([-17, y(D.gwl)], [-0.5, y(D.gwl)], { color: K.blue, dash: 8, width: 3 }), tw = S.text([-9.5, y(D.gwl) + 0.55], 'mực nước −' + D.gwl + ' m', { color: K.blue, size: 1.45 });
    var wall = S.segment([0, 0], [0, y(D.L)], { color: K.white, width: 9 }), tt = S.text([0.7, y(D.L) - 0.7], 'tường vây dày ' + String(D.t).replace('.', ',') + ' m, dài ' + D.L + ' m', { color: K.white, size: 1.45, anchor: 'left' });
    var qs = [], qx = [-7.5, -6, -4.5, -3, -1.5]; qx.forEach(function (x) { qs.push(S.arrow([x, 1.5], [x, 0.1], { color: K.pink, width: 3 })); });
    var qt = S.text([-4.5, 2.2], 'q = ' + D.q + ' kN/m² (dải ' + D.qRong + ' m)', { color: K.pink, size: 1.45 }), ql = S.segment([-7.5, 1.5], [-1.5, 1.5], { color: K.pink, width: 3 });
    var pit = S.polygon([[0.35, 0], [17, 0], [17, y(D.H)], [0.35, y(D.H)]], { color: K.grey, fill: '#000000', fillOpacity: 0.88, width: 2, dash: 6 }), tp = S.text([8.5, y(D.H / 2)], 'hố đào −' + D.H + ' m, rộng ' + D.B + ' m', { color: K.grey, size: 1.45 });
    var st = D.struts.map(function (t) { return S.segment([0.35, y(t.z)], [16.5, y(t.z)], { color: K.red, width: 5 }); });
    var tst = S.text([8.5, y(D.H) + 0.9], 'bốn tầng chống: −1; −4,5; −7,5; −10,5 m', { color: K.red, size: 1.45 });
    var dA = S.arrow([15, y(D.H)], [15, y(D.L)], { color: K.green, width: 3 }), dB = S.arrow([15, y(D.L)], [15, y(D.H)], { color: K.green, width: 3 }), dt = S.text([14.5, y((D.H + D.L) / 2)], 'ngàm ' + (D.L - D.H) + ' m', { color: K.green, size: 1.45, anchor: 'right' });
    var hA = S.arrow([-2.6, 0], [-2.6, y(D.H)], { color: K.yellow, width: 2 }), hB = S.arrow([-2.6, y(D.H)], [-2.6, 0], { color: K.yellow, width: 2 }), ht = S.tex([-3.1, y(D.H / 2)], 'H = ' + D.H, { color: K.yellow, size: 1.45, anchor: 'right' });
    S.step('Hố đào của Đồ án 1 nằm trong nền năm lớp. Bốn lớp trên là lớp đất yếu hoặc cát; lớp sét nửa cứng ở sâu nhất.', [S.fadeIn(lay), S.fadeIn(nm, { delay: 0.5 })]);
    S.step('Mực nước ngầm ngoài hố ở độ sâu ' + D.gwl + ' m, nằm trong lớp sét dẻo mềm.', [S.create(wl), S.fadeIn(tw, { delay: 0.5 })]);
    S.step('Tường vây bê tông cắm sâu ' + D.L + ' m, sâu hơn nhiều so với đáy hố.', [S.create(wall), S.fadeIn(tt, { delay: 0.6 })]);
    S.step('Cạnh tường có tải thi công ' + D.q + ' kN/m² trên dải rộng ' + D.qRong + ' m: xe máy, vật liệu.', [S.create(ql), S.create(qs, { delay: 0.3 }), S.fadeIn(qt, { delay: 0.6 })]);
    S.step('Đất trong hố sẽ được đào đi tới −' + D.H + ' m. Chênh lệch này là nguyên nhân của mọi lực trên tường.', [S.fadeIn(pit), S.fadeIn(tp, { delay: 0.5 }), S.fadeIn([hA, hB, ht], { delay: 0.8 })]);
    S.step('Để tường không bị đẩy vào hố, ta đặt bốn tầng chống ngang, lần lượt sau mỗi lần đào.', [S.lag(st.map(function (a) { return S.create(a); }), 0.35), S.fadeIn(tst, { delay: 1.8 })]);
    S.step('Phần tường nằm dưới đáy hố là <b>đoạn ngàm</b>: ' + (D.L - D.H) + ' m, bằng ' + String(Math.round((D.L - D.H) / D.H * 100) / 100).replace('.', ',') + ' lần độ sâu đào. Đất bị động trước tường giữ chân tường.', [S.fadeIn([dA, dB, dt]), S.indicate(dt, { delay: 0.5 })], { wait: 1 });
  }
});
