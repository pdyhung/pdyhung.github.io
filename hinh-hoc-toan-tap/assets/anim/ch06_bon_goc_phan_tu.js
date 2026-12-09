/* Hoạt hình ch06 bài 2: bốn góc phần tư, dấu tọa độ, điểm đối xứng */
GeoAnim.register('ch06_bon_goc_phan_tu', {
  bbox: [-8, 5, 8, -5],
  axes: true, grid: true, gridStep: 1,
  build: function (S, K) {
    var tx = S.value(4), ty = S.value(3);
    var qs = [
      S.polygon([[0, 0], [7.9, 0], [7.9, 4.9], [0, 4.9]], { color: K.blue, fill: K.blue, fillOpacity: 0.13, width: 1 }),
      S.polygon([[0, 0], [-7.9, 0], [-7.9, 4.9], [0, 4.9]], { color: K.green, fill: K.green, fillOpacity: 0.13, width: 1 }),
      S.polygon([[0, 0], [-7.9, 0], [-7.9, -4.9], [0, -4.9]], { color: K.purple, fill: K.purple, fillOpacity: 0.13, width: 1 }),
      S.polygon([[0, 0], [7.9, 0], [7.9, -4.9], [0, -4.9]], { color: K.orange, fill: K.orange, fillOpacity: 0.13, width: 1 })
    ];
    var ql = [
      S.tex([6, 4.5], '\\mathrm{I}\\ (+;\\,+)', { color: K.blue }),
      S.tex([-6, 4.5], '\\mathrm{II}\\ (-;\\,+)', { color: K.green }),
      S.tex([-6, -4.5], '\\mathrm{III}\\ (-;\\,-)', { color: K.purple }),
      S.tex([6, -4.5], '\\mathrm{IV}\\ (+;\\,-)', { color: K.orange })
    ];
    var M = S.point(function () { return [tx.s.v, ty.s.v]; }, { color: K.yellow, r: 6 });
    var hx = S.segment(function () { return [tx.s.v, 0]; }, M, { color: K.grey, dash: 7 });
    var hy = S.segment(function () { return [0, ty.s.v]; }, M, { color: K.grey, dash: 7 });
    var mt = S.tex(function () { return [tx.s.v + (tx.s.v < 0 ? -1.2 : 1.2), ty.s.v + (ty.s.v < 0 ? -0.55 : 0.55)]; },
      function () { return 'M(' + S.fmt(Math.round(tx.s.v * 10) / 10, 0) + ';\\,' + S.fmt(Math.round(ty.s.v * 10) / 10, 0) + ')'; }, { color: K.yellow, size: 1.05 });
    var M1 = S.point([-4, -3], { color: K.red, r: 5 }), M2 = S.point([4, 3], { color: K.teal, r: 5 }), M3 = S.point([4, -3], { color: K.orange, r: 5 });
    var d1 = S.segment([-4, 3], [-4, -3], { color: K.red, dash: 7 }), d2 = S.segment([-4, 3], [4, 3], { color: K.teal, dash: 7 }), d3 = S.segment([-4, 3], [4, -3], { color: K.orange, dash: 7 });
    var t1 = S.tex([-5.6, -3.4], '(-4;\\,-3)', { color: K.red }), t2 = S.tex([5.6, 2.3], '(4;\\,3)', { color: K.teal }), t3 = S.tex([5.6, -3.4], '(4;\\,-3)', { color: K.orange });
    var c1 = S.text([-1.2, -2], 'qua $Ox$', { color: K.red, size: 0.9, anchor: 'right' });
    var c2 = S.text([0.2, 3.6], 'qua $Oy$', { color: K.teal, size: 0.9, anchor: 'left' });
    var c3 = S.text([1.6, -0.9], 'qua $O$', { color: K.orange, size: 0.9, anchor: 'left' });
    var r1 = S.tex([-6, -1.1], '(x;\\,y)\\to(x;\\,-y)', { color: K.red, size: 0.95 });
    var r2 = S.tex([6, 1.1], '(x;\\,y)\\to(-x;\\,y)', { color: K.teal, size: 0.95 });
    var r3 = S.tex([6, -1.1], '(x;\\,y)\\to(-x;\\,-y)', { color: K.orange, size: 0.95 });

    S.step('Kéo dài hai trục về phía bên kia gốc $O$: mặt phẳng được chia thành <b>bốn góc phần tư</b>, đánh số ngược chiều kim đồng hồ.',
      [S.lag([S.fadeIn(qs[0]), S.fadeIn(qs[1]), S.fadeIn(qs[2]), S.fadeIn(qs[3])], 0.5), S.lag([S.write(ql[0], { delay: 0.5 }), S.write(ql[1], { delay: 0.5 }), S.write(ql[2], { delay: 0.5 }), S.write(ql[3], { delay: 0.5 })], 0.5)]);
    S.step('Điểm $M(4; 3)$ ở góc phần tư thứ nhất: cả hai tọa độ đều dương.',
      [S.create(M), S.create([hx, hy], { delay: 0.5 }), S.write(mt, { delay: 0.8 }), S.indicate(ql[0], { delay: 1.4 })]);
    S.step('Cho $M$ đi sang góc II ($x$ âm), xuống góc III ($y$ âm), sang góc IV ($x$ dương trở lại), rồi quay về góc II. Dấu của tọa độ cho biết điểm ở đâu.',
      [S.set(tx, { v: -4 }, { dur: 2 }), S.set(ty, { v: -3 }, { dur: 2, delay: 2.6 }), S.set(tx, { v: 4 }, { dur: 2, delay: 5.2 }),
       S.set(tx, { v: -4 }, { dur: 2, delay: 7.8 }), S.set(ty, { v: 3 }, { dur: 2, delay: 7.8 })], { wait: 0.5 });
    S.step('Đối xứng qua trục hoành $Ox$: tung độ đổi dấu, hoành độ giữ nguyên. $M(-4; 3)$ thành $(-4; -3)$.',
      [S.create(d1), S.create(M1, { delay: 0.8 }), S.write(t1, { delay: 1 }), S.write(c1, { delay: 1.2 }), S.write(r1, { delay: 1.6 })]);
    S.step('Đối xứng qua trục tung $Oy$: hoành độ đổi dấu. $M(-4; 3)$ thành $(4; 3)$.',
      [S.create(d2), S.create(M2, { delay: 0.8 }), S.write(t2, { delay: 1 }), S.write(c2, { delay: 1.2 }), S.write(r2, { delay: 1.6 })]);
    S.step('Đối xứng qua gốc $O$: đổi dấu cả hai tọa độ. $M(-4; 3)$ thành $(4; -3)$, và $O$ là trung điểm của đoạn nối.',
      [S.create(d3), S.create(M3, { delay: 0.8 }), S.write(t3, { delay: 1 }), S.write(c3, { delay: 1.2 }), S.write(r3, { delay: 1.6 })]);
    S.step('Tóm lại: các góc I, II, III, IV có dấu $(+;+)$, $(-;+)$, $(-;-)$, $(+;-)$; còn ba phép đối xứng chỉ là đổi dấu tọa độ.',
      [S.indicate(ql, { dur: 1.2 }), S.indicate([r1, r2, r3], { delay: 1.4, dur: 1.2 })], { wait: 1.5 });
  }
});
