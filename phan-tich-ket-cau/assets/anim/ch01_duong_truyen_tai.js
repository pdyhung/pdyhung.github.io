/* Hoạt hình ch01 bài 3: đường truyền tải trong nhà khung ba tầng — sàn → dầm → cột → móng → nền */
GeoAnim.register('ch01_duong_truyen_tai', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var X = [-5.5, 0, 5.5], G = -2.9, F = [-1.0, 0.85, 2.6];   // trục cột, mặt đất, cao độ ba sàn
    var ground = S.segment([-8, G], [8, G], { color: K.grey, width: 2 });
    var cols = [], beams = [], slabs = [], i, j;
    X.forEach(function (x) { var c = []; var y0 = G; F.forEach(function (y) { c.push(S.segment([x, y0], [x, y], { color: K.white, width: 5 })); y0 = y; }); cols.push(c); });
    F.forEach(function (y) {
      beams.push([S.segment([X[0], y], [X[1], y], { color: K.white, width: 4 }), S.segment([X[1], y], [X[2], y], { color: K.white, width: 4 })]);
      slabs.push(S.polygon([[X[0] - 0.6, y], [X[2] + 0.6, y], [X[2] + 0.6, y + 0.18], [X[0] - 0.6, y + 0.18]], { color: K.grey, fill: K.grey, fillOpacity: 0.45, width: 1 }));
    });
    var foots = X.map(function (x) { return S.polygon([[x - 0.9, G - 0.15], [x + 0.9, G - 0.15], [x + 0.9, G - 0.65], [x - 0.9, G - 0.65]], { color: K.white, fill: K.grey, fillOpacity: 0.5, width: 2 }); });
    function rain(y) {
      var a = [];
      for (var k = 0; k <= 14; k++) { var x = X[0] - 0.4 + (X[2] - X[0] + 0.8) * k / 14; a.push(S.arrow([x, y + 1.0], [x, y + 0.25], { color: K.red, width: 2 })); }
      return a;
    }
    var q3 = rain(F[2]), q2 = rain(F[1]), q1 = rain(F[0]);
    var lq = S.tex([-7.2, F[2] + 0.75], 'q\\ (\\text{kN/m}^2)', { color: K.red, size: 0.75 });
    function drops(y) { return X.map(function (x) { return S.arrow([x, y - 0.05], [x, y - 0.75], { color: K.orange, width: 4 }); }); }
    var d3 = drops(F[2]);
    var lab = [], Nv = [168, 336, 504];
    F.forEach(function (y, k) { lab.push(S.tex([X[1] + 1.05, (k ? F[k - 1] : G) + (y - (k ? F[k - 1] : G)) / 2], 'N = ' + Nv[2 - k], { color: K.yellow, size: 0.7 })); });
    var soil = [];
    X.forEach(function (x) { for (var k = 0; k <= 4; k++) { var xx = x - 0.8 + 0.4 * k; soil.push(S.arrow([xx, G - 1.3], [xx, G - 0.72], { color: K.green, width: 2 })); } });
    var path = S.tex([0, 4.3], '\\text{sàn} \\;\\to\\; \\text{dầm} \\;\\to\\; \\text{cột} \\;\\to\\; \\text{móng} \\;\\to\\; \\text{nền đất}', { color: K.yellow, size: 0.85 });
    S.step('Mặt cắt một nhà khung ba tầng, hai nhịp: các cột thẳng đứng, dầm đỡ sàn ở mỗi tầng, móng nằm dưới mặt đất.',
      [S.create(ground), S.create([].concat.apply([], cols), { delay: 0.3 }), S.create([].concat.apply([], beams), { delay: 0.9 }), S.create(slabs, { delay: 1.3 }), S.create(foots, { delay: 1.6 })], { wait: 0.3 });
    S.step('Tải trên sàn mái (trọng lượng sàn, lớp hoàn thiện, người, đồ đạc…) được tính theo đơn vị kN trên mét vuông.',
      [S.create(q3), S.write(lq, { delay: 0.6 })]);
    S.step('Bản sàn uốn và truyền tải về các <b>dầm</b> bao quanh nó. Mỗi dầm nhận phần tải trên diện tích chịu tải của mình, thành tải phân bố kN/m.',
      [S.indicate(beams[2]), S.set(beams[2], { color: K.yellow }, { delay: 0.5 }), S.set(slabs[2], { fill: K.red, fillOpacity: 0.3 })], { wait: 0.4 });
    S.step('Hai đầu dầm tựa lên <b>cột</b>: phản lực dầm trở thành lực dọc nén truyền xuống cột tầng trên cùng.',
      [S.create(d3), S.set([cols[0][2], cols[1][2], cols[2][2]], { color: K.orange }, { delay: 0.6 }), S.write(lab[2], { delay: 0.9 })], { wait: 0.3 });
    S.step('Các tầng dưới cũng chịu tải sàn như vậy. Cột ở tầng dưới gánh tải của <b>mọi tầng phía trên</b>, nên lực dọc tăng dần về phía chân cột.',
      [S.fadeOut(d3), S.create(q2), S.set(beams[1], { color: K.yellow }, { delay: 0.4 }), S.set([cols[0][1], cols[1][1], cols[2][1]], { color: K.orange, width: 6.5 }, { delay: 0.8 }), S.write(lab[1], { delay: 1 }),
        S.create(q1, { delay: 1.6 }), S.set(beams[0], { color: K.yellow }, { delay: 2 }), S.set([cols[0][0], cols[1][0], cols[2][0]], { color: K.red, width: 8 }, { delay: 2.4 }), S.write(lab[0], { delay: 2.6 })], { wait: 0.4 });
    S.step('Ví dụ với cột giữa nhận 168 kN mỗi sàn: cột tầng ba chịu 168 kN, tầng hai 336 kN, tầng một 504 kN (chưa kể trọng lượng bản thân cột và dầm).',
      [S.indicate(lab)], { wait: 0.6 });
    S.step('Cuối cùng <b>móng</b> trải lực dọc chân cột ra một diện tích lớn hơn, để áp lực lên <b>nền đất</b> không vượt quá sức chịu của đất.',
      [S.set(foots, { fill: K.orange, fillOpacity: 0.55 }), S.create(soil, { delay: 0.4 }), S.write(path, { delay: 1.2 })], { wait: 1.2 });
  }
});
