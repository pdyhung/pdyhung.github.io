/* Hoạt hình ch02 b1: hộp thoại Grid — X, Y nhập khoảng cách, Z nhập cao độ tuyệt đối */
GeoAnim.register('ch02_hop_thoai_grid', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 0.8, ox = -6, oy = -2.4, ext = 0.8;
    function cum(a) { var s = 0; return a.map(function (v) { s += v; return s; }); }
    var X = cum([0, 3000, 3000]), Y = cum([0, 3000, 3000]), Z = cum([0, 3000, 3000]);   // Z nhập 0 3000 6000 => tuyệt đối
    var Zabs = [0, 3000, 6000];
    function px(v) { return ox + v * k / 1000; }
    function py(v) { return oy + v * k / 1000; }
    var top = py(Y[2]), right = px(X[2]);
    var names = ['A', 'B', 'C'], nums = ['1', '2', '3'];
    var vl = [], hl = [], vt = [], ht = [], ptsI = [], dims = [], exts = [], i, j;
    for (i = 0; i < 3; i++) {
      vl.push(S.segment([px(X[i]), oy], [px(X[i]), top], { color: K.blue, width: 3 }));
      vt.push(S.tex([px(X[i]), top + ext + 0.5], names[i], { color: K.blue, size: 1 }));
      exts.push(S.segment([px(X[i]), oy - ext], [px(X[i]), oy], { color: K.blue, width: 2, dash: 7 }));
      exts.push(S.segment([px(X[i]), top], [px(X[i]), top + ext], { color: K.blue, width: 2, dash: 7 }));
      hl.push(S.segment([ox, py(Y[i])], [right, py(Y[i])], { color: K.green, width: 3 }));
      ht.push(S.tex([ox - ext - 0.5, py(Y[i])], nums[i], { color: K.green, size: 1 }));
      exts.push(S.segment([ox - ext, py(Y[i])], [ox, py(Y[i])], { color: K.green, width: 2, dash: 7 }));
      exts.push(S.segment([right, py(Y[i])], [right + ext, py(Y[i])], { color: K.green, width: 2, dash: 7 }));
      for (j = 0; j < 3; j++) ptsI.push(S.point([px(X[i]), py(Y[j])], { color: K.yellow, r: 4 }));
    }
    var dy = oy - ext - 0.55;
    for (i = 1; i < 3; i++) {
      dims.push(S.segment([px(X[i - 1]) + 0.05, dy], [px(X[i]) - 0.05, dy], { color: K.blue, width: 2 }));
      dims.push(S.tex([(px(X[i - 1]) + px(X[i])) / 2, dy - 0.45], String(X[i] - X[i - 1]), { color: K.blue, size: 0.8 }));
    }
    var extTxt = S.tex([px(1500) , oy - ext - 1.55], '\\text{Line extension} = 1000', { color: K.muted, size: 0.8 });
    var tX = S.tex([1.6, 3.7], 'X:\\; 0 \\quad 3000 \\quad 3000', { color: K.blue, size: 1.05, anchor: 'left' });
    var tXr = S.tex([1.6, 2.5], '\\Rightarrow\\; ' + X.join(';\\; '), { color: K.yellow, size: 1.05, anchor: 'left' });
    var tXn = S.text([1.6, 1.5], 'Y nhập tương tự', { color: K.green, size: 0.9, anchor: 'left' });
    /* mặt đứng: các mức cao độ */
    var ex0 = 2.3, ex1 = 5.6, lv = [], lt = [];
    var tZ = S.tex([1.6, 3.7], 'Z:\\; 0 \\quad 3000 \\quad 6000', { color: K.orange, size: 1.05, anchor: 'left' });
    var labs = ['\\pm 0.00', '+3.00', '+6.00'];
    for (i = 0; i < 3; i++) {
      if (i < 2) lv.push(S.segment([ex0, py(Zabs[i])], [ex1, py(Zabs[i])], { color: K.orange, width: 3 }));
      lt.push(S.tex([ex1 + 0.2, py(Zabs[i])], labs[i], { color: K.orange, size: 0.9, anchor: 'left' }));
    }
    var tz = S.value(6000);
    var lv6 = S.segment(function () { return [ex0, py(tz.s.v)]; }, function () { return [ex1, py(tz.s.v)]; }, { color: K.orange, width: 3 });
    var lv6c = S.segment(function () { return [ex0, py(tz.s.v)]; }, function () { return [ex1, py(tz.s.v)]; }, { color: K.red, width: 3 });
    var bad = S.tex([1.6, 3.7], 'Z:\\; 0 \\quad 3000 \\quad 3000', { color: K.red, size: 1.05, anchor: 'left' });
    var badNote = S.text([1.6, -3.9], 'Hai mức trùng nhau: mất +6.00!', { color: K.red, size: 0.9, anchor: 'left' });
    var sum1 = S.text([1.6, -3.9], 'X, Y: khoảng cách liên tiếp', { color: K.blue, size: 0.85, anchor: 'left' });
    var sum2 = S.text([1.6, -4.5], 'Z: cao độ tuyệt đối', { color: K.orange, size: 0.85, anchor: 'left' });

    S.step('Lưới trục là <b>khung xương</b> của mô hình. Trước hết là các trục theo phương X: A, B, C.',
      [S.lag(S.create(vl, { dur: 1 }), 0.3), S.lag(S.write(vt), 0.2, 0.8)]);
    S.step('Rồi các trục theo phương Y: 1, 2, 3. Cột, dầm sẽ được bắt điểm vào <b>giao điểm</b> của chúng.',
      [S.lag(S.create(hl, { dur: 1 }), 0.3), S.lag(S.write(ht), 0.2, 0.8), S.lag(S.create(ptsI), 0.08, 1.4)]);
    S.step('Hộp thoại Grid, ô <b>Coordinates</b>: với X và Y ta nhập <b>khoảng cách giữa hai trục liên tiếp</b>: 0, 3000, 3000.',
      [S.create(dims), S.write(tX, { delay: 0.5 })]);
    S.step('Tekla cộng dồn: các trục nằm ở ' + X.join(' mm; ') + ' mm. Phương Y làm tương tự.',
      [S.write(tXr), S.fadeIn(tXn, { delay: 0.8 }), S.indicate(vl[2], { dur: 1.2, delay: 0.4 })]);
    S.step('<b>Line extension</b> kéo dài đường lưới ra ngoài (nét đứt) để dễ nhìn và bắt điểm; vị trí trục không đổi.',
      [S.create(exts, { dur: 1 }), S.write(extTxt, { delay: 0.6 })]);
    S.step('Phương Z khác hẳn: ô Z nhập <b>cao độ tuyệt đối</b> của từng mức tính từ gốc: 0, 3000, 6000, nhãn ±0.00, +3.00, +6.00.',
      [S.fadeOut([tX, tXr, tXn], { dur: 0.5 }), S.write(tZ, { delay: 0.5 }), S.create(lv.concat([lv6]), { delay: 0.8 }), S.lag(S.write(lt), 0.2, 1)]);
    S.step('Nếu nhập Z theo kiểu X, Y — <b>0 3000 3000</b> — mức thứ ba rơi xuống 3000, trùng mức +3.00 và mức +6.00 biến mất.',
      [S.fadeOut(tZ, { dur: 0.3 }), S.write(bad, { delay: 0.3 }), S.show(lv6c), S.set(tz, { v: 3000, dur: 1.5, delay: 0.5 }), S.fadeIn(badNote, { delay: 1.6 }), S.set(lt[2], { color: K.red, dur: 0.6, delay: 1.5 })]);
    S.step('Nhớ: <b>X, Y</b> nhập khoảng cách giữa các trục; <b>Z</b> nhập cao độ tuyệt đối từ ±0.00.',
      [S.fadeOut([bad, badNote], { dur: 0.4 }), S.fadeIn([sum1, sum2], { delay: 0.5 }), S.indicate([sum1, sum2], { delay: 1 })], { wait: 1.5 });
  }
});
