/* Hoạt hình ch01 b2: các vùng giao diện Revit (sơ đồ khối) và thao tác điều hướng khung nhìn */
GeoAnim.register('ch01_giao_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function R(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var win = S.polygon(R(-7, 4.7, 7, -4.5), { color: K.grey, width: 2.5 });
    var zdef = [
      ['qat', R(-7, 4.7, 7, 4.2), 'Quick Access Toolbar', [0, 4.45]],
      ['rib', R(-7, 4.2, 7, 3.0), 'Ribbon', [0, 3.6]],
      ['opt', R(-7, 3.0, 7, 2.5), 'Options Bar', [0, 2.75]],
      ['pro', R(-7, 2.5, -4, -3.9), 'Properties', [-5.5, 0]],
      ['can', R(-4, 2.5, 4, -3.3), 'Vùng vẽ', [0, -0.4]],
      ['brw', R(4, 2.5, 7, -3.9), 'Project Browser', [5.5, 0]],
      ['vcb', R(-4, -3.3, 4, -3.9), 'View Control Bar', [0, -3.6]],
      ['sta', R(-7, -3.9, 7, -4.5), 'Thanh trạng thái', [0, -4.2]]
    ];
    var Z = {}, ZL = {}, zones = [], zlabs = [];
    zdef.forEach(function (d) {
      Z[d[0]] = S.polygon(d[1], { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.06 });
      ZL[d[0]] = S.text(d[3], d[2], { color: K.muted, size: d[0] === 'qat' || d[0] === 'sta' || d[0] === 'vcb' || d[0] === 'opt' ? 0.6 : 0.8 });
      zones.push(Z[d[0]]); zlabs.push(ZL[d[0]]);
    });
    var cRib = S.text([0, 1.2], 'Ribbon: gọi lệnh', { color: K.blue, size: 0.9 });
    var cPro = S.text([0, 0.4], 'Properties: xem và sửa thông số', { color: K.green, size: 0.9 });
    var cBrw = S.text([0, -0.4], 'Project Browser: mở bản vẽ', { color: K.orange, size: 0.9 });

    /* Properties: Instance và Type */
    var selRow = S.polygon(R(-6.8, 2.1, -4.2, 1.6), { color: K.green, fill: K.green, fillOpacity: 0.2 });
    var selT = S.text([-5.5, 1.85], 'Type Selector', { color: K.green, size: 0.65 });
    var inst = [S.text([-5.5, 0.9], 'Base Level', { color: K.text, size: 0.65 }), S.text([-5.5, 0.3], 'Top Offset', { color: K.text, size: 0.65 }), S.text([-5.5, -0.3], 'Comments', { color: K.text, size: 0.65 })];
    var instBox = S.polygon(R(-6.8, 1.2, -4.2, -0.65), { color: K.green, width: 1.5, dash: 6 });
    var btn = S.polygon(R(-6.4, -1.4, -4.6, -2.0), { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 2.5 });
    var btnT = S.text([-5.5, -1.7], 'Edit Type', { color: K.yellow, size: 0.7 });
    var capI = S.text([0, 1.0], 'Instance: chỉ đối tượng đang chọn', { color: K.green, size: 0.95 });
    var capT = S.text([0, 0.0], 'Type: mọi đối tượng cùng loại (b × h)', { color: K.yellow, size: 0.95 });
    var arrI = S.arrow([-3.8, 1.0], [-4.15, 0.3], { color: K.green, width: 2 });
    var arrT = S.arrow([-3.8, 0.0], [-4.5, -1.6], { color: K.yellow, width: 2 });

    /* khung nhìn: khối hộp + ViewCube */
    var C0 = [0, -0.2];
    function boxPts(dx, dy, left) {
      var fr = R(-0.9, -0.9, 0.9, 0.5);
      var top = [[-0.9, 0.5], [0.9, 0.5], [0.9 + dx, 0.5 + dy], [-0.9 + dx, 0.5 + dy]];
      var sx = left ? -0.9 : 0.9;
      var sd = [[sx, -0.9], [sx + dx, -0.9 + dy], [sx + dx, 0.5 + dy], [sx, 0.5]];
      return [fr, top, sd];
    }
    var b0 = boxPts(0.7, 0.6, false), b1 = boxPts(-0.8, 0.7, true);
    function tf(p) { return [p[0] * 1.6 - 0.8, (p[1] + 0.2) * 1.6 - 0.2 + 0.4]; }
    var bf = S.polygon(b0[0], { color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var bt = S.polygon(b0[1], { color: K.blue, fill: K.blue, fillOpacity: 0.5 });
    var bs = S.polygon(b0[2], { color: K.blue, fill: K.blue, fillOpacity: 0.18 });
    var bx = [bf, bt, bs];
    var cube = S.polygon(R(2.6, 2.3, 3.8, 1.1), { color: K.teal, width: 2, fill: K.teal, fillOpacity: 0.15 });
    var cubeT = S.text([3.2, 1.7], 'ViewCube', { color: K.teal, size: 0.6 });
    var navT = S.text([0, -2.5], '', { color: K.yellow, size: 0.95 });
    var nav1 = S.text([0, -2.5], 'Lăn chuột: phóng to, thu nhỏ', { color: K.yellow, size: 0.95 });
    var nav2 = S.text([0, -2.5], 'Giữ chuột giữa: dời khung nhìn', { color: K.yellow, size: 0.95 });
    var nav3 = S.text([0, -2.5], 'Shift + chuột giữa: xoay (3D)', { color: K.yellow, size: 0.95 });
    var end = S.tex([0, 1.2], '\\text{Ribbon} \\;+\\; \\text{Properties} \\;+\\; \\text{Project Browser}', { color: K.yellow, size: 0.95 });
    var end2 = S.text([0, 0.2], 'Cuộn, giữ chuột giữa, Shift + chuột giữa: điều hướng', { color: K.text, size: 0.85 });
    var end3 = S.text([0, -0.6], 'ZF: thu vừa màn hình', { color: K.muted, size: 0.85 });

    S.step('Cửa sổ Revit chia thành nhiều <b>vùng</b>. Ở đây ta vẽ sơ đồ khối, mỗi khối là một vùng làm việc.',
      [S.create(win, { dur: 1 }), S.lag(S.create(zones), 0.2, 0.6), S.lag(S.fadeIn(zlabs), 0.2, 1.2)]);
    S.step('Chỉ cần nhớ ba vùng: <b>Ribbon</b> để gọi lệnh, <b>Properties</b> để xem, sửa thông số, <b>Project Browser</b> để mở bản vẽ.',
      [S.set(Z.rib, { color: K.blue, fill: K.blue, fillOpacity: 0.2 }), S.set(Z.pro, { color: K.green, fill: K.green, fillOpacity: 0.2 }, { delay: 0.5 }),
        S.set(Z.brw, { color: K.orange, fill: K.orange, fillOpacity: 0.2 }, { delay: 1 }),
        S.fadeOut(ZL.can, { dur: 0.3 }), S.fadeIn(cRib, { delay: 0.2 }), S.fadeIn(cPro, { delay: 0.7 }), S.fadeIn(cBrw, { delay: 1.2 })]);
    S.step('Bảng Properties có hai lớp: tham số <b>Instance</b> áp dụng cho đối tượng đang chọn, nút <b>Edit Type</b> mở tham số <b>Type</b> cho cả loại.',
      [S.fadeOut([cRib, cPro, cBrw, ZL.pro], { dur: 0.4 }), S.create([selRow, instBox, btn], { delay: 0.4 }), S.fadeIn([selT, inst, btnT], { delay: 0.6 }),
        S.fadeIn(capI, { delay: 1.2 }), S.create(arrI, { delay: 1.4 }), S.fadeIn(capT, { delay: 2.2 }), S.create(arrT, { delay: 2.4 })]);
    S.step('Trong vùng vẽ, một khung nhìn 3D hiện ra cùng <b>ViewCube</b>. Lăn chuột để phóng to hay thu nhỏ quanh con trỏ.',
      [S.fadeOut([capI, capT, arrI, arrT], { dur: 0.4 }), S.create(bx, { delay: 0.4 }), S.fadeIn([cube, cubeT], { delay: 0.8 }),
        S.fadeIn(nav1, { delay: 1.2 }), S.scale(bx, 1.6, C0, { delay: 1.8, dur: 1.2 })]);
    S.step('Giữ chuột giữa rồi kéo để <b>dời</b> khung nhìn: hình không đổi, chỉ vị trí nhìn thay đổi.',
      [S.fadeOut(nav1, { dur: 0.3 }), S.fadeIn(nav2, { delay: 0.3 }), S.shift(bx, [-1.6, 0.4], { delay: 0.8, dur: 1.2 })]);
    S.step('Giữ <b>Shift</b> cùng chuột giữa để <b>xoay</b> trong 3D: ta nhìn khối từ phía khác. Bấm ViewCube cũng đổi hướng nhìn.',
      [S.fadeOut(nav2, { dur: 0.3 }), S.fadeIn(nav3, { delay: 0.3 }),
        S.transform(bf, b1[0].map(tf), { delay: 0.8, dur: 1.4 }), S.transform(bt, b1[1].map(tf), { delay: 0.8, dur: 1.4 }), S.transform(bs, b1[2].map(tf), { delay: 0.8, dur: 1.4 }),
        S.indicate(cube, { delay: 2.2, color: K.teal })]);
    S.step('<b>Tóm lại:</b> làm việc bằng ba vùng chính, và điều hướng khung nhìn bằng chuột: cuộn để thu phóng, chuột giữa để dời, Shift cộng chuột giữa để xoay.',
      [S.fadeOut([bx, cube, cubeT, nav3, win, zones, zlabs, selRow, instBox, btn, selT, inst, btnT], { dur: 0.5 }), S.write(end, { delay: 0.5 }), S.fadeIn(end2, { delay: 1.2 }), S.fadeIn(end3, { delay: 1.6 }), S.indicate(end, { delay: 2 })], { wait: 1 });
  }
});
