/* Hoạt hình ch03 bài 4: sàn tầng hầm là sàn treo trên dầm - cột, vách hầm có dầm đỡ, ngàm tại Base */
GeoAnim.register('ch03_san_treo_tang_ham', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 1.5, y0 = -3.6;
    function Y(z) { return y0 + z * k; }
    function rc(x0, x1, ya, yb) { return [[x0, ya], [x1, ya], [x1, yb], [x0, yb]]; }
    var zs = 1, zt = 3.5, xw = 4.5, i;
    var soil = [S.polygon(rc(-8, -xw - 0.25, y0, Y(zt)), { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 0 }),
      S.polygon(rc(xw + 0.25, 8, y0, Y(zt)), { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 0 }),
      S.segment([-8, Y(zt)], [-xw - 0.25, Y(zt)], { color: K.orange, width: 2.5 }),
      S.segment([xw + 0.25, Y(zt)], [8, Y(zt)], { color: K.orange, width: 2.5 })];
    var walls = [S.polygon(rc(-xw - 0.25, -xw, y0, Y(zt)), { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2 }),
      S.polygon(rc(xw, xw + 0.25, y0, Y(zt)), { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2 })];
    var slab = S.polygon(rc(-xw, xw, Y(zs) - 0.18, Y(zs)), { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2.5 });
    var tSlab = S.tex([-1.5, Y(zs) + 0.28], '\\text{sàn hầm } 150\\ \\text{mm}', { color: K.blue, size: 0.75, anchor: 'left' });
    var tBase = S.tex([-7.2, y0 + 0.3], '\\text{BASE}\\ z = 0', { color: K.muted, size: 0.7, anchor: 'left' });
    var tZ = S.tex([-7.2, Y(zs) + 0.3], 'z = 1\\ \\text{m}', { color: K.blue, size: 0.7, anchor: 'left' });
    var q1 = S.text([0, 4.35], 'Sàn tầng hầm nhà phố', { color: K.yellow, size: 0.95 });
    // sai: tựa đất
    var wrong = [], xs = [-3.6, -2.4, -1.2, 1.2, 2.4, 3.6];
    for (i = 0; i < xs.length; i++) wrong.push(S.arrow([xs[i], Y(zs) - 1.0], [xs[i], Y(zs) - 0.22], { color: K.red, width: 3 }));
    var qm = S.tex([0, Y(zs) - 0.55], '\\text{đất đỡ sàn?}', { color: K.red, size: 0.9 });
    var no = S.tex([0, 3.2], '\\text{Không ai tính như vậy}', { color: K.red, size: 0.95 });
    // sàn treo
    var col = S.polygon(rc(-0.18, 0.18, y0, Y(zs) - 0.18), { color: K.white, fill: K.white, fillOpacity: 0.55, width: 2 });
    var beams = [S.polygon(rc(-xw, -xw + 0.6, Y(zs) - 0.18 - 0.48, Y(zs) - 0.18), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2.5 }),
      S.polygon(rc(xw - 0.6, xw, Y(zs) - 0.18 - 0.48, Y(zs) - 0.18), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2.5 }),
      S.polygon(rc(-0.5, 0.5, Y(zs) - 0.18 - 0.48, Y(zs) - 0.18), { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2.5 })];
    var tBeam = S.tex([-xw + 0.9, Y(zs) - 0.8], '\\text{dầm B20X40}', { color: K.green, size: 0.7, anchor: 'left' });
    var hang = S.text([0, 3.2], 'Sàn treo trên hệ dầm - cột', { color: K.green, size: 0.95 });
    // tải
    var down = [], up = [];
    var xd = [-3.6, -2.5, -1.4, 1.4, 2.5, 3.6];
    for (i = 0; i < xd.length; i++) {
      down.push(S.arrow([xd[i], Y(zs) + 1.0], [xd[i], Y(zs) + 0.22], { color: K.orange, width: 3 }));
      up.push(S.arrow([xd[i] + 0.4, Y(zs) - 1.5], [xd[i] + 0.4, Y(zs) - 0.7], { color: K.teal, width: 3 }));
    }
    var tDown = S.tex([-4.3, Y(zs) + 1.45], '\\text{tải xe}\\ \\downarrow', { color: K.orange, size: 0.8, anchor: 'left' });
    var tUp = S.tex([-2.4, y0 - 0.55], '\\text{nước ngầm đẩy nổi}\\ \\uparrow', { color: K.teal, size: 0.75, anchor: 'left' });
    // đường truyền
    var path = S.arrow([0, Y(zs) - 0.25], [0, y0 + 0.05], { color: K.yellow, width: 4 });
    var foot = S.polygon(rc(-1, 1, y0 - 0.5, y0), { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 2.5 });
    var tFoot = S.tex([2.6, y0 - 0.3], '\\text{móng}', { color: K.yellow, size: 0.8 });
    var tPath = S.tex([0.5, Y(zs) - 1.9], '\\text{cột}\\!\\to\\!\\text{móng}', { color: K.yellow, size: 0.75, anchor: 'left' });
    // tường + dầm đỡ
    var tWall = S.tex([-xw - 0.9, 2.3], '\\text{vách 150}', { color: K.red, size: 0.75 });
    var tWallB = S.tex([-xw - 0.9, 1.9], '\\text{(tối thiểu 120)}', { color: K.red, size: 0.6 });
    // ngàm
    var fix = [];
    for (i = -3; i <= 3; i++) fix.push(S.segment([i * 0.28 - 0.1, y0 - 0.5], [i * 0.28 - 0.4, y0 - 0.85], { color: K.white, width: 2 }));
    fix.push(S.segment([-1.2, y0 - 0.5], [1.2, y0 - 0.5], { color: K.white, width: 3.5 }));
    var tFix = S.tex([2.6, y0 - 0.85], '\\text{ngàm tại BASE}', { color: K.white, size: 0.75 });

    S.step('Mặt cắt tầng hầm: vách hầm bao quanh (đỏ), đất hai bên (cam), sàn hầm 150 mm đặt ở cao độ 1 m trên BASE.',
      [S.write(q1), S.fadeIn(soil), S.create(walls, { delay: 0.5 }), S.create([slab], { delay: 1 }), S.write([tSlab, tBase, tZ], { delay: 1.6 })]);
    S.step('Sàn hầm thi công nằm ngay trên đất. Vậy ta có tính nó như <b>tựa trên đất</b> không?',
      [S.lag(S.create(wrong, { dur: 0.5 }), 0.15), S.write(qm, { delay: 0.8 })]);
    S.step('Không ai tính như vậy. Ta <b>bỏ đất</b> (thiên về an toàn) và coi sàn hầm như sàn tầng 1, 2, 3: <b>sàn treo</b> trên dầm và cột.',
      [S.fadeOut(wrong.concat([qm, q1]), { dur: 0.5 }), S.write(no, { delay: 0.2 }), S.fadeOut(no, { delay: 1.4, dur: 0.4 }), S.create(col, { delay: 1.8 }), S.create(beams, { delay: 2 }), S.write(tBeam, { delay: 2.4 }), S.write(hang, { delay: 2.2 })], { wait: 1 });
    S.step('Tải <b>hướng xuống</b>: xe garage. Tải <b>hướng lên</b>: áp lực đẩy nổi của nước ngầm. Cả hai truyền vào dầm và cột.',
      [S.fadeOut([hang, tBeam, tSlab], { dur: 0.4 }), S.lag(S.create(down, { dur: 0.5 }), 0.1), S.write(tDown, { delay: 0.5 }), S.lag(S.create(up, { dur: 0.5 }), 0.1, 1), S.write(tUp, { delay: 1.5 })]);
    S.step('Đường truyền tải: sàn, dầm, rồi <b>cột</b> xuống móng — đây là lực ta dùng để tính móng ở các chương sau.',
      [S.fadeOut(down.concat(up, [tDown, tUp]), { dur: 0.5 }), S.create(path, { delay: 0.6, dur: 1.4 }), S.create(foot, { delay: 1.8 }), S.write([tFoot, tPath], { delay: 2 })]);
    S.step('Vách hầm không đứng chơi vơi: phải có <b>dầm bao B20X40</b> đỡ ở chân — dầm này đóng vai trò móng của tường.',
      [S.write([tWall, tWallB]), S.indicate([beams[0], beams[1], walls[0], walls[1]], { dur: 1.4, delay: 0.5 })]);
    S.step('Cuối cùng, tại BASE ta gán <b>ngàm</b> cho chân cột: ngàm ngăn xoay. Nhà phố cứ gán ngàm hết, không suy nghĩ nhiều.',
      [S.fadeOut([tPath, tFoot], { dur: 0.4 }), S.create(fix, { delay: 0.4 }), S.write(tFix, { delay: 1 })]);
    S.step('<b>Tổng kết:</b> sàn hầm 150 mm là sàn treo; tải xuống và đẩy nổi đi vào dầm - cột; tường hầm có dầm đỡ; chân cột ngàm tại BASE.',
      [S.indicate([slab, col, path], { dur: 1.2 })], { wait: 1.5 });
  }
});
