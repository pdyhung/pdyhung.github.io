/* Mặt cắt Đồ án 3: địa tầng có bùn yếu, mực nước, cừ SP-IV, tải, hố đào, một tầng chống, đoạn ngàm (số liệu từ window.DA3W) */
GeoAnim.register('ch14_mat_cat', {
  bbox: [-14, 3.5, 14, -12.3],
  build: function (S, K) {
    var D = window.DA3W, s = 0.78, y = function (z) { return -z * s; }, cols = [K.yellow, K.orange, K.teal, K.purple], zmax = 14.5, top = 0, lay = [], nm = [], f1 = function (v) { return String(Math.round(v * 10) / 10).replace('.', ','); };
    D.layers.forEach(function (l, k) {
      var b = Math.min(zmax, top + l.h), zt = (top + b) / 2;
      lay.push(S.polygon([[-13.5, y(top)], [13.5, y(top)], [13.5, y(b)], [-13.5, y(b)]], { color: cols[k], fill: cols[k], fillOpacity: 0.16, width: 1 }));
      if (k) nm.push(S.text([-13.2, y(k === 1 ? 4.5 : zt)], D.short[k], { color: cols[k], size: 1.4, anchor: 'left' })); top += l.h;
    });
    var wl = S.segment([-13.5, y(D.gwl)], [-0.5, y(D.gwl)], { color: K.blue, dash: 8, width: 3 }), tw = S.text([-8, y(D.gwl) + 0.45], 'mực nước −' + D.gwl + ' m', { color: K.blue, size: 1.4 });
    var wall = S.segment([0, 0], [0, y(D.L)], { color: K.white, width: 7 }), tt = S.text([0.6, y(D.L) - 0.5], 'cừ ' + D.cu.ten + ' dài ' + D.L + ' m', { color: K.white, size: 1.4, anchor: 'left' });
    var qs = [-7, -5.5, -4, -2.5, -1].map(function (x) { return S.arrow([x, 1.4], [x, 0.1], { color: K.pink, width: 3 }); }), ql = S.segment([-7, 1.4], [-1, 1.4], { color: K.pink, width: 3 }), qt = S.text([-4, 2.2], 'q = ' + D.q + ' kN/m²', { color: K.pink, size: 1.4 });
    var pit = S.polygon([[0.3, 0], [12.5, 0], [12.5, y(D.H)], [0.3, y(D.H)]], { color: K.grey, fill: '#000000', fillOpacity: 0.85, width: 2, dash: 6 }), tp = S.text([6, y(2.9)], 'nửa hố rộng 12 m', { color: K.grey, size: 1.4 });
    var hA = S.arrow([13, 0], [13, y(D.H)], { color: K.yellow, width: 2 }), hB = S.arrow([13, y(D.H)], [13, 0], { color: K.yellow, width: 2 }), ht = S.tex([10.9, y(D.H / 2) - 0.35], 'H = ' + f1(D.H), { color: K.yellow, size: 1.4 });
    var st = S.segment([0.3, y(D.struts[0].z)], [12, y(D.struts[0].z)], { color: K.red, width: 6 }), tst = S.text([6.2, y(1.55)], 'chống ' + D.struts[0].thep + ' tại −' + String(D.struts[0].z).replace('.', ','), { color: K.red, size: 1.4 });
    var dA = S.arrow([1.2, y(D.H)], [1.2, y(D.L)], { color: K.green, width: 3 }), dB = S.arrow([1.2, y(D.L)], [1.2, y(D.H)], { color: K.green, width: 3 }), dt = S.text([1.7, y(9.9)], 'ngàm ' + f1(D.L - D.H) + ' m', { color: K.green, size: 1.4, anchor: 'left' });
    var bun = S.polygon([[0.3, y(D.H)], [12.5, y(D.H)], [12.5, y(D.bot[1])], [0.3, y(D.bot[1])]], { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 2 }), tb = S.text([7.5, y((D.H + D.bot[1]) / 2)], 'bùn còn ' + f1(D.bot[1] - D.H) + ' m dưới đáy hố', { color: K.orange, size: 1.4 });
    S.step('Nền Đồ án 3 có bốn lớp. Lớp 2, bùn sét dẻo chảy dày ' + (D.layers[1].h) + ' m, là lớp yếu nhất.', [S.fadeIn(lay), S.fadeIn(nm, { delay: 0.5 })]);
    S.step('Mực nước ngầm sát mặt đất, ở độ sâu ' + D.gwl + ' m.', [S.create(wl), S.fadeIn(tw, { delay: 0.5 })]);
    S.step('Cừ thép Larsen cắm sâu ' + D.L + ' m. Nó mảnh hơn nhiều so với tường vây bê tông.', [S.create(wall), S.fadeIn(tt, { delay: 0.6 })]);
    S.step('Cạnh cừ có tải thi công ' + D.q + ' kN/m² trên dải rộng ' + D.qRong + ' m.', [S.create(ql), S.create(qs, { delay: 0.3 }), S.fadeIn(qt, { delay: 0.6 })]);
    S.step('Đất trong hố được đào đi tới −' + f1(D.H) + ' m. Đáy hố nằm ngay trong lớp bùn.', [S.fadeIn(pit), S.fadeIn(tp, { delay: 0.5 }), S.fadeIn([hA, hB, ht], { delay: 0.8 })]);
    S.step('Chỉ có một tầng chống ngang, đặt sớm tại −' + String(D.struts[0].z).replace('.', ',') + ' m, nối cừ với trục đối xứng.', [S.create(st), S.fadeIn(tst, { delay: 0.5 })]);
    S.step('Đoạn ngàm dưới đáy hố dài ' + f1(D.L - D.H) + ' m, nhưng không phải đoạn nào cũng tốt như nhau.', [S.fadeIn([dA, dB, dt])]);
    S.step('Dưới đáy hố còn ' + f1(D.bot[1] - D.H) + ' m bùn: chỉ phần cừ nằm sâu hơn lớp bùn mới thật sự giữ chân cừ. Đây là điểm nhạy cảm của đồ án.', [S.fadeIn(bun), S.fadeIn(tb, { delay: 0.5 }), S.indicate(dt, { delay: 1 })], { wait: 1 });
  }
});
