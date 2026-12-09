/* Hoạt hình ch10 bài 6: hợp của hai phép đối xứng trục = tịnh tiến (trục song song) hoặc quay (trục cắt nhau) */
GeoAnim.register('ch10_to_hop', {
  bbox: [-8, 5, 8, -5],
  grid: true,
  build: function (S, K) {
    var D2R = Math.PI / 180;
    // chữ F: hình không đối xứng, để thấy rõ chiều bị lật và giữ
    var F0 = [[0, 0], [0.6, 0], [0.6, 1.1], [1.5, 1.1], [1.5, 1.7], [0.6, 1.7], [0.6, 2.4], [1.8, 2.4], [1.8, 3], [0, 3]];
    function place(sc, ox, oy) { return F0.map(function (p) { return [ox + p[0] * sc, oy + p[1] * sc]; }); }
    // lật quanh trục qua điểm Q, góc a; t từ 0 (gốc) đến 1 (ảnh)
    function refl(p, Q, a, t) {
      var n = [-Math.sin(a * D2R), Math.cos(a * D2R)], sd = (p[0] - Q[0]) * n[0] + (p[1] - Q[1]) * n[1], k = sd * (1 - Math.cos(Math.PI * t));
      return [p[0] - k * n[0], p[1] - k * n[1]];
    }
    // ---- Cảnh 1: hai trục song song x = -2 và x = 1 (h = 3)
    var X1 = -2, X2 = 1, h = X2 - X1;
    var Fa = place(0.9, -4.6, -1.35);
    var s1 = S.value(0), s2 = S.value(0);
    var d1 = S.line([X1, 0], [X1, 1], { color: K.teal, width: 3 }), d2 = S.line([X2, 0], [X2, 1], { color: K.purple, width: 3 });
    var t1 = S.tex([X1 - 0.5, 4.5], 'd_1', { color: K.teal, size: 1.2 }), t2 = S.tex([X2 + 0.5, 4.5], 'd_2', { color: K.purple, size: 1.2 });
    var hb = S.arrow([X1, 3.7], [X2, 3.7], { color: K.white, width: 2 }), hb2 = S.arrow([X2, 3.7], [X1, 3.7], { color: K.white, width: 2 });
    var ht = S.tex([(X1 + X2) / 2, 4.2], 'h = ' + h, { color: K.white, size: 1.0 });
    var fo = S.polygon(Fa, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var f1 = S.polygon(function () { return Fa.map(function (p) { return refl(p, [X1, 0], 90, s1.s.v); }); }, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var Fb = Fa.map(function (p) { return refl(p, [X1, 0], 90, 1); });
    var f2 = S.polygon(function () { return Fb.map(function (p) { return refl(p, [X2, 0], 90, s2.s.v); }); }, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var Fc = Fb.map(function (p) { return refl(p, [X2, 0], 90, 1); });
    var shift = Fc[0][0] - Fa[0][0];
    var tv = S.arrow([Fa[0][0] + 0.9, -2.6], [Fa[0][0] + 0.9 + shift, -2.6], { color: K.yellow, width: 4 });
    var tvt = S.tex([Fa[0][0] + 0.9 + shift / 2, -3.4], '2h = ' + shift, { color: K.yellow, size: 1.2 });
    var comp1 = S.tex([-5.2, -4.4], 'Đ_{d_2}\\circ Đ_{d_1} = T_{\\vec v},\\;\\; |\\vec v| = 2h', { color: K.white, size: 1.0, anchor: 'left' });
    // ---- Cảnh 2: hai trục cắt nhau tại O, góc φ = 30°
    var ph = 30, O = [0, 0];
    var Ga = place(0.5, 0.9, 1.5);
    var u1 = S.value(0), u2 = S.value(0);
    var e1 = S.line(O, [1, 0], { color: K.teal, width: 3 }), e2 = S.line(O, [Math.cos(ph * D2R), Math.sin(ph * D2R)], { color: K.purple, width: 3 });
    var te1 = S.tex([-6.6, -0.5], 'd_1', { color: K.teal, size: 1.2 }), te2 = S.tex([-5.2, -3.0 * 0 - 3.4], 'd_2', { color: K.purple, size: 1.2 });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.45] });
    var aphi = S.angle([1, 0], Op, [Math.cos(ph * D2R), Math.sin(ph * D2R)], { r: 1.5, color: K.yellow, label: '\\varphi', fill: K.yellow, fillOpacity: 0.2 });
    var go = S.polygon(Ga, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var g1 = S.polygon(function () { return Ga.map(function (p) { return refl(p, O, 0, u1.s.v); }); }, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var Gb = Ga.map(function (p) { return refl(p, O, 0, 1); });
    var g2 = S.polygon(function () { return Gb.map(function (p) { return refl(p, O, ph, u2.s.v); }); }, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var Gc = Gb.map(function (p) { return refl(p, O, ph, 1); });
    var a0 = Math.atan2(2.2, 1.3) / D2R;
    var rarc = S.arc(O, 4.0, a0, a0 + 2 * ph, { color: K.yellow, width: 4 });
    var rt = S.tex([4.5 * Math.cos((a0 + ph) * D2R), 4.5 * Math.sin((a0 + ph) * D2R)], '2\\varphi = ' + (2 * ph) + '^\\circ', { color: K.yellow, size: 1.3 });
    var comp2 = S.tex([-5.2, -4.4], 'Đ_{d_2}\\circ Đ_{d_1} = Q_{(O,\\,2\\varphi)}', { color: K.white, size: 1.1, anchor: 'left' });
    var fin = S.tex([0, -4.4], '\\text{Hai phép dời hình liên tiếp vẫn là phép dời hình}', { color: K.yellow, size: 1.0 });

    S.step('Một chữ $F$ không có tính đối xứng: nhờ vậy ta thấy rõ khi nó bị <b>lật</b> hay chỉ bị dịch. Ta sẽ lật nó liên tiếp qua hai trục.',
      [S.create(fo, { dur: 1.5 })]);
    S.step('Hai trục <b>song song</b> $d_1$, $d_2$ cách nhau $h = 3$.',
      [S.create([d1, d2], { dur: 1 }), S.write([t1, t2], { delay: 0.6 }), S.create([hb, hb2], { delay: 0.8 }), S.write(ht, { delay: 1.1 })]);
    S.step('Phép thứ nhất, đối xứng qua $d_1$: chữ $F$ lật sang bên phải, thành hình cam (bị đảo chiều).',
      [S.fadeIn(f1, { dur: 0.3 }), S.set(s1, { v: 1 }, { dur: 2.5, delay: 0.3 })]);
    S.step('Phép thứ hai, đối xứng qua $d_2$: lật tiếp thành hình xanh lá. Lật hai lần nên hình đã <b>đúng chiều</b> trở lại.',
      [S.fadeIn(f2, { dur: 0.3 }), S.set(s2, { v: 1 }, { dur: 2.5, delay: 0.3 })]);
    S.step('Kết quả: hình xanh chỉ là hình gốc <b>trượt đi</b> $2h = 6$ đơn vị, vuông góc với các trục. Hợp của hai đối xứng trục song song là một phép tịnh tiến.',
      [S.create(tv, { dur: 1.2 }), S.write(tvt, { delay: 1 }), S.write(comp1, { delay: 1.4 })], { wait: 1 });
    S.step('Bây giờ hai trục <b>cắt nhau</b> tại $O$, hợp thành góc $\\varphi = 30^\\circ$. Lật chữ $F$ qua $d_1$ rồi qua $d_2$.',
      [S.fadeOut([fo, f1, f2, d1, d2, t1, t2, hb, hb2, ht, tv, tvt, comp1], { dur: 0.6 }), S.create([e1, e2], { delay: 0.6 }), S.create(Op, { delay: 0.6 }), S.write([te1, te2], { delay: 1 }), S.create(aphi, { delay: 1.2 }), S.create(go, { delay: 1.6, dur: 1.2 }),
       S.fadeIn(g1, { delay: 3, dur: 0.3 }), S.set(u1, { v: 1 }, { dur: 2, delay: 3.2 }), S.fadeIn(g2, { delay: 5.4, dur: 0.3 }), S.set(u2, { v: 1 }, { dur: 2, delay: 5.6 })], { wait: 0.5 });
    S.step('Hình xanh lá là hình gốc <b>quay</b> quanh $O$ một góc $2\\varphi = 60^\\circ$: hợp của hai đối xứng trục cắt nhau là một phép quay.',
      [S.create(rarc, { dur: 1.5 }), S.write(rt, { delay: 1.2 }), S.write(comp2, { delay: 1.6 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> hợp các phép dời hình lại là phép dời hình. Hai đối xứng trục song song cho tịnh tiến $2h$; hai trục cắt nhau cho phép quay góc $2\\varphi$.',
      [S.fadeOut([te1, te2, comp2], { dur: 0.5 }), S.indicate([rarc, go, g2], { dur: 1.2 }), S.write(fin, { delay: 0.8 })], { wait: 1.5 });
  }
});
