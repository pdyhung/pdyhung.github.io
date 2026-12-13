/* Hoạt hình ch21 bài 2: phương trình đường tròn (x-h)^2+(y-k)^2=r^2 từ định lý Pythagore, rồi dạng khai triển */
GeoAnim.register('ch21_pt_duong_tron', {
  bbox: [-9, 5.6, 9, -5.6], axes: 'numbers',
  build: function (S, K) {
  var rad = Math.PI / 180;
  function nf(v) { return Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : S.fmt(v, 1); }
  function sh(v, n) { if (Math.abs(v) < 0.05) return n; return '(' + n + (v > 0 ? ' - ' : ' + ') + nf(Math.abs(v)) + ')'; }

    var th = S.value(2), tk = S.value(-1), tr = S.value(3), tg = S.value(35);
    function Mx() { return th.s.v + tr.s.v * Math.cos(tg.s.v * rad); }
    function My() { return tk.s.v + tr.s.v * Math.sin(tg.s.v * rad); }
    function sg(v, s) { var w = Math.round(v * 10) / 10; if (Math.abs(w) < 1e-9) return ''; return (w > 0 ? '+' : '-') + (Math.abs(Math.abs(w) - 1) < 1e-9 && s ? '' : nf(Math.abs(w))) + s; }
    var I = S.point(function () { return [th.s.v, tk.s.v]; }, { color: K.yellow, r: 5, label: 'I', labelDir: [-0.4, -0.45] });
    var M = S.point(function () { return [Mx(), My()]; }, { color: K.blue, label: 'M', labelDir: [0.35, 0.35] });
    var Cn = S.point(function () { return [Mx(), tk.s.v]; }, { color: K.white, r: 3 });
    var circ = S.circle(I, function () { return tr.s.v; }, { color: K.blue, width: 3 });
    var IM = S.segment(I, M, { color: K.orange, width: 3 });
    var leg1 = S.segment(I, Cn, { color: K.green, width: 3 }), leg2 = S.segment(Cn, M, { color: K.purple, width: 3 });
    var lb1 = S.tex(function () { return [(th.s.v + Mx()) / 2, tk.s.v + (My() >= tk.s.v ? -0.5 : 0.5)]; }, 'x - h', { color: K.green, size: 0.8 });
    var lb2 = S.tex(function () { return [Mx() + (Mx() >= th.s.v ? 0.65 : -0.65), (tk.s.v + My()) / 2]; }, 'y - k', { color: K.purple, size: 0.8 });
    var lbr = S.tex(function () { return [(th.s.v + Mx()) / 2 - 0.1, (tk.s.v + My()) / 2 + (Mx() >= th.s.v ? 0.45 : 0.45)]; }, 'r', { color: K.orange, size: 0.85 });
    var gen = S.tex([5.3, 4.7], '(x-h)^2 + (y-k)^2 = r^2', { color: K.yellow, size: 0.95 });
    var eq = S.tex([5.3, 3.6], function () { return sh(th.s.v, 'x') + '^2 + ' + sh(tk.s.v, 'y') + '^2 = ' + nf(tr.s.v * tr.s.v); }, { color: K.blue, size: 1 });
    var chk = S.tex([5.3, 2.5], function () { var dx = Mx() - th.s.v, dy = My() - tk.s.v; return '(' + S.fmt(dx, 2) + ')^2 + (' + S.fmt(dy, 2) + ')^2 = ' + S.fmt(dx * dx + dy * dy, 2); }, { color: K.muted, size: 0.8 });
    var ex = S.tex([5.3, 1.4], function () { var h = th.s.v, k = tk.s.v, r = tr.s.v; return 'x^2 + y^2' + sg(-2 * h, 'x') + sg(-2 * k, 'y') + sg(h * h + k * k - r * r, '') + ' = 0'; }, { color: K.teal, size: 0.9 });

    S.step('Chọn <b>tâm</b> $I(2;\\,-1)$ và <b>bán kính</b> $r = 3$: đường tròn gồm mọi điểm cách $I$ đúng $3$ đơn vị.',
      [S.create(I), S.create(circ, { dur: 1.8, delay: 0.5 })]);
    S.step('Lấy điểm $M(x;\\,y)$ bất kỳ trên đường tròn. Điều kiện duy nhất: $IM = r$.',
      [S.create(M), S.create(IM, { delay: 0.5 }), S.fadeIn(lbr, { delay: 0.9 })]);
    S.step('Hạ vuông góc để được tam giác vuông với hai cạnh góc vuông $x-h$ và $y-k$, cạnh huyền $IM = r$.',
      [S.create(Cn), S.create([leg1, leg2], { delay: 0.4 }), S.fadeIn([lb1, lb2], { delay: 1 })]);
    S.step('Định lý Pythagore cho ta ngay <b>phương trình chính tắc</b> $(x-h)^2 + (y-k)^2 = r^2$.',
      [S.write(gen), S.write(eq, { delay: 1 })]);
    S.step('Cho $M$ chạy quanh đường tròn: tổng hai bình phương luôn bằng $r^2 = 9$.',
      [S.fadeIn(chk), S.set(tg, { v: 160 }, { dur: 2.2 }), S.set(tg, { v: 300 }, { dur: 2.2, delay: 2.3 }), S.set(tg, { v: 35 }, { dur: 2, delay: 4.6 })], { wait: 0.5 });
    S.step('Dịch tâm tới $(-3;\\,1)$ và đổi bán kính thành $4$: hình thay đổi, phương trình đọc ra từ tâm và bán kính.',
      [S.set(th, { v: -3 }, { dur: 3 }), S.set(tk, { v: 1 }, { dur: 3 }), S.set(tr, { v: 4 }, { dur: 3 })]);
    S.step('Khai triển ra ta được $x^2 + y^2 + Dx + Ey + F = 0$ với $D = -2h$, $E = -2k$, $F = h^2 + k^2 - r^2$.',
      [S.write(ex)]);
    S.step('Ngược lại, <b>hoàn thành bình phương</b> để đọc tâm $(h;\\,k)$ và bán kính $r$ từ phương trình khai triển.',
      [S.indicate(gen, { dur: 1.2 }), S.indicate(eq, { delay: 0.5 }), S.indicate(circ, { delay: 0.8 })], { wait: 1.5 });
  }
});
