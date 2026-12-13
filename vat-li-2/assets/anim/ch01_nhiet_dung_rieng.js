/* Hoạt hình ch01 bài 5: đồ thị đun nóng 1 kg nước đá -20 °C thành hơi 120 °C; Q = mc dT và Q = mL (không vẽ đúng tỉ lệ ngang) */
GeoAnim.register('ch01_nhiet_dung_rieng', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var m = 1, cI = 2100, cW = 4180, cS = 2010, Lf = 3.34e5, Lv = 2.26e6;
    var Q1 = m * cI * 20 / 1000, Q2 = m * Lf / 1000, Q3 = m * cW * 100 / 1000, Q4 = m * Lv / 1000, Q5 = m * cS * 20 / 1000;
    var Qt = Q1 + Q2 + Q3 + Q4 + Q5;
    var OX = -6.5, OY = -3.6;
    function gy(T) { return OY + (T + 20) * 0.0571; }
    var V = [[-6.5, -20], [-4.5, 0], [-2.2, 0], [1.0, 100], [5.0, 100], [7.0, 120]];
    function P(i) { return [V[i][0], gy(V[i][1])]; }
    var s = S.value(0);
    function posAt(t) {
      var i = Math.min(4, Math.floor(t)), f = Math.min(1, t - i);
      if (t >= 5) { i = 4; f = 1; }
      var a = V[i], b = V[i + 1];
      return [a[0] + (b[0] - a[0]) * f, gy(a[1] + (b[1] - a[1]) * f)];
    }
    var path = S.path(function () {
      var a = [P(0)], i, t = s.s.v;
      for (i = 1; i <= 5; i++) { if (t >= i) a.push(P(i)); else { a.push(posAt(t)); break; } }
      return a;
    }, { color: K.yellow, width: 4 });
    var cur = S.point(function () { return posAt(s.s.v); }, { color: K.yellow, r: 7 });
    var ax = S.arrow([OX, OY], [7.8, OY], { color: K.grey, width: 2 });
    var ay = S.arrow([OX, OY], [OX, 4.2], { color: K.grey, width: 2 });
    var lq = S.tex([7.3, OY - 0.4], 'Q', { color: K.grey, size: 0.85 });
    var lt = S.tex([OX + 1.0, 4.1], 't\\ (^\\circ\\text{C})', { color: K.grey, size: 0.8 });
    var h0 = S.segment([OX, gy(0)], [7.5, gy(0)], { color: K.grey, dash: 6, width: 1.5 });
    var h100 = S.segment([OX, gy(100)], [7.5, gy(100)], { color: K.grey, dash: 6, width: 1.5 });
    var n0 = S.tex([OX - 0.4, gy(0)], '0', { color: K.grey, size: 0.7 });
    var n100 = S.tex([OX - 0.5, gy(100)], '100', { color: K.grey, size: 0.7 });
    var cols = [K.teal, K.white, K.blue, K.red, K.purple];
    var qs = [Q1, Q2, Q3, Q4, Q5], qn = ['Q_1', 'Q_2', 'Q_3', 'Q_4', 'Q_5'];
    var ql = qs.map(function (q, i) {
      return S.tex([(V[i][0] + V[i + 1][0]) / 2, OY - 0.65], qn[i] + '=' + S.fmt(q, 0), { color: cols[i], size: 0.6 });
    });
    var note = S.tex([0, -4.85], '(\\text{đơn vị kJ; trục ngang không vẽ đúng tỉ lệ})', { color: K.grey, size: 0.6 });
    var f = S.tex([-0.5, 4.6], 'Q = m c\\,\\Delta T', { color: K.yellow, size: 1.0 });
    var tag = S.tex([-4.2, 2.3], '', { color: K.white, size: 0.8 });
    var f1 = 'Q_1 = m c_{đá} \\Delta T = 1 \\cdot 2100 \\cdot 20 = ' + S.fmt(Q1, 0) + '\\ \\text{kJ}';
    var f2 = 'Q_2 = m L_{nc} = 1 \\cdot 3{,}34\\cdot10^5 = ' + S.fmt(Q2, 0) + '\\ \\text{kJ}\\quad (T\\ \\text{không đổi})';
    var f3 = 'Q_3 = m c_{nước} \\Delta T = 1 \\cdot 4180 \\cdot 100 = ' + S.fmt(Q3, 0) + '\\ \\text{kJ}';
    var f4 = 'Q_4 = m L_{hh} = 1 \\cdot 2{,}26\\cdot10^6 = ' + S.fmt(Q4, 0) + '\\ \\text{kJ}\\quad (T\\ \\text{không đổi})';
    var f5 = 'Q_5 = m c_{hơi} \\Delta T = 1 \\cdot 2010 \\cdot 20 = ' + S.fmt(Q5, 1) + '\\ \\text{kJ}';
    var fs = S.tex([-1.5, 3.85], f1, { color: cols[0], size: 0.75 });
    var tot = S.tex([-1.5, 3.85], 'Q = Q_1 + Q_2 + Q_3 + Q_4 + Q_5 \\approx ' + S.fmt(Qt, 0) + '\\ \\text{kJ}', { color: K.yellow, size: 0.75 });
    var lb = [
      S.text([-5.6, gy(-8) + 0.5], 'đá', { color: K.teal }),
      S.text([-3.3, gy(0) + 0.6], 'đá + nước', { color: K.white }),
      S.text([-1.1, gy(50) + 0.6], 'nước', { color: K.blue }),
      S.text([3.0, gy(100) + 0.6], 'nước + hơi', { color: K.red }),
      S.text([6.2, gy(110) - 0.7], 'hơi', { color: K.purple })
    ];

    S.step('Cấp nhiệt đều cho $1$ kg nước đá ở $-20$ °C cho tới khi thành hơi $120$ °C. Nhiệt độ thay đổi thế nào theo nhiệt lượng $Q$?',
      [S.create([ax, ay]), S.write([lq, lt, n0, n100], { delay: 0.5 }), S.create([h0, h100], { delay: 0.8 }), S.fadeIn(cur, { delay: 1 })]);
    S.step('Đoạn 1: đá nóng lên từ $-20$ °C đến $0$ °C, theo $Q = mc\\Delta T$ với $c_{đá} = 2100$ J/(kg·K).',
      [S.write(f), S.fadeIn(path), S.set(s, { v: 1, dur: 3, ease: 'linear' }), S.write(fs, { delay: 0.5 }), S.fadeIn(lb[0], { delay: 0.5 }), S.write(ql[0], { delay: 2.5 })]);
    S.step('Đoạn 2: đá <b>tan</b> ở $0$ °C. Nhiệt độ <b>đứng yên</b> — nhiệt dùng để phá liên kết, $Q = mL_{nc}$.',
      [S.retex(fs, f2), S.set(fs, { color: K.white }), S.fadeIn(lb[1]), S.set(s, { v: 2, dur: 3, ease: 'linear' }), S.write(ql[1], { delay: 2.5 })]);
    S.step('Đoạn 3: nước nóng từ $0$ đến $100$ °C. $c_{nước} = 4180$ J/(kg·K) lớn nên cần nhiều nhiệt hơn đá.',
      [S.retex(fs, f3), S.set(fs, { color: K.blue }), S.fadeIn(lb[2]), S.set(s, { v: 3, dur: 3, ease: 'linear' }), S.write(ql[2], { delay: 2.5 })]);
    S.step('Đoạn 4: nước <b>sôi</b> ở $100$ °C, nhiệt độ lại không đổi. Hóa hơi cần $Q = mL_{hh}$ — nhiều nhất trong cả quá trình.',
      [S.retex(fs, f4), S.set(fs, { color: K.red }), S.fadeIn(lb[3]), S.set(s, { v: 4, dur: 4, ease: 'linear' }), S.write(ql[3], { delay: 3.5 })]);
    S.step('Đoạn 5: hơi nước nóng lên đến $120$ °C với $c_{hơi} = 2010$ J/(kg·K).',
      [S.retex(fs, f5), S.set(fs, { color: K.purple }), S.fadeIn(lb[4]), S.set(s, { v: 5, dur: 2.5, ease: 'linear' }), S.write(ql[4], { delay: 2 }), S.write(note, { delay: 2.2 })]);
    S.step('Cộng năm đoạn được tổng nhiệt lượng. Hai đoạn nằm ngang (đổi trạng thái) chiếm phần lớn.',
      [S.fadeOut(fs, { dur: 0.4 }), S.write(tot, { delay: 0.5 }), S.indicate([ql[1], ql[3]], { delay: 1 })]);
    S.step('<b>Tóm lại:</b> đổi nhiệt độ: $Q = mc\\Delta T$; đổi trạng thái (nhiệt độ không đổi): $Q = mL$.',
      [S.indicate(tot, { dur: 1.2 }), S.indicate(f, { delay: 0.6 })], { wait: 1.5 });
  }
});
