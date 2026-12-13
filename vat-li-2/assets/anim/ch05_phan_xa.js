/* Hoạt hình ch05 bài 1: định luật phản xạ, ảnh qua gương phẳng, gương cao bằng nửa người */
GeoAnim.register('ch05_phan_xa', {
  bbox: [-8, 5.2, 8, -4.8],
  build: function (S, K) {
    var RAD = Math.PI / 180;
    var iv = S.value(40);
    function sn() { return Math.sin(iv.s.v * RAD); }
    function cs() { return Math.cos(iv.s.v * RAD); }
    var O = [0, 0], L = 4.2;
    var mirror = S.segment([-6.5, 0], [6.5, 0], { color: K.white, width: 5 });
    var hatch = [];
    for (var x = -6.5; x <= 6.5; x += 0.5) hatch.push(S.segment([x, 0], [x - 0.35, -0.35], { color: K.muted, width: 2 }));
    var normal = S.segment([0, -1.2], [0, 4.3], { color: K.grey, dash: 8, width: 2 });
    var nlab = S.text([0.25, 4.6], 'pháp tuyến', { color: K.muted, anchor: 'left' });
    var Ipt = S.point(O, { color: K.white, r: 5, label: 'I', labelDir: [0.3, -0.55] });
    var A = function () { return [-L * sn(), L * cs()]; };
    var R = function () { return [L * sn(), L * cs()]; };
    var inc = S.arrow(A, O, { color: K.blue, width: 3 });
    var ref = S.arrow(O, R, { color: K.orange, width: 3 });
    var angI = S.angle(A, O, [0, 3], { r: 1.1, color: K.blue, width: 2 });
    var angR = S.angle([0, 3], O, R, { r: 1.1, color: K.orange, width: 2 });
    var li = S.tex(function () { var a = iv.s.v * RAD / 2; return [-2.0 * Math.sin(a), 2.0 * Math.cos(a)]; }, 'i', { color: K.blue });
    var lr = S.tex(function () { var a = iv.s.v * RAD / 2; return [2.0 * Math.sin(a), 2.0 * Math.cos(a)]; }, "i'", { color: K.orange });
    var ro1 = S.tex([5.4, 3.7], function () { return 'i = ' + S.fmt(iv.s.v, 0) + '^\\circ'; }, { color: K.blue, size: 0.95 });
    var ro2 = S.tex([5.4, 2.8], function () { return "i' = " + S.fmt(iv.s.v, 0) + '^\\circ'; }, { color: K.orange, size: 0.95 });
    var law = S.tex([5.4, 1.6], "i' = i", { color: K.yellow, size: 1.3 });
    var groupA = [normal, nlab, Ipt, inc, ref, angI, angR, li, lr, ro1, ro2, law];

    /* phần B: ảnh qua gương phẳng */
    var Sp = [-3, 2.2], Spp = [-3, -2.2], M = [-3, 0];
    var ptS = S.point(Sp, { color: K.green, r: 6, label: 'S', labelDir: [-0.45, 0.3] });
    var ptSp = S.point(Spp, { color: K.teal, r: 6, label: "S'", labelDir: [-0.55, -0.3] });
    var rays = [], ext = [];
    [-0.6, 1.8].forEach(function (p) {
      var Pp = [p, 0];
      var dx = p - Sp[0], dy = -Sp[1] * -1; // hướng phản xạ (dx, 2.2)
      rays.push(S.arrow(Sp, Pp, { color: K.blue, width: 2.5 }));
      rays.push(S.arrow(Pp, [p + 1.1 * dx, 1.1 * 2.2], { color: K.orange, width: 2.5 }));
      ext.push(S.segment(Pp, Spp, { color: K.teal, dash: 7, width: 2 }));
    });
    var axis = S.segment(Sp, Spp, { color: K.grey, dash: 6, width: 1.5 });
    var tk1 = S.ticks(Sp, M, 1, { color: K.green });
    var tk2 = S.ticks(M, Spp, 1, { color: K.teal });
    var dl = S.tex([-3.6, 1.1], 'd', { color: K.green });
    var dpl = S.tex([-3.65, -1.1], "d'", { color: K.teal });
    var eqB = S.tex([4.6, -2.6], "d' = d,\\quad h' = h", { color: K.yellow, size: 1.15 });
    var groupB = [ptS, ptSp].concat(rays, ext, [axis, tk1, tk2, dl, dpl, eqB]);

    /* phần C: gương cao bằng nửa người */
    var Hm = 1.7, em = 1.6, sc = 6 / Hm, yf = -4.3, mx = 1.0;
    var Y = function (m) { return yf + m * sc; };
    var px = S.value(-5);
    var yt = Y((Hm + em) / 2), yb = Y(em / 2);
    var floor = S.segment([-7.5, yf], [7.5, yf], { color: K.muted, width: 2 });
    var mirV = S.segment([mx, yb], [mx, yt], { color: K.white, width: 5 });
    var body = S.segment(function () { return [px.s.v, yf]; }, function () { return [px.s.v, Y(Hm)]; }, { color: K.green, width: 5 });
    var head = S.point(function () { return [px.s.v, Y(Hm)]; }, { color: K.green, r: 8 });
    var eye = S.point(function () { return [px.s.v, Y(em)]; }, { color: K.white, r: 4 });
    var imgB = S.segment(function () { return [2 * mx - px.s.v, yf]; }, function () { return [2 * mx - px.s.v, Y(Hm)]; }, { color: K.teal, dash: 8, width: 4 });
    var imgH = S.point(function () { return [2 * mx - px.s.v, Y(Hm)]; }, { color: K.teal, r: 7 });
    var rayHead = S.polyline(function () { return [[px.s.v, Y(Hm)], [mx, yt], [px.s.v, Y(em)]]; }, { color: K.yellow, width: 2.5 });
    var rayFoot = S.polyline(function () { return [[px.s.v, yf], [mx, yb], [px.s.v, Y(em)]]; }, { color: K.orange, width: 2.5 });
    var extH = S.segment(function () { return [px.s.v, Y(em)]; }, function () { return [2 * mx - px.s.v, Y(Hm)]; }, { color: K.yellow, dash: 6, width: 1.5 });
    var extF = S.segment(function () { return [px.s.v, Y(em)]; }, function () { return [2 * mx - px.s.v, yf]; }, { color: K.orange, dash: 6, width: 1.5 });
    var lH = S.tex(function () { return [px.s.v - 0.7, (yf + Y(Hm)) / 2]; }, 'H', { color: K.green });
    var lTop = S.tex([mx + 1.7, yt + 0.4], '\\dfrac{e+H}{2}', { color: K.yellow, size: 0.85 });
    var lBot = S.tex([mx + 1.2, yb - 0.45], '\\dfrac{e}{2}', { color: K.orange, size: 0.85 });
    var lh = S.tex([mx + 1.35, (yt + yb) / 2], 'h = \\dfrac{H}{2}', { color: K.yellow, size: 1 });
    var num = S.tex([4.8, 4.3], 'H = ' + S.fmt(Hm, 2) + '\\ \\text{m},\\ e = ' + S.fmt(em, 2) + '\\ \\text{m}', { size: 0.85, color: K.text });
    var num2 = S.tex([4.8, 3.4], 'h = ' + S.fmt((Hm + em) / 2 - em / 2, 2) + '\\ \\text{m}', { color: K.yellow, size: 0.95 });
    var groupC = [floor, mirV, body, head, eye, imgB, imgH, rayHead, rayFoot, extH, extF, lH, lTop, lBot, lh, num, num2];

    var s1 = S.tex([0, 2.4], "i' = i", { color: K.blue, size: 1.6 });
    var s2 = S.tex([0, 0.8], "d' = d,\\quad h' = h,\\quad k = 1", { color: K.teal, size: 1.4 });
    var s3 = S.tex([0, -0.9], 'h_{\\min} = \\dfrac{H}{2}', { color: K.yellow, size: 1.5 });

    S.step('Một tia sáng <b>tới</b> gặp mặt gương phẳng tại điểm tới $I$. Ta dựng <b>pháp tuyến</b> — đường vuông góc với mặt gương tại $I$.',
      [S.create(mirror, { dur: 1 }), S.fadeIn(hatch, { dur: 0.6 }), S.create(normal, { delay: 0.6 }), S.fadeIn([nlab, Ipt], { delay: 1 }), S.create(inc, { delay: 1.3, dur: 1.2 })]);
    S.step('Tia sáng bị hắt lại thành <b>tia phản xạ</b>. Góc tới $i$ và góc phản xạ $i\'$ đều đo từ pháp tuyến, và chúng <b>bằng nhau</b>.',
      [S.create(ref, { dur: 1.2 }), S.create([angI, angR], { delay: 0.8 }), S.fadeIn([li, lr, ro1, ro2], { delay: 1.2 })]);
    S.step('Đổi hướng tia tới: góc tới tăng thì góc phản xạ tăng theo, lúc nào cũng $i\' = i$.',
      [S.write(law), S.set(iv, { v: 65 }, { dur: 2, ease: 'inOut' }), S.set(iv, { v: 35 }, { dur: 2, delay: 2.2, ease: 'inOut' }), S.set(iv, { v: 40 }, { dur: 1, delay: 4.4 })], { wait: 0.5 });
    S.step('Điểm sáng $S$ trước gương: hai tia phản xạ tỏa ra, nhưng <b>đường kéo dài ngược</b> của chúng gặp nhau sau gương tại $S\'$.',
      [S.fadeOut(groupA, { dur: 0.6 }), S.fadeIn(ptS, { delay: 0.6 }), S.lag(S.create(rays, { dur: 1 }), 0.4, 0.8), S.lag(S.create(ext, { dur: 1.2 }), 0.3, 2.4), S.fadeIn(ptSp, { delay: 3.3 })]);
    S.step('Mắt tưởng ánh sáng phát ra từ $S\'$: đó là <b>ảnh ảo</b>, nằm đối xứng với vật qua mặt gương, nên $d\' = d$ và ảnh bằng vật.',
      [S.create(axis), S.fadeIn([tk1, tk2, dl, dpl], { delay: 0.6 }), S.write(eqB, { delay: 1.2 })]);
    S.step('Muốn thấy toàn thân cần gương cao bao nhiêu? Người cao $H = ' + S.fmt(Hm, 2) + '$ m, mắt cao $e$; ảnh đứng sau gương, cùng khoảng cách.',
      [S.fadeOut(groupA.concat(groupB, [mirror]).concat(hatch), { dur: 0.6 }), S.fadeIn([floor, body, head, eye, lH, imgB, imgH], { delay: 0.7 }), S.create(mirV, { delay: 1 })]);
    S.step('Tia từ đỉnh đầu và từ chân tới mắt cắt gương tại trung điểm: mép trên cao $\\dfrac{e+H}{2}$, mép dưới cao $\\dfrac{e}{2}$. Gương dài $h = \\dfrac{H}{2} = ' + S.fmt(Hm / 2, 2) + '$ m.',
      [S.create([rayHead, rayFoot], { dur: 1.2 }), S.create([extH, extF], { delay: 1 }), S.fadeIn([lTop, lBot, lh, num, num2], { delay: 1.6 })]);
    S.step('Bước lại gần gương: các tia đổi hướng nhưng mép gương vẫn giữ nguyên. Chiều cao gương <b>không phụ thuộc</b> khoảng cách tới gương.',
      [S.set(px, { v: -2.5 }, { dur: 2.5, ease: 'inOut' }), S.set(px, { v: -5 }, { dur: 2, delay: 3, ease: 'inOut' })]);
    S.step('<b>Tóm lại:</b> $i\' = i$; ảnh qua gương phẳng là ảnh ảo, đối xứng và bằng vật; gương chỉ cần cao bằng <b>nửa</b> người.',
      [S.fadeOut(groupC.concat([mirV]), { dur: 0.6 }), S.write(s1, { delay: 0.6 }), S.write(s2, { delay: 1.5 }), S.write(s3, { delay: 2.4 }), S.indicate(s3, { delay: 3.5 })], { wait: 1.2 });
  }
});
