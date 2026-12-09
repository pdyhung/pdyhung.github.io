/* Hoạt hình ch02 bài 2: đo góc bằng thước đo góc, tính chất cộng góc */
GeoAnim.register('ch02_do_goc', {
  bbox: [-7, 5, 7, -4.4],
  build: function (S, K) {
    var O = [0, -3.2], R = 4.4;
    function on(d, l) { var a = d * Math.PI / 180; return [O[0] + (l || R) * Math.cos(a), O[1] + (l || R) * Math.sin(a)]; }
    var body = [S.arc(O, R, 0, 180, { color: K.grey, width: 3 }), S.segment([-R - 0.4, O[1]], [R + 0.4, O[1]], { color: K.grey, width: 3 })], d;
    var tickObjs = [], numObjs = [];
    for (d = 0; d <= 180; d += 10) tickObjs.push(S.segment(on(d, R - (d % 30 === 0 ? 0.4 : 0.25)), on(d, R), { color: K.grey, width: 2 }));
    for (d = 0; d <= 180; d += 30) numObjs.push(S.tex((function (q) { return [q[0], q[1] + (d % 180 === 0 ? 0.3 : 0)]; })(on(d, R - 0.85)), String(d), { color: K.muted, size: 0.75 }));
    var Op = S.point(O, { color: K.white, label: 'O', labelDir: [-0.2, -0.5] });
    var ox = S.segment(O, on(0, R + 0.6), { color: K.white, width: 4 });
    var lx = S.tex(on(0, R + 1.0), 'x', { color: K.white });
    var tY = S.value(65);
    var yEnd = function () { return on(tY.s.v, R + 0.6); };
    var oy = S.segment(O, yEnd, { color: K.orange, width: 4 });
    var ly = S.tex(function () { return on(tY.s.v, R + 1.0); }, 'y', { color: K.orange });
    var arcRead = S.arc(O, R + 0.15, 0, function () { return tY.s.v; }, { color: K.yellow, width: 6 });
    var rd = S.tex([-4.6, 3.9], function () { return '\\widehat{xOy}=' + S.fmt(tY.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    var A1 = 35, A2 = 100;
    var oz = S.segment(O, on(A2, R + 0.6), { color: K.purple, width: 4 });
    var lz = S.tex(on(A2, R + 1.0), 'z', { color: K.purple });
    var a1 = S.angle(on(0), O, function () { return on(tY.s.v); }, { r: 1.3, color: K.green, fill: K.green, fillOpacity: 0.25 });
    var a2 = S.angle(function () { return on(tY.s.v); }, O, on(A2), { r: 1.3, color: K.teal, fill: K.teal, fillOpacity: 0.25 });
    var a3 = S.arc(O, 2.2, 0, A2, { color: K.yellow, width: 3 });
    var t1 = S.tex([-4.9, 3.9], '\\widehat{xOy}=' + A1 + '^\\circ', { color: K.green });
    var t3 = S.tex([-4.9, 2.9], '\\widehat{xOz}=' + A2 + '^\\circ', { color: K.yellow });
    var t2 = S.tex([4.4, 3.9], '\\widehat{yOz}=' + A2 + '-' + A1 + '=' + (A2 - A1) + '^\\circ', { color: K.teal });
    var fm = S.tex([4.4, 2.7], '\\widehat{xOy}+\\widehat{yOz}=\\widehat{xOz}', { color: K.white, size: 0.95 });
    S.step('Đây là <b>thước đo góc</b>: nửa hình tròn chia từng độ, ghi số từ $0$ đến $180$.',
      [S.create(body, { dur: 1.4 }), S.lag(tickObjs.map(function (t) { return S.create(t, { dur: 0.3 }); }), 0.06), S.lag(numObjs.map(function (t) { return S.fadeIn(t); }), 0.2)], { wait: 1 });
    S.step('Cách đo góc $xOy$: đặt tâm thước trùng đỉnh $O$, xoay thước sao cho cạnh $Ox$ đi qua vạch $0$.',
      [S.create(Op), S.create(ox, { delay: 0.4 }), S.create(lx, { delay: 0.8 }), S.indicate(numObjs[0], { delay: 1.2 })]);
    S.step('Cạnh $Oy$ đi qua vạch nào thì đó là số đo góc. Ở đây $Oy$ chỉ vạch $' + 65 + '$, nên góc $xOy$ bằng $' + 65 + '^\\circ$.',
      [S.create(oy), S.create(ly, { delay: 0.6 }), S.create(arcRead, { delay: 0.9, dur: 1.2 }), S.write(rd, { delay: 1.6 })]);
    S.step('Quay $Oy$: vạch chỉ và số đo thay đổi theo. Đọc đúng thang bắt đầu từ vạch $0$ của $Ox$.',
      [S.set(tY, { v: 120 }, { dur: 2.2 }), S.set(tY, { v: 28 }, { dur: 2.6, delay: 2.4 }), S.set(tY, { v: A1 }, { dur: 1.2, delay: 5.2 })], { wait: 0.6 });
    S.step('Thêm tia $Oz$ chỉ vạch $' + A2 + '$. Tia $Oy$ nằm giữa $Ox$ và $Oz$, góc $yOz$ là phần còn lại: $' + A2 + '-' + A1 + '=' + (A2 - A1) + '^\\circ$.',
      [S.fadeOut([arcRead, rd]), S.create(oz, { delay: 0.3 }), S.create(lz, { delay: 0.6 }), S.create(a1, { delay: 1 }), S.create(a2, { delay: 1.5 }), S.create(a3, { delay: 2, dur: 1.2 }),
       S.write(t1, { delay: 1.2 }), S.write(t3, { delay: 2.4 }), S.write(t2, { delay: 2.4 })], { wait: 1 });
    S.step('<b>Tính chất cộng góc:</b> tia $Oy$ nằm giữa $Ox$, $Oz$ thì $\\widehat{xOy}+\\widehat{yOz}=\\widehat{xOz}$. Từ đó $\\widehat{yOz}=\\widehat{xOz}-\\widehat{xOy}$.',
      [S.write(fm), S.indicate([a1, a2], { delay: 0.8 }), S.indicate(a3, { delay: 1.4 }), S.indicate(fm, { delay: 1.6 })], { wait: 1.5 });
  }
});
