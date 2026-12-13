/* Hoạt hình ch05 b3: Line cut đầu dầm tại mặt cột — chiều dài còn lại và khối lượng phần cắt */
GeoAnim.register('ch05_cat_cau_kien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = 3000, xc = 160, hb = 250, bf = 125, tf = 9, tw = 6, hc = 300;
    var sc = 1 / 250;                                         /* 1 đơn vị = 250 mm */
    var Ab = 2 * bf * tf + (hb - 2 * tf) * tw, g = Ab * 7850e-6;
    var rem = L - 2 * xc, kg = 2 * xc / 1000 * g;
    var half = L / 2 * sc, cut = xc * sc, hcw = hc / 2 * sc, hh = hb * sc / 2;
    var theta = 15, skew = bf * Math.tan(theta * Math.PI / 180);
    function f(x, d) { return S.fmt(x, d); }
    var colL = S.polygon([[-half - hcw, -3.6], [-half + hcw, -3.6], [-half + hcw, 3.6], [-half - hcw, 3.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 3 });
    var colR = S.polygon([[half - hcw, -3.6], [half + hcw, -3.6], [half + hcw, 3.6], [half - hcw, 3.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 3 });
    var axL = S.segment([-half, -3.9], [-half, 3.9], { color: K.muted, width: 1.5, dash: 10 });
    var axR = S.segment([half, -3.9], [half, 3.9], { color: K.muted, width: 1.5, dash: 10 });
    var xl = S.value(-half), xr = S.value(half);
    var beam = S.polygon(function () { return [[xl.s.v, -hh], [xr.s.v, -hh], [xr.s.v, hh], [xl.s.v, hh]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var tag = S.text([0, 1.4], 'dầm H250 — dài ' + L + ' mm (giữa hai tim cột)', { color: K.blue, size: 0.9 });
    var Ltex = S.tex([0, -1.6], 'L = ' + L + '\\ \\text{mm}', { color: K.white, size: 0.9 });
    var Lseg = S.segment([-half, -1.1], [half, -1.1], { color: K.white, width: 2 });
    var cL = S.line([-half + cut, -4], [-half + cut, 4], { color: K.yellow, width: 2.5, dash: 9 });
    var cR = S.line([half - cut, -4], [half - cut, 4], { color: K.yellow, width: 2.5, dash: 9 });
    var pA = S.point([-half + cut, 2.6], { color: K.yellow, label: '1', labelDir: [0.4, 0.3] });
    var pB = S.point([-half + cut, -2.6], { color: K.yellow, label: '2', labelDir: [0.4, -0.3] });
    var cTx = S.tex([-half + cut + 0.1, 3.9], 'x_c = ' + xc + '\\ \\text{mm}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var dropL = S.polygon([[-half, -hh], [-half + cut, -hh], [-half + cut, hh], [-half, hh]], { color: K.red, fill: K.red, fillOpacity: 0.55, width: 2 });
    var dropR = S.polygon([[half - cut, -hh], [half, -hh], [half, hh], [half - cut, hh]], { color: K.red, fill: K.red, fillOpacity: 0.55, width: 2 });
    var remSeg = S.segment([-half + cut, -2.0], [half - cut, -2.0], { color: K.green, width: 3 });
    var remTx = S.tex([0, -2.7], 'L - 2x_c = ' + L + ' - 2\\cdot' + xc + ' = ' + rem + '\\ \\text{mm}', { color: K.green, size: 0.95 });
    var kgTx = S.tex([0, -3.8], 'm = 2\\cdot' + f(xc / 1000, 2) + '\\cdot' + f(g, 2) + ' = ' + f(kg, 2) + '\\ \\text{kg}', { color: K.red, size: 0.95 });
    var gTx = S.text([0, -4.6], 'đơn trọng H250: g = ' + (+g.toFixed(2)).toString().replace('.', ',') + ' kg/m', { color: K.muted, size: 0.8 });

    S.step('Dầm H250 vẽ từ <b>tim cột này đến tim cột kia</b>, nên hai đầu đâm sâu vào cột.',
      [S.create(colL), S.create(colR), S.create(axL), S.create(axR), S.create(beam, { delay: 0.8 }), S.write(tag, { delay: 1.2 })]);
    S.step('Ngoài công trường dầm phải dừng sát mặt cột. Chiều dài hiện tại: $L = ' + L + '$ mm.',
      [S.create(Lseg), S.write(Ltex, { delay: 0.6 })]);
    S.step('<b>Line cut</b>: vẽ đường dựng (construction line) ở mép cần cắt, rồi bấm hai điểm trên đường đó.',
      [S.create(cL), S.lag([S.create(pA), S.create(pB)], 0.4, 0.6), S.write(cTx, { delay: 1.2 })]);
    S.step('Bấm vào <b>phía bị cắt</b>, phần màu đỏ: Tekla cắt ngay phần dầm nằm trong cột.',
      [S.fadeIn(dropL), S.set(xl, { v: -half + cut, delay: 1, dur: 1 }), S.fadeOut(dropL, { delay: 1.8, dur: 0.5 })]);
    S.step('Lặp lại ở đầu kia. Đường cắt cách tim cột $x_c = ' + xc + ' \\ge h_c/2 = ' + hc / 2 + '$ mm nên không đâm vào cột.',
      [S.create(cR), S.fadeIn(dropR, { delay: 0.5 }), S.set(xr, { v: half - cut, delay: 1.4, dur: 1 }), S.fadeOut(dropR, { delay: 2.2, dur: 0.5 }), S.fadeOut([Ltex, Lseg], { delay: 1 })]);
    S.step('Chiều dài còn lại của dầm: $L - 2x_c = ' + rem + '$ mm.',
      [S.fadeOut(tag), S.create(remSeg), S.write(remTx, { delay: 0.5 })]);
    S.step('Phần thép bị cắt bỏ: $2 x_c\\, g = ' + f(kg, 2) + '$ kg. Cắt xiên góc $' + theta + '^\\circ$ thì hai mép cánh lệch nhau $b_f\\tan\\theta \\approx ' + f(skew, 1) + '$ mm.',
      [S.write(gTx), S.write(kgTx, { delay: 0.5 })]);
    S.step('<b>Tóm lại:</b> liên kết thư viện tự cắt; liên kết giữa nhịp phải cắt tay bằng Line cut, Polygon cut, Part cut hoặc Fitting. Dùng số từ bản vẽ.',
      [S.indicate([remTx, kgTx], { dur: 1.2 })], { wait: 1.5 });
  }
});
