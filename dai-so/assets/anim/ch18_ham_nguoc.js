/* Hoạt hình ch18 bài 6: thu hẹp miền xác định, arcsin và nghiệm của sin x = m */
GeoAnim.register('ch18_ham_nguoc', {
  bbox: [-5, 4.4, 8.2, -3.4],
  build: function (S, K) {
    var PI = Math.PI, Y = 2, X0 = -4.4, X1 = 7.0;
    var m = S.value(0.5), st = S.value(0);
    function mv() { return m.s.v; }
    function al() { return Math.asin(Math.max(-1, Math.min(1, mv()))); }
    function ok() { return Math.abs(mv()) <= 1 + 1e-9; }
    var axX = S.arrow([-4.7, 0], [7.8, 0], { color: K.muted, width: 1.8 });
    var axY = S.arrow([0, -2.7], [0, 3.0], { color: K.muted, width: 1.8 });
    var ticks = [];
    [[-PI, '-\\pi'], [PI / 2, '\\frac{\\pi}{2}'], [PI, '\\pi'], [2 * PI, '2\\pi']].forEach(function (q) { ticks.push(S.tex([q[0], -0.5], q[1], { color: K.muted, size: 0.75 })); });
    ticks.push(S.tex([-0.4, Y], '1', { color: K.muted, size: 0.75 }), S.tex([-0.45, -Y], '-1', { color: K.muted, size: 0.75 }));
    var curve = S.graph(function (x) { return Y * Math.sin(x); }, X0, X1, { color: K.blue, width: 3.5 });
    var branch = S.graph(function (x) { return Y * Math.sin(x); }, -PI / 2, PI / 2, { color: K.yellow, width: 6 });
    var cName = S.tex([6.9, -1.5], 'y = \\sin x', { color: K.blue, size: 0.9 });
    var line = S.segment(function () { return [-4.6, Y * mv()]; }, function () { return [7.6, Y * mv()]; }, { color: K.purple, width: 2.5 });
    var lineT = S.tex(function () { return [-4.0, Y * mv() + 0.5 * (mv() < 0 ? -1 : 1) + (Math.abs(mv()) < 0.2 ? 0.3 : 0)]; }, 'y = m', { color: K.purple, size: 0.9 });
    function fam(k, second) {
      return S.point(function () { return [(second ? PI - al() : al()) + 2 * PI * k, Y * mv()]; }, {
        r: 6, color: function () { return st.s.v > 0.5 ? (second ? K.orange : K.yellow) : K.white; },
        visible: function () { var x = (second ? PI - al() : al()) + 2 * PI * k; return ok() && x >= X0 && x <= X1; }
      });
    }
    var f1 = [fam(-1, false), fam(0, false), fam(1, false)], f2 = [fam(-1, true), fam(0, true), fam(1, true)];
    var drop = S.segment(function () { return [al(), 0]; }, function () { return [al(), Y * mv()]; }, { color: K.yellow, dash: 6, width: 2, visible: ok });
    var alP = S.point(function () { return [al(), 0]; }, { color: K.yellow, r: 5, visible: ok });
    var alT = S.tex(function () { return [al() + (mv() < 0 ? -0.5 : 0.1), mv() < 0 ? 0.45 : -0.9]; }, '\\alpha', { color: K.yellow, size: 0.95, visible: ok });
    var brk = S.tex([0, -3.0], '\\sin x \\text{ chỉ xét trên } \\left[-\\dfrac{\\pi}{2};\\ \\dfrac{\\pi}{2}\\right]', { color: K.yellow, size: 0.85 });
    var rd = S.tex([0.8, -3.0], function () {
      if (!ok()) return 'm = ' + S.fmt(mv(), 1) + ' \\gt 1 \\Rightarrow \\text{vô nghiệm}';
      return 'm = ' + S.fmt(mv(), 1) + ',\\quad \\alpha = \\arcsin m = ' + S.fmt(al(), 2) + '\\ \\text{rad}';
    }, { color: K.white, size: 0.9 });
    var e1 = S.tex([-1.6, 3.85], 'x = \\alpha + k2\\pi', { color: K.yellow, size: 1 });
    var e2 = S.tex([4.0, 3.85], 'x = \\pi - \\alpha + k2\\pi', { color: K.orange, size: 1 });
    var eo = S.text([1.15, 3.85], 'hoặc', { color: K.white });
    var rng = S.tex([0.8, -3.0], '\\arcsin \\in \\left[-\\tfrac{\\pi}{2};\\tfrac{\\pi}{2}\\right],\\ \\ \\arccos \\in [0;\\pi],\\ \\ \\arctan \\in \\left(-\\tfrac{\\pi}{2};\\tfrac{\\pi}{2}\\right)', { color: K.white, size: 0.8 });

    S.step('Đường nằm ngang $y = m$ cắt đồ thị $y = \\sin x$ tại <b>vô số điểm</b>: một giá trị $m$ ứng với rất nhiều góc $x$, nên $\\sin$ chưa có hàm ngược.',
      [S.create([axX, axY]), S.fadeIn(ticks, { delay: 0.4 }), S.create(curve, { delay: 0.4, dur: 1.8 }), S.write(cName, { delay: 1.8 }),
       S.create(line, { delay: 2 }), S.write(lineT, { delay: 2.2 }), S.fadeIn(f1.concat(f2), { delay: 2.4, scale: 0.3 })]);
    S.step('Ta <b>thu hẹp miền xác định</b> về đoạn $\\left[-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right]$: ở đó $\\sin$ tăng và nhận mỗi giá trị trong $[-1; 1]$ đúng một lần.',
      [S.create(branch, { dur: 1.5 }), S.write(brk, { delay: 0.8 })]);
    S.step('Điểm của đoạn này có hoành độ gọi là $\\alpha = \\arcsin m$, tức $\\sin\\alpha = m$ và $\\alpha \\in \\left[-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right]$.',
      [S.fadeOut(brk, { dur: 0.4 }), S.create(drop), S.fadeIn(alP, { delay: 0.5 }), S.write(alT, { delay: 0.6 }), S.write(rd, { delay: 0.8 })]);
    S.step('Các nghiệm còn lại: $x = \\alpha + k2\\pi$ (vàng) và $x = \\pi - \\alpha + k2\\pi$ (cam), $k \\in \\mathbb{Z}$.',
      [S.set(st, { v: 1, dur: 0.01 }), S.write(e1, { delay: 0.3 }), S.write(eo, { delay: 0.5 }), S.write(e2, { delay: 0.7 })]);
    S.step('Kéo đường thẳng xuống $m = -0{,}8$: $\\alpha = \\arcsin m$ âm, các nghiệm dịch chuyển theo.',
      [S.set(m, { v: -0.8, dur: 3, ease: 'inOut' })]);
    S.step('Khi $m = 1$ hai họ nghiệm <b>trùng nhau</b>: $\\alpha = \\pi - \\alpha = \\dfrac{\\pi}{2}$, nghiệm là $x = \\dfrac{\\pi}{2} + k2\\pi$.',
      [S.set(m, { v: 1, dur: 3, ease: 'inOut' })]);
    S.step('Khi $|m| > 1$ đường thẳng không cắt đồ thị: phương trình $\\sin x = m$ <b>vô nghiệm</b>.',
      [S.set(m, { v: 1.4, dur: 2, ease: 'inOut' })], { wait: 0.8 });
    S.step('Tương tự cho các hàm khác: $\\arcsin$, $\\arccos$, $\\arctan$ có tập giá trị như trên; hàm ngược cho một nghiệm gốc, rồi cộng chu kỳ.',
      [S.set(m, { v: 0.5, dur: 2, ease: 'inOut' }), S.fadeOut(rd, { dur: 0.4 }), S.fadeIn(rng, { delay: 0.5 }), S.indicate(rng, { delay: 1.5 })], { wait: 1.5 });
  }
});
