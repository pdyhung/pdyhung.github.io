/* Hoạt hình ch06 bài 2: biểu đồ bao mô-men và lực cắt của dầm một nhịp, tải đều w = 1,1g + 1,2p */
GeoAnim.register('ch06_bieu_do_bao', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = 4.5, g = 10, p = 5, w = 1.1 * g + 1.2 * p, c = 0.3, k0 = 2, i, x;
    var X0 = -L * k0 / 2, X1 = L * k0 / 2, yB = 3.7, base = 0.9, sc = 0.06, sv = 0.055;
    var Ms = w * L * L / 8, Mf = w * L * L / 12, Mh = w * L * L / 24, V0 = w * L / 2, Mface = Mh - V0 * c / 2;
    function X(v) { return X0 + v * k0; }
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    function mom(k, m) { return w * m * (L - m) / 2 - k * Mf; }
    function mpts(k, closed) {
      var a = closed ? [[X0, base]] : [];
      for (var j = 0; j <= 40; j++) { var m = L * j / 40; a.push([X(m), base - sc * mom(k, m)]); }
      if (closed) a.push([X1, base]);
      return a;
    }
    var kv = S.value(0);

    var beam = S.polygon(rect(X0, yB - 0.25, X1, yB + 0.25), { color: K.grey, fill: K.grey, fillOpacity: 0.2, width: 2.5 });
    var supL = S.polygon([[X0, yB - 0.25], [X0 - 0.3, yB - 0.8], [X0 + 0.3, yB - 0.8]], { color: K.muted, width: 2 });
    var supR = S.polygon([[X1, yB - 0.25], [X1 - 0.3, yB - 0.8], [X1 + 0.3, yB - 0.8]], { color: K.muted, width: 2 });
    var loads = [S.segment([X0, yB + 1.0], [X1, yB + 1.0], { color: K.blue, width: 2.5 })];
    for (i = 0; i <= 9; i++) {
      x = X0 + (X1 - X0) * i / 9;
      loads.push(S.arrow([x, yB + 1.0], [x, yB + 0.3], { color: K.blue, width: 2 }));
    }
    var lw = S.tex([4.75, yB + 0.7], 'w = ' + S.fmt(w, 1) + '\\ \\mathrm{kN/m}', { color: K.blue, size: 0.85, anchor: 'left' });
    var lL = S.tex([0, yB - 0.95], 'L = ' + S.fmt(L, 1) + '\\ \\mathrm{m}', { color: K.muted, size: 0.8 });

    var f1 = S.tex([0, -3.4], 'w = 1{,}1g + 1{,}2p = 1{,}1\\cdot' + g + ' + 1{,}2\\cdot' + p + ' = ' + S.fmt(w, 1) + '\\ \\mathrm{kN/m}', { color: K.blue, size: 0.9 });
    var axis = S.segment([X0, base], [X1, base], { color: K.white, width: 1.5 });
    var ghost0 = S.polyline(mpts(0, false), { color: K.muted, width: 2, dash: 8 });
    var ghost1 = S.polyline(mpts(1, false), { color: K.muted, width: 2, dash: 8 });
    var mfill = S.polygon(function () { return mpts(kv.s.v, true); }, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var lMid = S.tex(function () { return [0, base - sc * (Ms - kv.s.v * Mf) - 0.5]; },
      function () { return 'M_{\\text{nhịp}} = ' + S.fmt(Ms - kv.s.v * Mf, 1); }, { color: K.orange, size: 0.85 });
    var lGoi = S.tex(function () { return [X0 + 2.3, base + sc * kv.s.v * Mf + 0.45]; },
      function () { return 'M_{\\text{gối}} = -' + S.fmt(kv.s.v * Mf, 1); }, { color: K.orange, size: 0.85 });
    var unit = S.text([6.7, base + 0.6], '(kN·m)', { color: K.orange, size: 0.75 });
    var f2 = S.tex([0, -3.4], 'M = \\dfrac{wL^2}{8} = \\dfrac{' + S.fmt(w, 1) + '\\cdot' + S.fmt(L, 1) + '^2}{8} = ' + S.fmt(Ms, 1), { color: K.orange, size: 0.9 });
    var f3 = S.tex([0, -3.4], 'M_{\\text{gối}} = \\dfrac{wL^2}{12} = ' + S.fmt(Mf, 1) + ',\\quad M_{\\text{nhịp}} = \\dfrac{wL^2}{24} = ' + S.fmt(Mh, 1), { color: K.orange, size: 0.9 });
    var f4 = S.tex([0, -3.4], 'M_{\\text{gối}} = ' + S.fmt(Mh, 1) + ',\\quad M_{\\text{nhịp}} = ' + S.fmt(Ms - Mh, 1) + '\\quad (\\text{giữa hai cực trị})', { color: K.orange, size: 0.9 });

    var shear = S.polygon([[X0, base], [X0, base + sv * V0], [X1, base - sv * V0], [X1, base]], { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var lV1 = S.tex([X0 + 2, base + sv * V0 - 0.1], 'V = ' + S.fmt(V0, 1), { color: K.green, size: 0.85 });
    var lV2 = S.tex([X1 - 2, base - sv * V0 + 0.1], 'V = -' + S.fmt(V0, 1), { color: K.green, size: 0.85 });
    var f5 = S.tex([0, -3.4], 'V = \\dfrac{wL}{2} = \\dfrac{' + S.fmt(w, 1) + '\\cdot' + S.fmt(L, 1) + '}{2} = ' + S.fmt(V0, 1) + '\\ \\mathrm{kN}', { color: K.green, size: 0.9 });
    var face = S.segment([X0 + c * k0 / 2, base + 1.8], [X0 + c * k0 / 2, base - 0.3], { color: K.yellow, width: 2, dash: 6 });
    var colL = S.polygon(rect(X0 - c * k0 / 2, base - 0.3, X0 + c * k0 / 2, base + 1.8), { color: K.muted, fill: K.muted, fillOpacity: 0.25, width: 1.5 });
    var lFace = S.text([X0 + 1.9, base + 1.9], 'mép cột', { color: K.yellow, size: 0.7 });
    var f6 = S.tex([0, -3.4], 'M_{\\text{mép}} \\approx M_{\\text{trục}} - V\\dfrac{c}{2} = ' + S.fmt(Mh, 1) + ' - ' + S.fmt(V0, 1) + '\\cdot' + S.fmt(c / 2, 2) + ' = ' + S.fmt(Mface, 1), { color: K.yellow, size: 0.9 });
    var f7 = S.tex([0, -4.3], '\\text{Ba mặt cắt: gối trái, giữa nhịp, gối phải}', { color: K.yellow, size: 0.85 });

    S.step('Một dầm nhà phố nhịp $' + S.fmt(L, 1) + '$ m kê giữa hai cột, chịu tải đều của sàn truyền vào. Câu hỏi: dầm bị uốn và bị cắt ra sao?',
      [S.create(beam), S.create(supL, { delay: 0.2 }), S.create(supR, { delay: 0.2 }), S.create(loads, { delay: 0.5 }), S.write(lw, { delay: 1 }), S.write(lL, { delay: 1 })]);
    S.step('Tải tính toán gộp tĩnh tải và hoạt tải với hệ số của khóa: <b>$w = 1{,}1g + 1{,}2p = ' + S.fmt(w, 1) + '$ kN/m</b>.',
      [S.write(f1), S.indicate(loads[0], { delay: 1 })]);
    S.step('Nếu hai đầu <b>kê tự do</b>, mô-men là một parabol, lớn nhất giữa nhịp: $M = wL^2/8 = ' + S.fmt(Ms, 1) + '$ kN·m, vẽ về phía thớ chịu kéo.',
      [S.fadeOut(f1), S.create(axis), S.create(mfill, { delay: 0.3, dur: 1.5 }), S.write(lMid, { delay: 1.5 }), S.write(f2, { delay: 0.8 }), S.write(unit, { delay: 1.5 })]);
    S.step('Nếu hai đầu <b>ngàm cứng</b>, mô-men gối âm $wL^2/12$ kéo cả đường cong lên: giữa nhịp chỉ còn $wL^2/24$ nhưng gối rất lớn.',
      [S.fadeOut(f2), S.fadeIn(ghost0, { dur: 0.5 }), S.set(kv, { v: 1 }, { dur: 2.5, delay: 0.6 }), S.write(lGoi, { delay: 2.4 }), S.write(f3, { delay: 2.4 })], { wait: 0.8 });
    S.step('Khung thật nằm giữa hai cực trị: dầm bị cột kéo xoay một phần. Mọi tổ hợp tải đều cho đường cong <b>nằm trong hai biên</b>, đó chính là ý nghĩa của <b>biểu đồ bao</b>.',
      [S.fadeOut(f3), S.fadeIn(ghost1, { dur: 0.5 }), S.set(kv, { v: 0.5 }, { dur: 2, delay: 0.5 }), S.write(f4, { delay: 2 }), S.indicate(mfill, { delay: 2.2 })], { wait: 1 });
    S.step('Đổi sang <b>lực cắt</b> $V = wL/2 = ' + S.fmt(V0, 1) + '$ kN lớn nhất sát gối, bằng không giữa nhịp. Dữ liệu này dùng để tính thép đai.',
      [S.fadeOut([mfill, ghost0, ghost1, lMid, lGoi, unit, f4], { dur: 0.6 }), S.create(shear, { delay: 0.8, dur: 1.5 }), S.write(lV1, { delay: 2 }), S.write(lV2, { delay: 2 }), S.write(f5, { delay: 1.5 })], { wait: 0.8 });
    S.step('Nội lực tại <b>trục cột</b> có đỉnh nhọn vì phần dầm trong cột rất cứng. Ta lấy tại <b>mép cột</b>: $M_{\\text{mép}} \\approx M_{\\text{trục}} - V\\,c/2$ với $c = ' + S.fmt(c, 1) + '$ m.',
      [S.fadeOut([shear, lV1, lV2, f5], { dur: 0.6 }), S.create(colL, { delay: 0.7 }), S.fadeIn(mfill, { delay: 0.9 }), S.fadeIn(lMid, { delay: 1 }), S.create(face, { delay: 1.2 }), S.write(lFace, { delay: 1.4 }), S.write(f6, { delay: 1.6 })], { wait: 0.8 });
    S.step('Tóm lại: đọc <b>ba mặt cắt</b> trên biểu đồ bao, gối trái, giữa nhịp, gối phải. Mô-men dương ở bụng tính thép dưới, mô-men âm ở gối tính thép trên, lực cắt tính đai.',
      [S.write(f7), S.indicate([lMid, f6], { delay: 0.8 })], { wait: 1.2 });
  }
});
