/* Hoạt hình ch09 b2: part mark trên assembly, bolt mark dạng nDd (số lỗ + D + đường kính lỗ), nét khuất */
GeoAnim.register('ch09_part_mark_bolt_mark', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var rect = function (x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
    var holeOf = function (d) { return d <= 24 ? d + 2 : d + 3; };
    var ell = function (cx, cy, rx, ry) { var a = []; for (var i = 0; i < 40; i++) a.push([cx + rx * Math.cos(i / 40 * 2 * Math.PI), cy + ry * Math.sin(i / 40 * 2 * Math.PI)]); return a; };
    var k = 7 / 6000, cx = -4;
    var yy = function (mm) { return -3.5 + mm * k; };

    /* --- cột SC-1 (phối cảnh phẳng) --- */
    var o = { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 3 };
    var shaft = S.polygon(rect(cx - 0.25, -3.5, cx + 0.25, 3.5), o);
    var base = S.polygon(rect(cx - 1, -3.78, cx + 1, -3.5), o);
    var pl1 = S.polygon(rect(cx + 0.25, yy(2765), cx + 0.9, yy(2985)), o);
    var pl2 = S.polygon(rect(cx + 0.25, yy(5765), cx + 0.9, yy(5985)), o);
    var parts = [shaft, base, pl1, pl2];
    var tagGA = S.text([3.2, 3.9], 'Bản vẽ GA', { color: K.blue, size: 1.1 });
    var scM = S.polygon(ell(-1.2, 0.5, 0.95, 0.4), { color: K.yellow, width: 2.5 });
    var scT = S.tex([-1.2, 0.5], '\\mathrm{SC\\text{-}1}', { color: K.yellow, size: 0.95 });
    var scAll = [scM, scT];
    var scNote = S.text([3.2, 0.5], 'ghi tên assembly', { color: K.yellow, size: 1 });

    /* --- part mark trên assembly --- */
    function mk(y, txt, fromX) {
      var lead = S.segment([fromX, y], [-1.7, y], { color: K.green, width: 2 });
      var e = S.polygon(ell(-0.8, y, 0.9, 0.34), { color: K.green, width: 2.5 });
      var t = S.tex([-0.8, y], '\\text{' + txt + '}', { color: K.green, size: 0.9 });
      return [lead, e, t];
    }
    var m1 = mk(1.5, 'H300-1', cx + 0.25), m2 = mk(yy(2875), 'P10-1', cx + 0.9), m3 = mk(yy(5875), 'P10-1', cx + 0.9), m4 = mk(-3.64, 'P16-1', cx + 1);
    var marks = [].concat(m1, m2, m3, m4);
    var tagAS = S.text([3.2, 3.9], 'Bản vẽ assembly', { color: K.green, size: 1.1 });
    var tb = S.polygon(rect(2.2, -4.6, 7.4, -3.6), { color: K.white, width: 2 });
    var tbT = S.text([4.8, -4.1], 'Khung tên: SC-1', { color: K.yellow, size: 1 });
    var nMark = S.text([3.2, 1.6], 'mark: bên phải', { color: K.green, size: 1 });
    var nDim = S.text([-7.7, 4.3], 'dim: bên trái', { color: K.orange, size: 1, anchor: 'left' });
    var nDimA = S.arrow([-5.9, 4.1], [-5.0, 3.0], { color: K.orange, width: 2.5 });
    var nTxt = S.text([3.2, 0.5], 'chữ cao 2,5 mm', { color: K.white, size: 1 });
    var colAll = parts.concat([tagGA, tagAS, tb, tbT, nMark, nDim, nDimA, nTxt, scNote]).concat(scAll).concat(marks);

    /* --- bolt mark nDd --- */
    var nv = S.value(3), dv = S.value(20), hv = S.value(22);
    var plate = S.polygon(rect(-6.6, -1.5, -1.6, 1.5), { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 3 });
    var hpos = [[-5.6, 0.6], [-4.1, 0.6], [-2.6, 0.6], [-5.6, -0.6], [-4.1, -0.6], [-2.6, -0.6]];
    var holes = hpos.map(function (p, i) {
      return S.circle(p, function () { return hv.s.v / 100; }, { color: K.green, width: 2.5, visible: function () { return i < nv.s.v - 0.5; } });
    });
    var bT = S.tex([-4.1, 2.4], function () { return '\\text{bu lông M}' + Math.round(dv.s.v); }, { color: K.white });
    var bn = S.tex([2.6, 1.9], function () { return String(Math.round(nv.s.v)); }, { color: K.blue, size: 1.8 });
    var bd = S.tex([3.5, 1.9], 'D', { color: K.white, size: 1.8 });
    var bh = S.tex([4.7, 1.9], function () { return String(Math.round(hv.s.v)); }, { color: K.green, size: 1.8 });
    var cn = S.text([2.6, 0.9], 'số lỗ', { color: K.blue, size: 0.9 });
    var cd = S.text([3.5, 0.9], 'chữ D', { color: K.white, size: 0.9 });
    var ch = S.text([4.9, 0.9], 'Ø lỗ', { color: K.green, size: 0.9 });
    var rl = S.tex([3.8, -0.4], function () { var d = Math.round(dv.s.v); return d <= 24 ? '\\text{lỗ} = ' + d + ' + 2 = ' + holeOf(d) : '\\text{lỗ} = ' + d + ' + 3 = ' + holeOf(d); }, { color: K.yellow, size: 0.95 });
    var rl2 = S.text([3.8, -1.6], 'xưởng đột theo Ø lỗ, không cần Ø bu lông', { color: K.muted, size: 0.9 });
    var bolt = [plate, bT, bn, bd, bh, cn, cd, ch, rl, rl2].concat(holes);

    /* --- nét khuất và hướng lắp dựng --- */
    var vis = S.polygon(rect(-6, -1.5, -2, 1.5), { color: K.white, width: 3, fill: K.white, fillOpacity: 0.08 });
    var hid = S.polygon(rect(-4.6, -1.0, -0.6, 2.0), { color: K.grey, width: 2.5, dash: 8 });
    var hh = [[-3.3, 0.5], [-1.9, 0.5]].map(function (p) { return S.circle(p, 0.2, { color: K.grey, width: 2, dash: 6 }); });
    var l1 = S.text([1.5, 2.6], 'nét liền: nhìn thấy', { color: K.white, size: 1, anchor: 'left' });
    var l2 = S.text([1.5, 1.6], 'nét đứt: bị che khuất', { color: K.grey, size: 1, anchor: 'left' });
    var yA = S.segment([2.4, -0.8], [3.2, -1.6], { color: K.yellow, width: 3 });
    var yB = S.segment([4.0, -0.8], [3.2, -1.6], { color: K.yellow, width: 3 });
    var yC = S.segment([3.2, -1.6], [3.2, -2.6], { color: K.yellow, width: 3 });
    var yT = S.text([3.2, -3.4], 'ký hiệu chữ Y: hướng lắp dựng', { color: K.yellow, size: 1 });
    var obj = [vis, hid, l1, l2, yA, yB, yC, yT].concat(hh);

    S.step('Trên bản vẽ <b>GA</b>, cột chỉ cần một tên chung: mark <b>assembly</b> SC-1, vì GA phục vụ việc lắp dựng.',
      [S.lag(S.create(parts), 0.2), S.write(tagGA, { delay: 0.5 }), S.create(scM, { delay: 1.2 }), S.write(scT, { delay: 1.4 }), S.write(scNote, { delay: 1.7 })]);
    S.step('Sang bản vẽ <b>assembly</b>, xưởng gia công từng tấm nên mỗi part có tên riêng (<b>part position</b>): H300-1, P10-1, P16-1. Tên SC-1 chuyển vào khung tên.',
      [S.fadeOut([tagGA, scNote], { dur: 0.4 }), S.set(parts, { color: K.green, fill: K.green }, { dur: 0.8 }), S.fadeOut(scAll, { dur: 0.5 }), S.write(tagAS, { delay: 0.5 }),
       S.lag(S.create(marks), 0.12, 0.6), S.create(tb, { delay: 1.5 }), S.write(tbT, { delay: 1.8 })]);
    S.step('Hai bản mã giống nhau dùng chung mark <b>P10-1</b>. Quy ước: <b>mark về bên phải, dim về bên trái</b>; chữ cao 2,5 mm trong khung ellipse.',
      [S.indicate([m2[2], m3[2]], { color: K.yellow }), S.write(nMark, { delay: 0.6 }), S.write(nDim, { delay: 1 }), S.create(nDimA, { delay: 1.3 }), S.write(nTxt, { delay: 1.8 })], { wait: 1 });
    S.step('Còn các <b>lỗ</b> thì sao? Xét một bản mã: ghi chú lỗ dạng <b>số lượng + D + đường kính lỗ</b>. Bu lông M20 có lỗ $20 + 2 = 22$, nên ghi <b>3D22</b>.',
      [S.fadeOut(colAll, { dur: 0.7 }), S.create(plate, { delay: 0.8 }), S.lag(S.create(holes), 0.2, 1.4), S.write(bT, { delay: 1.2 }),
       S.write([bn, bd, bh], { delay: 1.8 }), S.fadeIn([cn, cd, ch], { delay: 2.2 }), S.write(rl, { delay: 2.4 })]);
    S.step('Đổi sang bu lông M24: vẫn cộng 2, lỗ $24 + 2 = 26$, mark thành <b>3D26</b>. Lỗ trên tấm to ra.',
      [S.set(dv, { v: 24 }, { dur: 1.2 }), S.set(hv, { v: holeOf(24) }, { dur: 1.2 }), S.indicate(bh, { color: K.yellow, delay: 1.2 })]);
    S.step('Từ M27 trở lên cộng 3: lỗ $27 + 3 = 30$, mark <b>3D30</b>. Quy ước thường dùng; xưởng có thể quy định khác.',
      [S.set(dv, { v: 27 }, { dur: 1.2 }), S.set(hv, { v: holeOf(27) }, { dur: 1.2 }), S.indicate(rl, { color: K.yellow, delay: 1.2 })]);
    S.step('Thêm hàng lỗ thứ hai: số lỗ tăng thành 6, mark thành <b>6D30</b>. Chỉ có chữ số đầu đổi theo số lượng.',
      [S.set(nv, { v: 6 }, { dur: 1.5 }), S.indicate(bn, { color: K.yellow, delay: 1.5 })]);
    S.step('Cuối cùng là đường nét: <b>nét đứt</b> cho phần bị che (bản mã, lỗ phía sau), <b>nét liền</b> cho phần nhìn thấy, và ký hiệu chữ <b>Y</b> chỉ hướng lắp dựng.',
      [S.fadeOut(bolt, { dur: 0.7 }), S.create(vis, { delay: 0.8 }), S.create(hid, { delay: 1.2 }), S.lag(S.create(hh), 0.2, 1.8), S.write([l1, l2], { delay: 1.4 }),
       S.create([yA, yB, yC], { delay: 2.4 }), S.write(yT, { delay: 3 })]);
    S.step('<b>Tóm lại:</b> part mark (@PM) ghi từng part, bolt mark (@BM) ghi lỗ dạng <b>nDd</b> như 3D22, tab Object (@DUONG NET) phân biệt nét thấy, nét khuất.',
      [S.indicate([yT, l2], { dur: 1.2 })], { wait: 1.5 });
  }
});
