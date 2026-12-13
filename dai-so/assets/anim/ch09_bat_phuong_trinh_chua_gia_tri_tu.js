/* Hoạt hình ch09 bài 3: |x − p| < r (một đoạn) và |x − p| > r (hai tia) */
GeoAnim.register('ch09_bat_phuong_trinh_chua_gia_tri_tu', {
  bbox: [-7, 9.5, 11, -3.5], axes: 'numbers',
  build: function (S, K) {
    function n(v) { var s = String(Math.round(v * 10) / 10); if (s === '-0') s = '0'; return s.replace('.', '{,}'); }

    var p = 2, r = S.value(3);
    var V = S.polyline([[-7, 9], [p, 0], [11, 9]], { color: K.blue, width: 3.5 });
    var line = S.line(function () { return [0, r.s.v]; }, function () { return [1, r.s.v]; }, { color: K.yellow, width: 2.5 });
    var rl = S.tex(function () { return [9.8, r.s.v + 0.7]; }, function () { return 'y = ' + n(r.s.v); }, { color: K.yellow, size: 0.9 });
    var rp = function () { return Math.max(r.s.v, 0); };
    var pos = function () { return r.s.v > 0.01; };
    // đoạn nghiệm của "<"
    var fillG = S.polygon(function () { var q = rp(); return [[p - q, q], [p, 0], [p + q, q]]; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.28, visible: pos });
    var hiG = S.polyline(function () { var q = rp(); return [[p - q, q], [p, 0], [p + q, q]]; }, { color: K.green, width: 5, visible: pos });
    var segG = S.segment(function () { return [p - rp(), 0]; }, function () { return [p + rp(), 0]; }, { color: K.green, width: 6, visible: pos });
    var eG1 = S.circle(function () { return [p - rp(), 0]; }, 0.14, { color: K.green, fill: '#0f1117', fillOpacity: 1, width: 3, visible: pos });
    var eG2 = S.circle(function () { return [p + rp(), 0]; }, 0.14, { color: K.green, fill: '#0f1117', fillOpacity: 1, width: 3, visible: pos });
    // hai tia nghiệm của ">"
    var hiO1 = S.polyline(function () { var q = rp(); return [[-7, 9], [p - q, q]]; }, { color: K.orange, width: 5 });
    var hiO2 = S.polyline(function () { var q = rp(); return [[p + q, q], [11, 9]]; }, { color: K.orange, width: 5 });
    var segO1 = S.segment([-6.9, 0], function () { return [p - rp(), 0]; }, { color: K.orange, width: 6 });
    var segO2 = S.segment(function () { return [p + rp(), 0]; }, [10.9, 0], { color: K.orange, width: 6 });
    var eO1 = S.circle(function () { return [p - rp(), 0]; }, 0.14, { color: K.orange, fill: '#0f1117', fillOpacity: 1, width: 3, visible: pos });
    var eO2 = S.circle(function () { return [p + rp(), 0]; }, 0.14, { color: K.orange, fill: '#0f1117', fillOpacity: 1, width: 3, visible: pos });
    // trực giác
    var C0 = S.point([p, 0], { color: K.blue, r: 7 });
    var aR = S.arrow([p, 1.2], [p + 3, 1.2], { color: K.yellow, width: 3 }), aL = S.arrow([p, 1.2], [p - 3, 1.2], { color: K.yellow, width: 3 });
    var tr = S.tex([p + 1.5, 1.9], 'r = 3', { color: K.yellow, size: 0.9 });
    var tr2 = S.tex([p - 1.5, 1.9], 'r = 3', { color: K.yellow, size: 0.9 });
    var t1 = S.tex([-3.5, -2.6], function () {
      return '|x - 2| < ' + n(r.s.v) + '\\ \\Leftrightarrow\\ ' + (r.s.v > 0.01 ? n(p - r.s.v) + ' < x < ' + n(p + r.s.v) : '\\text{vô nghiệm}');
    }, { color: K.green, size: 1.1 });
    var t2 = S.tex([-3.5, -2.6], function () {
      return '|x - 2| > ' + n(r.s.v) + '\\ \\Leftrightarrow\\ ' + (r.s.v > 0.01 ? 'x < ' + n(p - r.s.v) + '\\ \\text{hoặc}\\ x > ' + n(p + r.s.v) : '\\text{mọi } x');
    }, { color: K.orange, size: 1.1 });
    var sum = S.tex([5.5, 7.8], '<\\ \\to\\ \\text{một đoạn}\\qquad >\\ \\to\\ \\text{hai tia}', { color: K.yellow, size: 0.95 });

    S.step('Các số $x$ cách điểm $2$ <b>gần hơn</b> $3$ đơn vị: khoảng cách $|x - 2| < 3$. Đó là mọi điểm nằm giữa $-1$ và $5$.',
      [S.create(C0), S.create([aR, aL], { delay: 0.5 }), S.write([tr, tr2], { delay: 1 }), S.create(segG, { delay: 1.5 }), S.fadeIn([eG1, eG2], { delay: 2 })]);
    S.step('Vẽ đồ thị $y = |x - 2|$ và đường ngang $y = 3$. Phần chữ V nằm <b>dưới</b> đường ngang là nơi $|x - 2| < 3$.',
      [S.fadeOut([aR, aL, tr, tr2]), S.create(V, { dur: 1.6 }), S.create(line, { delay: 1.4 }), S.write(rl, { delay: 1.4 }), S.create([fillG, hiG], { delay: 2.4 })]);
    S.step('Chiếu xuống trục hoành: $-3 < x - 2 < 3$, tức <b>$-1 < x < 5$</b> — một đoạn liền, hai đầu bỏ ngỏ (vòng rỗng).',
      [S.write(t1)]);
    S.step('Kéo đường ngang xuống $r = 1$: đoạn nghiệm co lại thành $1 < x < 3$. Bán kính càng nhỏ, nghiệm càng gần tâm $2$.',
      [S.set(r, { v: 1, dur: 2.5, ease: 'inOut' })]);
    S.step('Đổi sang $|x - 2| > r$ (đưa $r$ về $3$): giờ ta lấy phần chữ V nằm <b>trên</b> đường ngang.',
      [S.fadeOut([fillG, hiG, segG, eG1, eG2, t1], { dur: 0.5 }), S.set(r, { v: 3, dur: 1.6, ease: 'inOut' }), S.create([hiO1, hiO2, segO1, segO2], { delay: 1.8 }), S.fadeIn([eO1, eO2], { delay: 2.6 }), S.write(t2, { delay: 2.2 })]);
    S.step('Nghiệm là <b>hai tia</b>: $x < -1$ hoặc $x > 5$ — các điểm xa tâm $2$ hơn $3$ đơn vị. Chữ “hoặc” nghĩa là hợp của hai tập.',
      [S.indicate([segO1, segO2], { color: K.yellow })]);
    S.step('Khi vế phải âm, $r = -1{,}5$: đường ngang nằm dưới chữ V nên $|x - 2| > r$ <b>đúng với mọi $x$</b>, còn $|x - 2| < r$ thì vô nghiệm.',
      [S.set(r, { v: -1.5, dur: 2.5, ease: 'inOut' })]);
    S.step('Tổng kết: dấu “nhỏ hơn” cho <b>một đoạn</b> (gần tâm), dấu “lớn hơn” cho <b>hai tia</b> (xa tâm).',
      [S.set(r, { v: 3, dur: 1.5, ease: 'inOut' }), S.write(sum, { delay: 1.2 }), S.indicate(sum, { delay: 2.5 })], { wait: 1.5 });
  }
});
