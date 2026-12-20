/* Hoạt hình ch05 bài 6: dây néo võng do trọng lượng; căng trước làm dây thẳng và cứng hơn; khi trụ bị gió đẩy, dây phía đón gió căng thêm, dây phía khuất gió chùng */
GeoAnim.register('ch05_day_vong', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var base = [-1, -3.8], T = S.value(5), d = S.value(0);
    function top() { return [-1 + d.get(), 3.4]; }
    var AL = [-7.6, -3.8], AR = [5.6, -3.8];
    function fv(t) { return Math.min(1.7, 5 / Math.max(t, 1)); }
    function Tw() { return T.get() + 16 * d.get(); }          // dây trái (phía đón gió) căng thêm
    function Tl() { return Math.max(1, T.get() - 16 * d.get()); }  // dây phải chùng bớt
    function cable(Q, f) {
      return function () {
        var P = top(), F = f(), pts = [];
        for (var i = 0; i <= 40; i++) { var t = i / 40; pts.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1]) - 4 * F * t * (1 - t)]); }
        return pts;
      };
    }
    var ground = S.segment([-8.3, -3.8], [8.3, -3.8], { color: K.grey, width: 2 });
    var mast = S.path(function () { return [base, top()]; }, { color: K.white, width: 6 });
    var pin = S.polygon([base, [base[0] - 0.3, base[1] - 0.5], [base[0] + 0.3, base[1] - 0.5]], { color: K.white, width: 2 });
    var chordL = S.path(function () { return [top(), AL]; }, { color: K.grey, width: 1.5, dash: 6 });
    var chordR = S.path(function () { return [top(), AR]; }, { color: K.grey, width: 1.5, dash: 6 });
    var cL = S.path(cable(AL, function () { return fv(Tw()); }), { color: K.orange, width: 3 });
    var cR = S.path(cable(AR, function () { return fv(Tl()); }), { color: K.orange, width: 3 });
    var aL = S.point(AL, { color: K.green, r: 7 }), aR = S.point(AR, { color: K.green, r: 7 });
    var fLab = S.tex(function () { var P = top(); return [(P[0] + AR[0]) / 2 + 0.95, (P[1] + AR[1]) / 2 - fv(Tl()) + 0.1]; }, 'f', { color: K.yellow, size: 0.8 });
    var e1 = S.tex([4.4, 3.9], 'f = \\dfrac{q\\,l^2}{8H}', { color: K.white, size: 0.8 });
    var tT = S.tex([4.4, 2.7], function () { return 'T_0 = ' + S.fmt(T.get(), 0) + '\\ \\text{kN}'; }, { color: K.yellow, size: 0.8 });
    var e2 = S.tex([4.0, 1.6], 'E_{td} = \\dfrac{E}{1 + \\dfrac{(q\\,l)^2 E A}{12\\,T^3}}', { color: K.white, size: 0.72 });
    var e3 = S.tex([4.4, 0.4], 'k = \\dfrac{E_{td} A}{L}\\cos^2\\alpha', { color: K.white, size: 0.8 });
    var wind = [[1.0, -2.9], [-0.6, -4.3], [-2.2, -5.6]].map(function (q) { return S.arrow([q[1], q[0]], [-1.35, q[0]], { color: K.red, width: 3 }); });
    var tW = S.tex([-5.4, 3.95], function () { return '\\text{trái: } ' + S.fmt(Tw(), 0) + '\\ \\text{kN}'; }, { color: K.orange, size: 0.7 });
    var tL = S.tex([2.0, 3.95], function () { return '\\text{phải: } ' + S.fmt(Tl(), 0) + '\\ \\text{kN}'; }, { color: K.orange, size: 0.7 });
    S.step('Một tầng dây néo giữ đỉnh trụ. Nếu dây là một thanh thẳng không trọng lượng, nó sẽ nằm trên đường nét đứt nối đỉnh trụ với khối neo.',
      [S.create(ground), S.create(mast, { delay: 0.3 }), S.create(pin, { delay: 0.6 }), S.create([chordL, chordR], { delay: 0.8 }), S.create([aL, aR], { delay: 1.1 })], { wait: 0.3 });
    S.step('Nhưng dây cáp có trọng lượng $q$ trên mỗi mét, nên nó võng xuống như một dây xích. Với lực căng nhỏ, độ võng lớn. Độ võng giữa nhịp xấp xỉ $f = q l^2/(8H)$, với $H$ là thành phần ngang của lực căng.',
      [S.create([cL, cR]), S.write(e1, { delay: 0.6 }), S.write(tT, { delay: 1.0 }), S.write(fLab, { delay: 1.3 })], { wait: 0.4 });
    S.step('Căng trước dây lên 20 kN: lực căng tăng bốn lần thì độ võng giảm bốn lần, dây gần như thẳng. Hình ở đây phóng đại độ võng rất nhiều; dây thật chỉ võng vài chục xăng-ti-mét.',
      [S.set(T, { v: 20 }, { dur: 2.5 })], { wait: 0.4 });
    S.step('Gió đẩy thân trụ sang phải. Dây bên trái, phía đón gió, bị kéo dài nên căng thêm và càng thẳng; dây bên phải, phía khuất gió, chùng bớt và võng nhiều hơn. Chênh lệch lực căng giữa hai bên là phản lực giữ trụ.',
      [S.create(wind), S.set(d, { v: 0.45 }, { dur: 2, delay: 0.4 }), S.write([tW, tL], { delay: 1.2 })], { wait: 0.5 });
    S.step('Một phần chuyển vị của đỉnh trụ chỉ dùng để kéo thẳng chỗ võng, chưa làm dây dãn ra. Vì vậy dây võng làm việc như một thanh có môđun đàn hồi nhỏ hơn: môđun tương đương $E_{td}$ theo công thức Ernst, giảm nhanh khi lực căng $T$ nhỏ.',
      [S.write(e2)], { wait: 0.6 });
    S.step('Độ cứng ngang mà một dây cung cấp cho trụ là $k = E_{td} A \\cos^2\\alpha / L$. Lực căng ban đầu càng lớn thì $E_{td}$ càng gần $E$ và gối dây càng cứng; nhưng căng quá thì dây ép thân trụ một lực nén lớn và tốn neo.',
      [S.write(e3)], { wait: 0.6 });
    S.step('Thử với lực căng ban đầu nhỏ, 6 kN: cùng chuyển vị đó, dây phía khuất gió gần như chùng hẳn, chỉ còn dây đón gió làm việc, và độ cứng của nó cũng thấp. Trụ sẽ lắc nhiều. Lực căng ban đầu phải đủ để dây khuất gió không bị chùng hoàn toàn khi gió lớn.',
      [S.set(T, { v: 6 }, { dur: 2.2 })], { wait: 1.2 });
  }
});
