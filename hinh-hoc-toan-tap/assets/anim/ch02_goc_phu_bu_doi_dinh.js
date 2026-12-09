/* Hoạt hình ch02 bài 4: góc phụ nhau, kề bù, đối đỉnh */
GeoAnim.register('ch02_goc_phu_bu_doi_dinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var C = [-1.5, -0.3], L = 4;
    function on(d, l) { var a = d * Math.PI / 180; return [C[0] + (l || L) * Math.cos(a), C[1] + (l || L) * Math.sin(a)]; }
    var tP = S.value(35), tT = S.value(62);
    var Cp = S.point(C, { color: K.white, label: 'O', labelDir: [0.15, -0.5] });
    // phần A: góc phụ nhau
    var ax = S.segment(C, on(0), { color: K.white, width: 4 }), az = S.segment(C, on(90), { color: K.white, width: 4 });
    var ay = S.segment(C, function () { return on(tP.s.v); }, { color: K.orange, width: 4 });
    var aR = S.angle(on(0), C, on(90), { r: 0.45, right: true, color: K.white, width: 2 });
    var aA = S.angle(on(0), C, function () { return on(tP.s.v); }, { r: 1.5, color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var aB = S.angle(function () { return on(tP.s.v); }, C, on(90), { r: 1.5, color: K.green, fill: K.green, fillOpacity: 0.3 });
    var pA = S.tex([5.4, 2.8], function () { return '\\alpha=' + S.fmt(tP.s.v, 0) + '^\\circ'; }, { color: K.blue, size: 1.1 });
    var pB = S.tex([5.4, 1.5], function () { return '90^\\circ-\\alpha=' + S.fmt(90 - tP.s.v, 0) + '^\\circ'; }, { color: K.green, size: 1.0 });
    var pS = S.tex([5.4, 0.1], '\\alpha+(90^\\circ-\\alpha)=90^\\circ', { color: K.yellow, size: 0.9 });
    var gA = [ax, az, ay, aR, aA, aB, pA, pB, pS];
    // phần B: hai đường thẳng cắt nhau
    var E0 = on(0), E180 = on(180);
    var Et = function () { return on(tT.s.v); }, Eo = function () { return on(tT.s.v + 180); };
    var la = S.segment(E180, E0, { color: K.white, width: 4 }), lb = S.segment(Eo, Et, { color: K.white, width: 4 });
    var n1 = S.angle(E0, C, Et, { r: 0.9, color: K.blue, label: '1', fill: K.blue, fillOpacity: 0.3 });
    var n2 = S.angle(Et, C, E180, { r: 0.9, color: K.green, label: '2', fill: K.green, fillOpacity: 0.3 });
    var n3 = S.angle(E180, C, Eo, { r: 0.9, color: K.blue, label: '3', fill: K.blue, fillOpacity: 0.3 });
    var n4 = S.angle(Eo, C, E0, { r: 0.9, color: K.green, label: '4', fill: K.green, fillOpacity: 0.3 });
    var tx = 5.4;
    var q = function (k, y, col) { return S.tex([tx, y], function () { var v = (k % 2) ? tT.s.v : 180 - tT.s.v; return '\\widehat{' + k + '}=' + S.fmt(v, 0) + '^\\circ'; }, { color: col, size: 1.0 }); };
    var q1 = q(1, 3.3, K.blue), q2 = q(2, 2.2, K.green), q3 = q(3, 1.1, K.blue), q4 = q(4, 0, K.green);
    var bu = S.tex([tx, -1.4], '\\widehat{1}+\\widehat{2}=180^\\circ', { color: K.yellow, size: 0.95 });
    var bu2 = S.tex([tx, -2.5], '\\widehat{2}+\\widehat{3}=180^\\circ', { color: K.yellow, size: 0.95 });
    var dd = S.tex([tx, -3.8], '\\widehat{1}=\\widehat{3},\\ \\widehat{2}=\\widehat{4}', { color: K.white, size: 1.0 });

    S.step('Cho góc vuông $xOz$ và tia $Oy$ nằm trong góc. Hai góc $xOy=\\alpha$ và $yOz$ ghép lại thành góc vuông.',
      [S.create(Cp), S.create([ax, az]), S.create(aR, { delay: 0.5 }), S.create(ay, { delay: 0.9 }), S.create(aA, { delay: 1.3 }), S.create(aB, { delay: 1.6 }), S.write(pA, { delay: 1.4 }), S.write(pB, { delay: 1.8 })]);
    S.step('Quay $Oy$: góc này lớn lên bao nhiêu, góc kia nhỏ đi bấy nhiêu, tổng luôn bằng $90^\\circ$. Hai góc như vậy là <b>phụ nhau</b>.',
      [S.set(tP, { v: 65 }, { dur: 2 }), S.set(tP, { v: 20 }, { dur: 2.2, delay: 2.2 }), S.write(pS, { delay: 1 })], { wait: 1 });
    S.step('Hai đường thẳng cắt nhau tại $O$ tạo ra bốn góc. Hai góc cùng màu nằm đối diện nhau.',
      [S.fadeOut(gA), S.create([la, lb], { delay: 0.5 }), S.create([n1, n2, n3, n4], { delay: 1.2 }), S.write([q1, q2, q3, q4], { delay: 1.5 })]);
    S.step('Góc $1$ và góc $2$ có chung một cạnh, hai cạnh còn lại là hai tia đối nhau: đó là hai góc <b>kề bù</b>, tổng bằng $180^\\circ$.',
      [S.indicate([n1, n2]), S.write(bu, { delay: 0.8 })], { wait: 1 });
    S.step('Thay đổi góc giữa hai đường thẳng: góc $1$ luôn bằng góc $3$, góc $2$ luôn bằng góc $4$.',
      [S.set(tT, { v: 115 }, { dur: 2.2 }), S.set(tT, { v: 40 }, { dur: 2.6, delay: 2.4 }), S.set(tT, { v: 62 }, { dur: 1.4, delay: 5.2 })], { wait: 0.6 });
    S.step('Vì sao? $\\widehat{1}+\\widehat{2}=180^\\circ$ và $\\widehat{2}+\\widehat{3}=180^\\circ$, suy ra $\\widehat{1}=\\widehat{3}$. Ta nói hai góc <b>đối đỉnh</b> thì bằng nhau.',
      [S.write(bu2), S.indicate([n2, n3], { delay: 0.8 }), S.write(dd, { delay: 1.4 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> phụ nhau: tổng $90^\\circ$; bù nhau (kề bù): tổng $180^\\circ$; đối đỉnh: bằng nhau.',
      [S.indicate(dd), S.indicate(bu, { delay: 0.5 })], { wait: 1.5 });
  }
});
