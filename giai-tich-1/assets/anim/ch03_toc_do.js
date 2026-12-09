/* Hoạt hình ch03 bài 1: vận tốc trung bình trên [2, t] tiến tới vận tốc tức thời v(2) = 20 m/s của vật rơi s = 5t² */
GeoAnim.register('ch03_toc_do', {
  bbox: [-1.4, 6.6, 9.4, -1.6], axes: false,
  build: function (S, K) {
    var s = function (t) { return 5 * t * t; };
    var X = function (t) { return 2 * t; }, Y = function (v) { return v / 10; };   /* 1 đơn vị ngang = 0,5 s ; 1 đơn vị dọc = 10 m */
    var ax = S.arrow([-0.4, 0], [6.9, 0], { color: K.muted, width: 2 });
    var ay = S.arrow([0, -0.3], [0, 4.0], { color: K.muted, width: 2 });
    var lt = S.tex([7.5, -0.05], 't\\ (\\text{s})', { color: K.muted, size: 0.9 });
    var ls = S.tex([0.75, 4.2], 's\\ (\\text{m})', { color: K.muted, size: 0.9 });
    var tk = [1, 2, 3].map(function (t) { return S.tex([X(t), -0.55], String(t), { color: K.muted, size: 0.8 }); });
    var g = S.graph(function (x) { return Y(s(x / 2)); }, 0, 6.2, { color: K.blue, width: 3.5 });
    var gl = S.tex([7.9, 1.1], 's(t) = 5t^2', { color: K.blue, size: 1 });
    var P = S.point([X(2), Y(s(2))], { color: K.yellow, r: 6 });
    var dpv = S.segment([X(2), 0], [X(2), Y(s(2))], { color: K.yellow, dash: 6, width: 2 });
    var dph = S.segment([0, Y(s(2))], [X(2), Y(s(2))], { color: K.yellow, dash: 6, width: 2 });
    var lp = S.tex([0.0, Y(s(2)) + 0.45], 's(2) = ' + s(2), { color: K.yellow, size: 0.85 });
    var tq = S.value(3);
    var Q = S.point(function () { return [X(tq.s.v), Y(s(tq.s.v))]; }, { color: K.orange, r: 6 });
    var dq = S.segment(function () { return [X(tq.s.v), 0]; }, function () { return [X(tq.s.v), Y(s(tq.s.v))]; }, { color: K.orange, dash: 6, width: 2 });
    var sec = S.line([X(2), Y(s(2))], Q, { color: K.orange, width: 2.5 });
    var tr1 = S.segment([X(2), Y(s(2))], function () { return [X(tq.s.v), Y(s(2))]; }, { color: K.green, width: 3 });
    var tr2 = S.segment(function () { return [X(tq.s.v), Y(s(2))]; }, function () { return [X(tq.s.v), Y(s(tq.s.v))]; }, { color: K.purple, width: 3 });
    var avg = function (t) { return (s(t) - s(2)) / (t - 2); };
    var f1 = S.tex([-1.2, 6.1], function () { return '\\dfrac{\\Delta s}{\\Delta t} = \\dfrac{s(' + S.fmt(tq.s.v, 2) + ') - s(2)}{' + S.fmt(tq.s.v, 2) + ' - 2} = ' + S.fmt(avg(tq.s.v), 2) + '\\ \\text{m/s}'; }, { color: K.orange, size: 0.95, anchor: 'left' });
    var tang = S.line([X(2), Y(s(2))], [X(2) + 2, Y(s(2)) + 1], { color: K.yellow, width: 3 });
    var f2 = S.tex([-1.2, 6.1], 'v(2) = \\lim_{h \\to 0} \\dfrac{s(2 + h) - s(2)}{h}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var f3 = S.tex([-1.2, 5.0], '= \\lim_{h \\to 0} \\dfrac{20h + 5h^2}{h} = \\lim_{h \\to 0} (20 + 5h) = 20\\ \\text{m/s}', { color: K.yellow, size: 0.7, anchor: 'left' });


    S.step('Thả một viên đá rơi tự do: quãng đường rơi sau $t$ giây là $s(t) = 5t^2$ mét. Đồ thị của $s$ theo $t$ là một parabol.',
      [S.create([ax, ay], { dur: 0.8 }), S.fadeIn([lt, ls].concat(tk), { delay: 0.6 }), S.create(g, { dur: 1.6, delay: 0.8 }), S.write(gl, { delay: 2 })]);
    S.step('Ta muốn biết đá rơi nhanh bao nhiêu &lt;b&gt;đúng lúc $t = 2$ s&lt;/b&gt;. Tại thời điểm này $s(2) = ' + s(2) + '$ m.',
      [S.create(P), S.create([dpv, dph], { delay: 0.4 }), S.write(lp, { delay: 0.8 })]);
    S.step('Một khoảnh khắc thì không có thời gian trôi, nên ta bắt đầu bằng &lt;b&gt;vận tốc trung bình&lt;/b&gt; trên khoảng $[2;\\,3]$: quãng đường đi thêm chia cho thời gian.',
      [S.create([Q, dq, sec], { dur: 1 }), S.create([tr1, tr2], { delay: 0.8 }), S.write(f1, { delay: 1.2 })]);
    S.step('Thu hẹp khoảng thời gian: $t$ giảm từ $3$ xuống $2{,}5$. Cát tuyến quay dần, vận tốc trung bình giảm về gần $20$.',
      [S.set(tq, { v: 2.5, dur: 2.4, ease: 'inOut' })]);
    S.step('Tiếp tục: $t = 2{,}1$, rồi $2{,}01$. Vận tốc trung bình lần lượt là $' + S.fmt(avg(2.1), 2) + '$ và $' + S.fmt(avg(2.01), 3) + '$ m/s, dồn về một số.',
      [S.set(tq, { v: 2.1, dur: 2, ease: 'inOut' }), S.set(tq, { v: 2.01, dur: 2, delay: 2.1, ease: 'inOut' })]);
    S.step('Khi khoảng thời gian tiến tới $0$, cát tuyến trở thành &lt;b&gt;tiếp tuyến&lt;/b&gt;. Hệ số góc của tiếp tuyến chính là &lt;b&gt;vận tốc tức thời&lt;/b&gt;.',
      [S.create(tang, { dur: 1 }), S.fadeOut([sec, tr1, tr2, dq, Q], { delay: 0.3 }), S.fadeOut(f1, { delay: 0.3 })]);
    S.step('Tính chính xác: với $h \\ne 0$, $\\dfrac{s(2+h) - s(2)}{h} = \\dfrac{20h + 5h^2}{h} = 20 + 5h$, và $20 + 5h \\to 20$ khi $h \\to 0$.',
      [S.write(f2), S.write(f3, { delay: 1.5 })]);
    S.step('Vậy tại $t = 2$ s, viên đá có vận tốc tức thời $20$ m/s: giới hạn của vận tốc trung bình khi khoảng thời gian tiến về $0$.',
      [S.indicate([f3, tang], { dur: 1.2 })], { wait: 1.5 });
  }
});
