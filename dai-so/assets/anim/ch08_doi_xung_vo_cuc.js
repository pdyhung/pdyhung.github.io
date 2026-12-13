/* Hoạt hình ch08 bài 8: hàm chẵn, hàm lẻ, hành vi tại vô cực, hàm tuần hoàn */
GeoAnim.register('ch08_doi_xung_vo_cuc', {
  bbox: [-8, 6.5, 8, -5.5], axes: 'numbers',
  build: function (S, K) {
    var fe = function (x) { return x * x * x * x - 3 * x * x + 1; };
    var fo = function (x) { return x * x * x + 2 * x; };
    var fs = function (x) { return 2 * Math.sin(x); };
    var t = S.value(0.6), x0 = S.value(0.8);
    var T = 2 * Math.PI;
    var E = S.graph(fe, -2, 2, { color: K.blue, width: 3.5 });
    var O = S.graph(fo, -1.2, 1.2, { color: K.blue, width: 3.5 });
    var Sn = S.graph(fs, -7.5, 7.5, { color: K.blue, width: 3.5 });
    var Pe = S.point(function () { return [t.s.v, fe(t.s.v)]; }, { color: K.blue, r: 6 });
    var Me = S.point(function () { return [-t.s.v, fe(-t.s.v)]; }, { color: K.green, r: 6 });
    var Le = S.segment(function () { return [t.s.v, fe(t.s.v)]; }, function () { return [-t.s.v, fe(-t.s.v)]; }, { color: K.muted, dash: 6, width: 2 });
    var Po = S.point(function () { return [t.s.v, fo(t.s.v)]; }, { color: K.blue, r: 6 });
    var Mo = S.point(function () { return [-t.s.v, fo(-t.s.v)]; }, { color: K.green, r: 6 });
    var Lo = S.segment(function () { return [t.s.v, fo(t.s.v)]; }, function () { return [-t.s.v, fo(-t.s.v)]; }, { color: K.muted, dash: 6, width: 2 });
    var te = S.tex([-7.6, 5.7], 'f(x) = x^4 - 3x^2 + 1', { color: K.blue, anchor: 'left' });
    var de = S.tex([-7.6, 4.6], function () { return 'f(-' + S.fmt(t.s.v, 2) + ') = f(' + S.fmt(t.s.v, 2) + ') = ' + S.fmt(fe(t.s.v), 2); }, { color: K.green, anchor: 'left', size: 0.9 });
    var to = S.tex([-7.6, 5.7], 'f(x) = x^3 + 2x', { color: K.blue, anchor: 'left' });
    var dof = S.tex([-7.6, 4.6], function () { return 'f(-' + S.fmt(t.s.v, 2) + ') = ' + S.fmt(fo(-t.s.v), 2) + ' = -f(' + S.fmt(t.s.v, 2) + ')'; }, { color: K.green, anchor: 'left', size: 0.9 });
    var ee = S.tex([4.3, 5.4], '\\text{bậc chẵn, } a > 0', { color: K.yellow, size: 0.95 });
    var eo = S.tex([4.3, 5.4], '\\text{bậc lẻ, } a > 0', { color: K.yellow, size: 0.95 });
    var aeL = S.arrow([-1.9, fe(1.9)], [-2.02, 4.5], { color: K.yellow, width: 3.5 });
    var aeR = S.arrow([1.9, fe(1.9)], [2.02, 4.5], { color: K.yellow, width: 3.5 });
    var aoL = S.arrow([-1.2, fo(-1.2)], [-1.4, -5.1], { color: K.yellow, width: 3.5 });
    var aoR = S.arrow([1.2, fo(1.2)], [1.4, 5.1], { color: K.yellow, width: 3.5 });
    var ts = S.tex([-7.6, 5.7], 'f(x) = 2\\sin x', { color: K.blue, anchor: 'left' });
    var A = S.point(function () { return [x0.s.v, fs(x0.s.v)]; }, { color: K.orange, r: 6 });
    var B = S.point(function () { return [x0.s.v + T, fs(x0.s.v + T)]; }, { color: K.orange, r: 6 });
    var AB = S.segment(function () { return [x0.s.v, fs(x0.s.v)]; }, function () { return [x0.s.v + T, fs(x0.s.v)]; }, { color: K.muted, dash: 6, width: 2 });
    var Ta = S.arrow(function () { return [x0.s.v, 4]; }, function () { return [x0.s.v + T, 4]; }, { color: K.yellow, width: 3 });
    var Tl = S.tex(function () { return [x0.s.v + Math.PI, 4.7]; }, 'T = 2\\pi', { color: K.yellow, size: 1 });
    var Va = S.segment(function () { return [x0.s.v, fs(x0.s.v)]; }, function () { return [x0.s.v, 4]; }, { color: K.muted, dash: 5, width: 1.8 });
    var Vb = S.segment(function () { return [x0.s.v + T, fs(x0.s.v)]; }, function () { return [x0.s.v + T, 4]; }, { color: K.muted, dash: 5, width: 1.8 });
    var per = S.tex([-7.6, 4.6], function () { return 'f(' + S.fmt(x0.s.v, 2) + ' + T) = f(' + S.fmt(x0.s.v, 2) + ') = ' + S.fmt(fs(x0.s.v), 2); }, { color: K.orange, anchor: 'left', size: 0.9 });
    var fin = [S.tex([4.4, -3.0], '\\text{chẵn: } f(-x) = f(x)', { color: K.yellow, size: 0.85 }), S.tex([4.4, -3.9], '\\text{lẻ: } f(-x) = -f(x)', { color: K.yellow, size: 0.85 }), S.tex([4.4, -4.8], '\\text{tuần hoàn: } f(x+T) = f(x)', { color: K.yellow, size: 0.85 })];

    S.step('Hàm $f(x) = x^4 - 3x^2 + 1$: chọn điểm $P(t;\\,f(t))$ rồi tìm điểm $(-t;\\,f(-t))$ màu xanh lá. Chúng cùng độ cao.',
      [S.write(te), S.create(E, { dur: 1.6, delay: 0.5 }), S.create([Pe, Me, Le], { delay: 1.5 }), S.fadeIn(de, { delay: 1.8 }), S.set(t, { v: 1.9, dur: 3, delay: 2, ease: 'inOut' }), S.set(t, { v: 1, dur: 1.2, delay: 5.1 })]);
    S.step('Với mọi $x$ đều có $f(-x) = f(x)$: đồ thị đối xứng qua <b>trục tung</b>. Đây là hàm <b>chẵn</b>.',
      [S.indicate(Le), S.indicate(E, { delay: 0.6 })]);
    S.step('Hành vi tại vô cực: bậc $4$ chẵn, hệ số cao nhất $a = 1 > 0$, nên hai đầu đồ thị cùng đi <b>lên</b> khi $x \\to \\pm\\infty$.',
      [S.fadeIn(ee), S.create([aeL, aeR], { dur: 1 })], { wait: 0.8 });
    S.step('Hàm $f(x) = x^3 + 2x$: điểm $(-t;\\,f(-t))$ nằm đối xứng với $P$ qua <b>gốc tọa độ</b>, vì $f(-x) = -f(x)$. Đây là hàm <b>lẻ</b>.',
      [S.fadeOut([E, Pe, Me, Le, te, de, ee, aeL, aeR], { dur: 0.5 }), S.write(to, { delay: 0.6 }), S.create(O, { dur: 1.4, delay: 0.6 }), S.set(t, { v: 0.6, dur: 0.1, delay: 0.5 }), S.create([Po, Mo, Lo], { delay: 1.6 }), S.fadeIn(dof, { delay: 1.8 }), S.set(t, { v: 1.15, dur: 2.5, delay: 2.2, ease: 'inOut' })]);
    S.step('Bậc $3$ lẻ, $a = 1 > 0$: hai đầu đi về <b>hai phía ngược nhau</b> — trái xuống, phải lên.',
      [S.fadeIn(eo), S.create([aoL, aoR], { dur: 1 })], { wait: 0.8 });
    S.step('Hàm tuần hoàn: $f(x) = 2\\sin x$ lặp lại hình dạng. Với chu kỳ $T = 2\\pi$, điểm cách nhau $T$ theo phương ngang có cùng độ cao.',
      [S.fadeOut([O, Po, Mo, Lo, to, dof, eo, aoL, aoR], { dur: 0.5 }), S.write(ts, { delay: 0.6 }), S.create(Sn, { dur: 2, delay: 0.6 }), S.create([A, B, AB], { delay: 2 }), S.fadeIn([Ta, Tl, Va, Vb], { delay: 2.4 }), S.fadeIn(per, { delay: 2.6 })]);
    S.step('Dù kéo điểm tới đâu, $f(x + T) = f(x)$. Nhờ vậy, muốn tính $f$ ở $x$ rất xa, ta chỉ cần lấy phần dư khi chia cho $T$.',
      [S.set(x0, { v: -1.2, dur: 2.5, ease: 'inOut' }), S.set(x0, { v: 0.8, dur: 2.5, delay: 2.6, ease: 'inOut' })]);
    S.step('Tóm lại: chẵn đối xứng qua Oy, lẻ đối xứng qua gốc; bậc và dấu hệ số cao nhất cho hành vi tại vô cực; tuần hoàn thì lặp sau mỗi chu kỳ.',
      [S.write(fin), S.indicate(fin, { delay: 1.8 })], { wait: 1.5 });
  }
});
