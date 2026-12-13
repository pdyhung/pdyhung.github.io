/* Hoạt hình ch06 bài 4: bảo toàn mômen động lượng — người trượt băng co tay (I giảm, ω tăng) và đất sét dính vào thanh quay */
GeoAnim.register('ch06_bao_toan_mdl', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var I0 = 1.6, ma = 4, w1 = 2, sc = 3;                       // I_thân, khối lượng mỗi tay, ω ban đầu; 1 m = 3 đơn vị
    var Isk = function (r) { return I0 + 2 * ma * r * r; };
    var L = Isk(0.8) * w1;                                      // mômen động lượng bảo toàn
    var smooth = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    var rOf = function (u) { return 0.8 - 0.6 * smooth((u - 3) / 2.5); };   // tay co lại trong 3 s < u < 5,5 s
    var wOf = function (u) { return L / Isk(rOf(u)); };
    var tab = [0], dt = 0.01, i;                                // góc quay φ(u) = ∫ω du, tính số
    for (i = 1; i <= 900; i++) tab.push(tab[i - 1] + wOf((i - 0.5) * dt) * dt);
    var phiOf = function (u) { var x = Math.min(u, 8.99) / dt, k = Math.floor(x); return tab[k] + (tab[k + 1] - tab[k]) * (x - k); };
    var u = S.value(0), C = [-3.4, 0.3];
    var rcur = function () { return rOf(u.s.v); };
    var ph = function () { return phiOf(u.s.v); };
    var hand = function (sg) { return function () { var r = rcur() * sc, a = ph(); return [C[0] + sg * r * Math.cos(a), C[1] + sg * r * Math.sin(a)]; }; };
    var body = S.circle(C, 0.6, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.15 });
    var nose = S.point(function () { var a = ph() + Math.PI / 2; return [C[0] + 0.6 * Math.cos(a), C[1] + 0.6 * Math.sin(a)]; }, { color: K.white, r: 4 });
    var armL = S.segment(C, hand(1), { color: K.muted, width: 3 });
    var armR = S.segment(C, hand(-1), { color: K.muted, width: 3 });
    var h1 = S.point(hand(1), { color: K.blue, r: 9 });
    var h2 = S.point(hand(-1), { color: K.blue, r: 9 });
    var lr = S.tex(function () { var r = rcur() * sc, a = ph(); return [C[0] + r * 0.5 * Math.cos(a) - 0.55 * Math.sin(a), C[1] + r * 0.5 * Math.sin(a) + 0.55 * Math.cos(a)]; }, 'r', { color: K.green, size: 0.9 });
    var spin = S.arc(C, 3.0, 20, 70, { color: K.purple, width: 3 });
    var spinL = S.tex([C[0] + 1.9, C[1] + 2.7], '\\omega', { color: K.purple, size: 1 });
    var tr = S.tex([0.9, 3.7], function () { return 'r = ' + S.fmt(rcur(), 2) + '\\text{ m}'; }, { color: K.green, size: 0.95, anchor: 'left' });
    var tI = S.tex([0.9, 2.7], function () { return 'I = I_{\\text{thân}} + 2mr^2 = ' + S.fmt(Isk(rcur()), 2) + '\\text{ kg}\\cdot\\text{m}^2'; }, { color: K.teal, size: 0.9, anchor: 'left' });
    var tw = S.tex([0.9, 1.7], function () { return '\\omega = ' + S.fmt(wOf(u.s.v), 2) + '\\text{ rad/s}'; }, { color: K.purple, size: 0.95, anchor: 'left' });
    var tL = S.tex([0.9, 0.6], function () { return 'L = I\\omega = ' + S.fmt(Isk(rcur()) * wOf(u.s.v), 2) + '\\text{ kg}\\cdot\\text{m}^2/\\text{s}'; }, { color: K.orange, size: 1.0, anchor: 'left' });
    var K1 = 0.5 * Isk(0.8) * w1 * w1, K2 = L * L / (2 * Isk(0.2));
    var tK = S.tex([0.9, -0.6], function () { return 'K = \\tfrac12 I\\omega^2 = ' + S.fmt(0.5 * Isk(rcur()) * Math.pow(wOf(u.s.v), 2), 1) + '\\text{ J}'; }, { color: K.red, size: 0.95, anchor: 'left' });
    var tW = S.tex([0.9, -1.8], 'W_{\\text{nội lực}} = ' + S.fmt(K2 - K1, 1) + '\\text{ J}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var tLaw = S.tex([-7.6, -3.9], 'I_1\\omega_1 = I_2\\omega_2\\ \\Rightarrow\\ \\omega_2 = \\dfrac{I_1}{I_2}\\omega_1 = ' + S.fmt(Isk(0.8) / Isk(0.2), 1) + '\\,\\omega_1', { color: K.yellow, size: 1.0, anchor: 'left' });

    /* phần 2: đất sét m = 0,5 kg, v = 6 m/s đập vào đầu thanh M = 2 kg, dài 1,2 m (quay quanh O) */
    var m = 0.5, v = 6, M = 2, ell = 1.2, k = 4;                // 1 m = 4 đơn vị
    var Ir = M * ell * ell / 3, Lc = m * v * ell, wf = Lc / (Ir + m * ell * ell);
    var Kb = 0.5 * m * v * v, Ka = 0.5 * (Ir + m * ell * ell) * wf * wf;
    var O = [-3.6, -0.6], tH = 1.5, slow = 0.35, w = S.value(0);
    var psi = function () { return w.s.v > tH ? wf * slow * (w.s.v - tH) : 0; };
    var endR = function (e) { var a = psi(); return [O[0] + e * Math.cos(a), O[1] + e * Math.sin(a)]; };
    var rod = S.polygon(function () {
      var a = psi(), c = Math.cos(a), s = Math.sin(a), L2 = ell * k, h = 0.16;
      return [[O[0] - h * s, O[1] + h * c], [O[0] + L2 * c - h * s, O[1] + L2 * s + h * c], [O[0] + L2 * c + h * s, O[1] + L2 * s - h * c], [O[0] + h * s, O[1] - h * c]];
    }, { color: K.muted, fill: K.muted, fillOpacity: 0.3, width: 2.5 });
    var pivot = S.point(O, { color: K.white, r: 5, label: 'O', labelDir: [-0.5, -0.5] });
    var clay = S.point(function () { return w.s.v < tH ? [O[0] + ell * k, O[1] - 2.6 * (tH - w.s.v) / tH] : endR(ell * k); }, { color: K.blue, r: 9 });
    var cv = S.arrow(function () { var p = [O[0] + ell * k, O[1] - 2.6 * (tH - Math.min(w.s.v, tH)) / tH]; return [p[0], p[1] + 0.4]; }, function () { var p = [O[0] + ell * k, O[1] - 2.6 * (tH - Math.min(w.s.v, tH)) / tH]; return [p[0], p[1] + 1.5]; }, { color: K.blue, width: 4, visible: function () { return w.s.v < tH; } });
    var cvl = S.tex(function () { var y = O[1] - 2.6 * (tH - Math.min(w.s.v, tH)) / tH; return [O[0] + ell * k + 0.6, y + 1.0]; }, '\\vec v', { color: K.blue, size: 0.95 });
    var dseg = S.segment(O, [O[0] + ell * k, O[1]], { color: K.yellow, width: 2.5, dash: 6 });
    var dl = S.tex([O[0] + ell * k / 2, O[1] - 0.55], '\\ell = d', { color: K.yellow, size: 0.9 });
    var q1 = S.tex([2.6, 3.8], 'm = 0{,}5,\\ v = 6,\\ \\ell = 1{,}2', { color: K.blue, size: 0.85, anchor: 'left' });
    var q2 = S.tex([2.6, 2.7], 'L = mv\\ell = ' + S.fmt(Lc, 1) + '\\text{ kg}\\cdot\\text{m}^2/\\text{s}', { color: K.orange, size: 0.95, anchor: 'left' });
    var q3 = S.tex([2.6, 1.5], 'I = \\tfrac13M\\ell^2 + m\\ell^2 = ' + S.fmt(Ir + m * ell * ell, 2), { color: K.teal, size: 0.85, anchor: 'left' });
    var q4 = S.tex([2.6, 0.3], '\\omega = L/I = ' + S.fmt(wf, 2) + '\\text{ rad/s}', { color: K.purple, size: 0.95, anchor: 'left' });
    var q5 = S.tex([2.6, -0.9], 'K: ' + S.fmt(Kb, 1) + ' \\to ' + S.fmt(Ka, 2) + '\\text{ J}\\ (\\text{mất } ' + S.fmt((1 - Ka / Kb) * 100, 0) + '\\%)', { color: K.red, size: 0.85, anchor: 'left' });
    var fin = S.tex([-7.6, 4.2], '\\tau_{\\text{ngoại}} = 0\\ \\Rightarrow\\ L_{\\text{trước}} = L_{\\text{sau}},\\quad I_i\\omega_i = I_f\\omega_f', { color: K.yellow, size: 1.0, anchor: 'left' });

    S.step('Người trượt băng nhìn từ trên xuống: thân $I_{\\text{thân}} = 1{,}6$ kg·m², hai tay (mỗi tay $4$ kg) duỗi ra cách trục $r = 0{,}8$ m, đang quay $\\omega = 2$ rad/s.',
      [S.create(body), S.fadeIn(nose, { delay: 0.3 }), S.create([armL, armR], { delay: 0.4 }), S.fadeIn([h1, h2], { delay: 0.8 }), S.write(lr, { delay: 1 }), S.write(tr, { delay: 1 }), S.write(tI, { delay: 1.3 }), S.write(tw, { delay: 1.6 }), S.create(spin, { delay: 1.4 }), S.write(spinL, { delay: 1.8 }), S.set(u, { v: 2, dur: 3, delay: 0.5, ease: 'linear' })]);
    S.step('Không có mômen lực ngoại nào tác dụng, nên mômen động lượng <b>bảo toàn</b>: $L = I\\omega = 6{,}72\\cdot 2 = 13{,}44$ kg·m²/s.',
      [S.write(tL), S.write(tK, { delay: 0.5 }), S.set(u, { v: 3, dur: 1.5, ease: 'linear' }), S.indicate(tL, { delay: 0.8 })]);
    S.step('Bây giờ người khép tay vào, $r$ từ $0{,}8$ m xuống $0{,}2$ m. $I$ giảm mạnh (vì $r^2$) mà $L$ vẫn giữ nguyên, nên $\\omega$ <b>tăng</b>.',
      [S.set(u, { v: 5.5, dur: 4, ease: 'linear' })]);
    S.step('Khép tay xong: $I = 1{,}92$ kg·m², $\\omega = 13{,}44/1{,}92 = 7$ rad/s, nhanh gấp $3{,}5$ lần. $L$ không đổi!',
      [S.set(u, { v: 8, dur: 3, ease: 'linear' }), S.indicate(tw, { delay: 0.5 }), S.indicate(tI, { delay: 0.5 }), S.write(tLaw, { delay: 1 })]);
    S.step('Nhưng động năng thì <b>tăng</b> ($K = L^2/2I$): phần năng lượng thêm vào là công của nội lực (cơ bắp kéo tay vào). Bảo toàn $L$ không có nghĩa bảo toàn $K$.',
      [S.write(tW), S.indicate(tK, { delay: 0.8 })], { wait: 1.5 });
    S.step('Va chạm có quay: đất sét $m = 0{,}5$ kg bay với $v = 6$ m/s tới đập vào đầu thanh $M = 2$ kg dài $1{,}2$ m, đang đứng yên, quay được quanh $O$.',
      [S.fadeOut([body, nose, armL, armR, h1, h2, lr, spin, spinL, tr, tI, tw, tL, tK, tW, tLaw], { dur: 0.7 }), S.create(rod, { delay: 0.8 }), S.fadeIn(pivot, { delay: 0.9 }), S.fadeIn(clay, { delay: 1.2 }), S.create(cv, { delay: 1.4 }), S.write(cvl, { delay: 1.6 }), S.write(q1, { delay: 1.8 })]);
    S.step('Trước va chạm: $L = mv\\ell$ (cánh tay đòn là $\\ell$): $0{,}5\\cdot 6\\cdot 1{,}2 = 3{,}6$ kg·m²/s.',
      [S.create(dseg), S.write(dl, { delay: 0.4 }), S.write(q2, { delay: 0.8 }), S.set(w, { v: 1.5, dur: 2, delay: 0.5, ease: 'linear' }), S.fadeOut([cvl], { delay: 1.8, dur: 0.4 })]);
    S.step('Đất sét dính vào đầu thanh. Trục không có mômen đối với chính nó nên $L$ bảo toàn: $mv\\ell = (\\tfrac13M\\ell^2 + m\\ell^2)\\omega$, suy ra $\\omega \\approx 2{,}14$ rad/s.',
      [S.write(q3), S.write(q4, { delay: 0.8 }), S.set(w, { v: 4, dur: 4, ease: 'linear' }), S.write(q5, { delay: 2.5 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> mômen lực ngoại bằng $0$ thì $L$ bảo toàn. Nội lực đổi $I$ thì $\\omega$ đổi ngược lại; va chạm mềm vẫn bảo toàn $L$ nhưng mất động năng.',
      [S.fadeOut([rod, pivot, clay, dseg, dl, q1, q2, q3, q4, q5], { dur: 0.6 }), S.write(fin, { delay: 0.7 }), S.indicate(fin, { delay: 1.5 })], { wait: 1.5 });
  }
});
