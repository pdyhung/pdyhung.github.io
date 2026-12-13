/* Hoạt hình ch03 b4: ẩn tạm thời và ẩn vĩnh viễn, bảng VV/VG */
GeoAnim.register('ch03_an_hien_vv', {
  bbox: [-8.5, 6.5, 11.5, -5.5],
  build: function (S, K) {
    function R(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    function model(ox, oy, o) {
      var m = {}, f = function (r, c, op) { return S.polygon(R(ox + r[0], oy + r[1], ox + r[2], oy + r[3]), { color: c, fill: c, fillOpacity: op, width: 2.5 }); };
      m.found = [f([0.6, 0, 1.8, 0.6], K.purple, 0.5), f([6.2, 0, 7.4, 0.6], K.purple, 0.5)];
      m.cols = [f([0.9, 0.6, 1.5, 4], K.orange, 0.5), f([6.5, 0.6, 7.1, 4], K.orange, 0.5)];
      m.beam = [f([1.5, 3.3, 6.5, 4], K.green, 0.5)];
      m.slab = [f([0.2, 4, 7.8, 4.45], K.grey, 0.6)];
      m.frame = S.polygon(R(ox - 0.2, oy - 0.4, ox + 8, oy + 5.1), { color: K.grey, width: 1.5 });
      m.cap = S.text([ox + 3.9, oy + 5.55], o, { color: K.text, size: 0.8 });
      m.all = m.found.concat(m.cols, m.beam, m.slab);
      return m;
    }
    var V = model(-8, -4.3, 'Khung nhìn 3D'), P = model(3, -4.3, 'Bản vẽ in ra');
    var temp = S.polygon(R(-8.3, -4.7, 0.1, 0.9 + 4.4), { color: K.teal, width: 5, show: false });
    var tT = S.text([-3.9, -5.15], 'đang ẩn tạm thời', { color: K.teal, size: 0.75 });
    var tp = S.text([7, -5.15], 'vẫn in đủ', { color: K.green, size: 0.75 });
    var tp2 = S.text([7, -5.15], 'sàn không được in', { color: K.red, size: 0.75 });
    var hh = S.tex([-3.9, 4.3], '\\text{HH / HI}: \\text{tạm thời}', { color: K.teal, size: 0.8 });
    var vh = S.tex([-3.9, 4.3], '\\text{VH / EH}: \\text{vĩnh viễn}', { color: K.red, size: 0.8 });
    var hr = S.tex([-3.9, 4.3], '\\text{HR: hiện lại}', { color: K.teal, size: 0.8 });
    /* bảng VV/VG */
    var tb = S.polygon(R(-0.1, 1.2, 2.5, 1.2), { color: K.grey, show: false });
    var rows = [['Floors', K.grey], ['Structural Columns', K.orange], ['Structural Framing', K.green]];
    var rowO = rows.map(function (r, i) { return S.text([3.6, 3.7 - i * 0.9], '☑ ' + r[0], { color: r[1], size: 0.8, anchor: 'left' }); });
    var rowX = S.text([3.6, 3.7], '☐ Floors', { color: K.muted, size: 0.8, anchor: 'left' });
    var vvT = S.text([5.9, 4.8], 'Visibility / Graphics', { color: K.yellow, size: 0.85 });
    var trn = S.tex([5.9, 0.9], '\\text{Transparency sàn: } 80\\%', { color: K.yellow, size: 0.8 });
    var bulb = S.text([5.9, 0.9], '💡 Reveal Hidden Elements', { color: K.red, size: 0.8 });
    var red = S.polygon(R(3 + 0.2, -4.3 + 4, 3 + 7.8, -4.3 + 4.45), { color: K.red, width: 2.5, dash: 6 });
    var sum = S.text([1.5, -5.15], 'Ẩn tạm: không đổi bản in  |  Ẩn vĩnh viễn: bản in mất theo', { color: K.yellow, size: 0.8 });

    S.step('Khung nhìn 3D bên trái có móng, cột, dầm và sàn; bản vẽ in bên phải cũng vậy. Sàn che mất dầm — ta muốn nhìn hệ khung.',
      [S.create([V.frame, P.frame]), S.lag(S.create(V.all), 0.1, 0.3), S.lag(S.create(P.all), 0.1, 0.3), S.fadeIn([V.cap, P.cap], { delay: 1 })]);
    S.step('Ẩn <b>tạm thời</b> (HH, HI): sàn biến mất khỏi khung nhìn, viền xanh lục lam báo đang ẩn tạm. Bản in bên phải vẫn đủ.',
      [S.fadeOut(V.slab), S.show(temp), S.fadeIn(hh), S.fadeIn(tT, { delay: 0.5 }), S.fadeIn(tp, { delay: 0.8 })]);
    S.step('<b>HR</b> trả mọi thứ về như cũ: ẩn tạm chỉ là xem cho tiện, không thay đổi mô hình hay bản vẽ.',
      [S.fadeOut(hh), S.fadeIn(hr, { delay: 0.2 }), S.fadeIn(V.slab, { delay: 0.5 }), S.hide(temp), S.fadeOut(tT)]);
    S.step('Ẩn <b>vĩnh viễn</b> (VH ẩn cả Category, EH ẩn từng đối tượng): sàn mất khỏi khung nhìn <b>và cả bản in</b>.',
      [S.fadeOut(hr), S.fadeIn(vh, { delay: 0.3 }), S.fadeOut([V.slab, P.slab], { delay: 0.5 }), S.fadeOut(tp, { delay: 0.5 }), S.fadeIn(tp2, { delay: 1 })]);
    S.step('Muốn ẩn đúng cách, mở bảng <b>VV/VG</b>: mỗi Category có một ô Visibility. Đánh dấu lại <b>Floors</b> thì sàn hiện trở lại.',
      [S.fadeOut([vh, tp2]), S.fadeIn(vvT, { delay: 0.2 }), S.fadeIn(rowX, { delay: 0.4 }), S.fadeIn(rowO.slice(1), { delay: 0.4 }),
       S.hide(rowX, { delay: 2 }), S.fadeIn(rowO[0], { delay: 2 }), S.fadeIn([V.slab, P.slab], { delay: 2.2 })]);
    S.step('Cột <b>Transparency</b> không ẩn hẳn mà làm mờ: sàn trong 80% — vừa thấy hệ khung, bản in vẫn còn sàn.',
      [S.write(trn), S.set([V.slab[0], P.slab[0]], { fillOpacity: 0.12, color: K.muted, delay: 0.5 })]);
    S.step('Lỡ ẩn vĩnh viễn một đối tượng: bật <b>Reveal Hidden Elements</b>, đối tượng ẩn hiện viền đỏ để chọn rồi Unhide.',
      [S.fadeOut(trn), S.fadeOut(P.slab), S.fadeIn(bulb, { delay: 0.5 }), S.create(red, { delay: 0.8 })]);
    S.step('<b>Tổng kết:</b> ẩn tạm (HH, HI, HR) chỉ để xem; ẩn vĩnh viễn (VH, EH, VV/VG) ảnh hưởng cả bản in.',
      [S.fadeOut([bulb, red]), S.fadeIn(P.slab, { delay: 0.4 }), S.set(P.slab[0], { color: K.grey, fillOpacity: 0.6 }), S.fadeIn(sum, { delay: 0.8 }), S.indicate(sum, { delay: 1.2 })], { wait: 1.5 });
  }
});
