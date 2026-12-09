/* Hoạt hình ch02 bài 3: vẽ góc có số đo cho trước, góc kề bù, tia phân giác */
GeoAnim.register('ch02_ve_goc', {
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
    var m = 50;
    var tM = S.value(0), tH = S.value(m);
    var M = S.point(function () { return on(tM.s.v); }, { color: K.orange, label: 'M', labelDir: [0.1, 0.45] });
    var om = S.segment(O, function () { return on(tM.s.v, R + 0.6); }, { color: K.orange, width: 4 });
    var am = S.angle(on(0), O, function () { return on(tM.s.v); }, { r: 1.3, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var tm = S.tex([-4.6, 3.9], '\\widehat{xOM}=' + m + '^\\circ', { color: K.yellow, size: 1.1 });
    var ox2 = S.segment(O, on(180, R + 0.6), { color: K.white, width: 3, dash: 8 });
    var lx2 = S.tex(on(180, R + 1.0), "x'", { color: K.white });
    var ab = S.angle(function () { return on(tM.s.v); }, O, on(180), { r: 2.2, color: K.pink, fill: K.pink, fillOpacity: 0.2 });
    var tb = S.tex([-3.9, 2.7], '\\widehat{MOx\'}=180^\\circ-' + m + '^\\circ=' + (180 - m) + '^\\circ', { color: K.pink });
    var ot = S.segment(O, function () { return on(tM.s.v / 2, R + 0.6); }, { color: K.green, width: 4 });
    var lt = S.tex(function () { return on(tM.s.v / 2, R + 1.0); }, 't', { color: K.green });
    var h1 = S.angle(on(0), O, function () { return on(tM.s.v / 2); }, { r: 2.0, color: K.green, fill: K.green, fillOpacity: 0.25 });
    var h2 = S.angle(function () { return on(tM.s.v / 2); }, O, function () { return on(tM.s.v); }, { r: 2.0, color: K.teal, fill: K.teal, fillOpacity: 0.25 });
    var th = S.tex([-4.6, 2.7], function () { return '\\widehat{xOt}=\\widehat{tOM}=' + S.fmt(tM.s.v / 2, 0) + '^\\circ'; }, { color: K.green, size: 0.95 });
    var thm = S.tex([-4.6, 3.9], function () { return '\\widehat{xOM}=' + S.fmt(tM.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 1.0 });
    var tm2 = S.tex([4.4, 3.9], '\\widehat{xOt}=\\tfrac12\\widehat{xOM}', { color: K.white, size: 0.95 });
    S.step('Muốn vẽ góc $xOM$ bằng $' + m + '^\\circ$: trước hết vẽ tia gốc $Ox$.',
      [S.create(Op), S.create(ox), S.create(lx, { delay: 0.5 })]);
    S.step('Đặt tâm thước trùng $O$, cạnh $Ox$ đi qua vạch $0$.',
      [S.create(body, { dur: 1.2 }), S.lag(tickObjs.map(function (t) { return S.create(t, { dur: 0.3 }); }), 0.05), S.lag(numObjs.map(function (t) { return S.fadeIn(t); }), 0.15)], { wait: 0.8 });
    S.step('Đánh dấu điểm $M$ ở vạch $' + m + '$ (đọc trên thang có vạch $0$ nằm trên $Ox$).',
      [S.create(M), S.set(tM, { v: m }, { dur: 2.4, delay: 0.4 })], { wait: 0.8 });
    S.step('Bỏ thước, vẽ tia $OM$. Góc $xOM$ chính là góc cần vẽ: $\\widehat{xOM}=' + m + '^\\circ$.',
      [S.fadeOut(body.concat(tickObjs, numObjs)), S.create(om, { delay: 0.5 }), S.create(am, { delay: 1 }), S.write(tm, { delay: 1.2 })]);
    S.step('Trên nửa mặt phẳng chứa $M$ chỉ có <b>đúng một</b> tia tạo với $Ox$ góc $' + m + '^\\circ$. Kéo dài $Ox$ về phía kia, ta được góc <b>kề bù</b> $\\widehat{MOx\'}=' + (180 - m) + '^\\circ$.',
      [S.create(ox2), S.create(lx2, { delay: 0.5 }), S.create(ab, { delay: 0.8 }), S.write(tb, { delay: 1.2 })], { wait: 1 });
    S.step('<b>Tia phân giác</b> $Ot$ chia góc $xOM$ thành hai góc bằng nhau, mỗi góc bằng $' + m + ' : 2=' + (m / 2) + '^\\circ$.',
      [S.fadeOut([ab, tb, ox2, lx2, tm]), S.create(ot, { delay: 0.6 }), S.create(lt, { delay: 0.9 }), S.create(h1, { delay: 1.2 }), S.create(h2, { delay: 1.5 }), S.write(thm, { delay: 1.2 }), S.write(th, { delay: 1.6 })], { wait: 1 });
    S.step('Mở rộng hoặc thu hẹp góc $xOM$: tia $Ot$ luôn nằm giữa và hai nửa góc luôn bằng nhau.',
      [S.set(tM, { v: 120 }, { dur: 2.4 }), S.set(tM, { v: 70 }, { dur: 2, delay: 2.6 }), S.write(tm2, { delay: 4 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> chỉ cần thước đo góc là vẽ được góc cho trước; tia phân giác chia góc làm đôi: $\\widehat{xOt}=\\widehat{tOM}=\\tfrac12\\widehat{xOM}$.',
      [S.indicate(tm2), S.indicate([h1, h2], { delay: 0.5 })], { wait: 1.5 });
  }
});
