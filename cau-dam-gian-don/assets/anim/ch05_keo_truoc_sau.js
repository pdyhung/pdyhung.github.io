/* Hoạt hình ch05 bài 1: kéo trước và kéo sau */
GeoAnim.register('ch05_keo_truoc_sau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var fpu = 1860, fpj = 0.75 * fpu, A1 = 98.7;
    var Pj = 12 * A1 * fpj / 1000, Ptot = 4 * Pj;
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var gOp = { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 };
    /* hình mở đầu */
    var beam0 = S.polygon(rect(-6, -0.7, 6, 0.7), gOp);
    var sup1 = S.polygon([[-5.5, -0.7], [-6, -1.3], [-5, -1.3]], { color: K.white, width: 2 });
    var sup2 = S.polygon([[5.5, -0.7], [5, -1.3], [6, -1.3]], { color: K.white, width: 2 });
    var load = S.arrow([0, 3.2], [0, 0.85], { color: K.red, width: 4 });
    var loadT = S.tex([0.9, 3], 'Q', { color: K.red, size: 1 });
    var cracks = [];
    [-1.4, -0.7, 0, 0.7, 1.4].forEach(function (x) { cracks.push(S.polyline([[x, -0.7], [x + 0.08, -0.2], [x - 0.05, 0.2]], { color: K.red, width: 3 })); });
    var crackT = S.text([0, -2.2], 'Thớ dưới bị kéo nên nứt sớm', { color: K.red });
    var pa1 = S.arrow([-7.6, 0], [-6.2, 0], { color: K.green, width: 4 });
    var pa2 = S.arrow([7.6, 0], [6.2, 0], { color: K.green, width: 4 });
    var strand0 = S.segment([-6, -0.4], [6, -0.4], { color: K.yellow, width: 3 });
    var nenT = S.text([0, -2.2], 'Nén sẵn bằng cáp cường độ cao', { color: K.green });
    /* hàng A: kéo trước */
    var tA = S.text([-7.4, 3.3], '<b>KÉO TRƯỚC</b>', { color: K.blue, anchor: 'left' });
    var bedL = S.polygon(rect(-7.4, 0.9, -6.6, 2.7), { color: K.white, fill: K.white, fillOpacity: 0.5 });
    var bedR = S.polygon(rect(6.6, 0.9, 7.4, 2.7), { color: K.white, fill: K.white, fillOpacity: 0.5 });
    var strandA = S.segment([-6.6, 1.8], [6.6, 1.8], { color: K.yellow, width: 3 });
    var jA1 = S.arrow([-6.5, 3.0], [-7.4, 3.0], { color: K.yellow, width: 3 });
    var jA2 = S.arrow([6.5, 3.0], [7.4, 3.0], { color: K.yellow, width: 3 });
    var beamA = S.polygon(rect(-6, 1.2, 6, 2.4), gOp);
    var cA1 = S.arrow([-7.4, 1.8], [-6.2, 1.8], { color: K.green, width: 4 });
    var cA2 = S.arrow([7.4, 1.8], [6.2, 1.8], { color: K.green, width: 4 });
    var lA1 = S.text([0, 0.45], '1. Căng cáp giữa hai bệ neo', { color: K.yellow });
    var lA2 = S.text([0, 0.45], '2. Đổ bê tông bao quanh cáp', { color: K.grey });
    var lA3 = S.text([0, 0.45], '3. Cắt cáp: lực truyền nhờ dính bám', { color: K.green });
    /* hàng B: kéo sau */
    var tB = S.text([-7.4, -0.5], '<b>KÉO SAU</b>', { color: K.teal, anchor: 'left' });
    var beamB = S.polygon(rect(-6, -3, 6, -1.8), gOp);
    var duct = S.path(function () { var p = []; for (var i = 0; i <= 24; i++) { var x = -6 + i * 0.5; p.push([x, -2.75 + 0.65 * Math.pow(x / 6, 2)]); } return p; }, { color: K.teal, width: 5, dash: 6 });
    var tendon = S.path(function () { var p = []; for (var i = 0; i <= 24; i++) { var x = -6 + i * 0.5; p.push([x, -2.75 + 0.65 * Math.pow(x / 6, 2)]); } return p; }, { color: K.yellow, width: 3 });
    var anL = S.polygon(rect(-6.25, -2.4, -6, -1.8), { color: K.orange, fill: K.orange, fillOpacity: 0.8 });
    var anR = S.polygon(rect(6, -2.4, 6.25, -1.8), { color: K.orange, fill: K.orange, fillOpacity: 0.8 });
    var jB = S.arrow([-6.3, -2.1], [-7.6, -2.1], { color: K.yellow, width: 4 });
    var lB1 = S.text([0, -3.8], '1. Đổ bê tông, chừa sẵn ống ghen', { color: K.teal });
    var lB2 = S.text([0, -3.8], '2. Luồn cáp, kích căng rồi neo', { color: K.yellow });
    /* kết quả */
    var f1 = S.tex([0, 4.5], 'P_j = n\\,A_{ps1}\\,f_{pj} = 12 \\cdot 98{,}7 \\cdot 1395 \\approx ' + S.fmt(Pj, 0) + '\\ \\text{kN}', { color: K.yellow, size: 0.95 });
    var f2 = S.tex([0, 3.9], '4\\ \\text{bó:}\\ ' + S.fmt(Ptot, 0) + '\\ \\text{kN}\\quad (f_{pj} = 0{,}75 f_{pu})', { color: K.white, size: 0.9 });

    S.step('Dầm bê tông chịu uốn: thớ dưới bị <b>kéo</b>, mà bê tông chịu kéo rất kém nên nứt sớm.',
      [S.create(beam0), S.create([sup1, sup2]), S.create(load, { delay: 0.6 }), S.write(loadT, { delay: 1 }), S.lag(S.create(cracks, { dur: 0.5 }), 0.15, 1.6), S.write(crackT, { delay: 2.4 })]);
    S.step('Cách khắc phục: <b>nén sẵn</b> dầm bằng sợi thép cường độ cao đã căng. Tải trọng sau đó chỉ làm giảm bớt ứng suất nén.',
      [S.fadeOut([cracks, load, loadT, crackT].flat ? [].concat(cracks, [load, loadT, crackT]) : cracks), S.create(strand0, { delay: 0.5 }), S.create([pa1, pa2], { delay: 1 }), S.write(nenT, { delay: 1.4 })]);
    S.step('Có hai cách nén. <b>Kéo trước</b>: căng tao cáp giữa hai bệ neo trên bãi đúc…',
      [S.fadeOut([beam0, sup1, sup2, strand0, pa1, pa2, nenT]), S.write(tA, { delay: 0.5 }), S.fadeIn([bedL, bedR], { delay: 0.6 }), S.create(strandA, { delay: 0.9 }), S.create([jA1, jA2], { delay: 1.5 }), S.write(lA1, { delay: 1.6 })]);
    S.step('…rồi mới <b>đổ bê tông</b> bao quanh cáp.',
      [S.fadeOut(lA1, { dur: 0.3 }), S.fadeIn(beamA, { dur: 1 }), S.fadeOut([jA1, jA2], { dur: 0.4 }), S.write(lA2, { delay: 0.5 })]);
    S.step('Khi bê tông đủ cường độ, <b>cắt cáp</b> khỏi bệ: cáp muốn co lại và truyền lực vào bê tông nhờ <b>lực dính bám</b>.',
      [S.fadeOut([lA2, bedL, bedR], { dur: 0.5 }), S.create([cA1, cA2], { delay: 0.6 }), S.write(lA3, { delay: 0.8 })]);
    S.step('<b>Kéo sau</b>: đổ bê tông trước, chừa sẵn <b>ống ghen</b> cong theo đường cáp.',
      [S.write(tB), S.fadeIn(beamB, { delay: 0.4 }), S.create(duct, { delay: 1, dur: 1.4 }), S.write(lB1, { delay: 1.4 })]);
    S.step('Bê tông đủ cứng thì luồn bó cáp vào ống, <b>kích</b> căng từ đầu dầm rồi giữ bằng <b>neo</b>; sau đó bơm vữa vào ống.',
      [S.fadeOut(lB1, { dur: 0.3 }), S.create(tendon, { dur: 1.4 }), S.fadeIn([anL, anR], { delay: 1.2 }), S.create(jB, { delay: 1.6 }), S.write(lB2, { delay: 1.8 })]);
    S.step('Lực kích một bó 12 tao với $f_{pj} = 0{,}75 f_{pu} = ' + S.fmt(fpj, 0) + '$ MPa là <b>' + S.fmt(Pj, 0) + ' kN</b>; bốn bó của dầm 33 m là ' + S.fmt(Ptot, 0) + ' kN.',
      [S.write(f1), S.write(f2, { delay: 1 })]);
    S.step('Dầm 33 m có cáp cong nên chọn <b>kéo sau</b>: kéo trước thường cho cáp thẳng, hợp dầm ngắn đúc hàng loạt.',
      [S.indicate(f1, { dur: 1.2 }), S.indicate(beamB, { color: K.teal, dur: 1.2 })], { wait: 1.5 });
  }
});
