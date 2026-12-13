/* Hoạt hình ch08 bài 7: tập xác định của √(2x−6)/(x−5) và tập giá trị của hàm bậc hai trên đoạn */
GeoAnim.register('ch08_tap_xac_dinh_nang_cao', {
  bbox: [-3, 7, 11, -4], axes: 'numbers',
  build: function (S, K) {
    var f1 = function (x) { return Math.sqrt(2 * x - 6) / (x - 5); };
    function samp(fn, a, b, n) {
      var pts = [];
      for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n, y = fn(x); if (y >= -4 && y <= 7) pts.push([x, y]); }
      return pts;
    }
    var bg = K.bg || '#0f1117';
    var ft = S.tex([0.4, 6.1], 'f(x) = \\dfrac{\\sqrt{2x-6}}{x-5}', { color: K.blue, anchor: 'left', size: 1.05 });
    var strip = S.segment([-2.5, -1.5], [10.5, -1.5], { color: K.muted, width: 2 });
    var c1 = S.tex([6.3, 5.7], '2x - 6 \\ge 0 \\Rightarrow x \\ge 3', { color: K.green, anchor: 'left', size: 0.9 });
    var gseg = S.segment([3, -1.5], [10.5, -1.5], { color: K.green, width: 5 });
    var d3 = S.point([3, -1.5], { color: K.green, r: 7 });
    var n3 = S.tex([3, -2.1], '3', { color: K.green, size: 0.9 });
    var c2 = S.tex([6.3, 4.8], 'x - 5 \\ne 0 \\Rightarrow x \\ne 5', { color: K.red, anchor: 'left', size: 0.9 });
    var hole = S.circle([5, -1.5], 0.16, { color: K.red, fill: bg, fillOpacity: 1, width: 3 });
    var n5 = S.tex([5, -2.1], '5', { color: K.red, size: 0.9 });
    var asy = S.segment([5, -4], [5, 7], { color: K.red, dash: 8, width: 2 });
    var p1 = S.path(samp(f1, 3, 4.99, 400), { color: K.blue, width: 3.5 });
    var p2 = S.path(samp(f1, 5.01, 10.8, 400), { color: K.blue, width: 3.5 });
    var dom = S.tex([7.5, -3.3], 'D = [3;\\,5) \\cup (5;\\,+\\infty)', { color: K.yellow, size: 1.05 });
    var part1 = [ft, strip, c1, gseg, d3, n3, c2, hole, n5, asy, p1, p2, dom];

    var f2 = function (x) { return x * x - 4 * x + 1; };
    var q = S.graph(f2, 0, 5, { color: K.blue, width: 3.5 });
    var q2 = S.tex([8, 3.3], 'f(x) = x^2 - 4x + 1,\\; x \\in [0;\\,5]', { color: K.blue, size: 0.95 });
    var dbar = S.segment([0, 0], [5, 0], { color: K.green, width: 6 });
    var V = S.point([2, f2(2)], { color: K.yellow, r: 7, label: 'I(2;\\,-3)', labelDir: [0.2, -0.55] });
    var E0 = S.point([0, f2(0)], { color: K.blue, r: 5, label: '1', labelDir: [-0.4, 0.2] });
    var E5 = S.point([5, f2(5)], { color: K.blue, r: 5, label: '6', labelDir: [0.45, 0.1] });
    var hmin = S.segment([-1.2, -3], [2, -3], { color: K.orange, dash: 7, width: 2 });
    var hmax = S.segment([-1.2, 6], [5, 6], { color: K.orange, dash: 7, width: 2 });
    var rbar = S.segment([-1.2, -3], [-1.2, 6], { color: K.orange, width: 6 });
    var rng = S.tex([8, 5.3], 'T = [-3;\\,6]', { color: K.yellow, size: 1.1 });

    S.step('Tìm tập xác định của $f(x) = \\dfrac{\\sqrt{2x-6}}{x-5}$. Ta xét từng thành phần của biểu thức, rồi lấy giao các điều kiện.',
      [S.write(ft)]);
    S.step('Căn bậc hai cần biểu thức trong căn không âm: $2x - 6 \\ge 0$, tức $x \\ge 3$. Trên trục số, giữ lại phần từ $3$ trở đi (điểm $3$ được lấy).',
      [S.create(strip), S.create(gseg, { delay: 0.5 }), S.create(d3, { delay: 1.2 }), S.fadeIn(n3, { delay: 1.2 }), S.write(c1, { delay: 0.6 })]);
    S.step('Phân thức cần mẫu khác $0$: $x \\ne 5$. Ta <b>khoét</b> điểm $5$ khỏi trục số, và đồ thị sẽ có tiệm cận đứng $x = 5$.',
      [S.write(c2), S.create(hole, { delay: 0.8 }), S.fadeIn(n5, { delay: 0.8 }), S.create(asy, { delay: 1 })]);
    S.step('Đồ thị gồm hai nhánh: nhánh trái bắt đầu từ $(3;\\,0)$ rồi tụt xuống phía $x = 5$; nhánh phải từ trên cao đi xuống.',
      [S.create(p1, { dur: 1.8 }), S.create(p2, { dur: 1.8, delay: 1.2 })]);
    S.step('Lấy giao hai điều kiện: tập xác định $D = [3;\\,5) \\cup (5;\\,+\\infty)$, hay $[3;+\\infty) \\setminus \\{5\\}$.',
      [S.write(dom), S.indicate(gseg, { delay: 1 })], { wait: 1 });
    S.step('Sang tập giá trị. Hàm bậc hai $f(x) = x^2 - 4x + 1 = (x-2)^2 - 3$ trên đoạn $[0;\\,5]$. Đỉnh là $I(2;\\,-3)$ và nằm <b>trong</b> đoạn.',
      [S.fadeOut(part1, { dur: 0.6 }), S.write(q2, { delay: 0.7 }), S.create(q, { dur: 1.6, delay: 0.7 }), S.create(dbar, { delay: 1.5 }), S.create(V, { delay: 2.2 })]);
    S.step('Giá trị nhỏ nhất là $f(2) = -3$. Hai đầu đoạn: $f(0) = ' + f2(0) + '$ và $f(5) = ' + f2(5) + '$; đầu $x = 5$ xa đỉnh hơn nên cho giá trị lớn nhất.',
      [S.create([E0, E5]), S.create(hmin, { delay: 0.5 }), S.create(hmax, { delay: 1 })]);
    S.step('Tập giá trị là $T = [-3;\\,6]$. Quy tắc: so sánh giá trị tại đỉnh (nếu đỉnh thuộc đoạn) với giá trị ở hai đầu đoạn.',
      [S.create(rbar, { dur: 1.2 }), S.write(rng, { delay: 0.8 }), S.indicate(rng, { delay: 2 })], { wait: 1.5 });
  }
});
