/* Hoạt hình ch19 bài 4: mô hình một biến — h = -5t² + 20t + 1, khi nào bóng cao hơn 16 m */
GeoAnim.register('ch19_mo_hinh_mot_bien', {
  bbox: [-3, 11.5, 17, -1],
  build: function (S, K) {
    var kx = 2.5, ky = 1 / 2.2;
    function X(t) { return kx * t; }
    function Y(h) { return h * ky; }
    function h(t) { return -5 * t * t + 20 * t + 1; }
    var disc = 20 * 20 - 4 * 5 * 15;
    var t1 = (20 - Math.sqrt(disc)) / 10, t2 = (20 + Math.sqrt(disc)) / 10;
    var tEnd = (20 + Math.sqrt(400 + 20)) / 10;
    var axT = S.arrow([-0.3, 0], [X(4.4), 0], { color: K.grey, width: 2 });
    var axH = S.arrow([0, -0.3], [0, 10.6], { color: K.grey, width: 2 });
    var lt = S.tex([X(4.4) + 0.2, -0.7], 't\\ (\\text{giây})', { color: K.muted, size: 0.85 });
    var lh = S.tex([1.3, 10.6], 'h\\ (\\text{m})', { color: K.muted, size: 0.85 });
    var ticks = [1, 2, 3, 4].map(function (t) { return S.tex([X(t), -0.7], String(t), { color: K.muted, size: 0.8 }); });
    var curve = S.graph(function (x) { return Y(h(x / kx)); }, 0, X(tEnd), { color: K.blue, width: 3 });
    var fm = S.tex([14, 8.8], 'h = -5t^2 + 20t + 1', { color: K.blue, size: 1 });
    var tv = S.value(0);
    var ball = S.point(function () { return [X(tv.s.v), Y(h(tv.s.v))]; }, { color: K.yellow, r: 7 });
    var drop = S.segment(function () { return [X(tv.s.v), 0]; }, function () { return [X(tv.s.v), Y(h(tv.s.v))]; }, { color: K.yellow, dash: 6, width: 2 });
    var rd = S.tex([14, 6.9], function () { return 't = ' + S.fmt(tv.s.v, 1) + '\\ \\text{s}'; }, { color: K.yellow, size: 0.95 });
    var rd2 = S.tex([14, 5.8], function () { return 'h = ' + S.fmt(h(tv.s.v), 1) + '\\ \\text{m}'; }, { color: K.yellow, size: 0.95 });
    var line = S.segment([0, Y(16)], [X(4.4), Y(16)], { color: K.red, dash: 8, width: 2 });
    var l16 = S.tex([-1, Y(16)], '16', { color: K.red, size: 0.9 });
    var ask = S.tex([14, 3.5], 'h > 16\\ ?', { color: K.red, size: 1.1 });
    var p1 = S.point([X(t1), Y(16)], { color: K.green, r: 6 });
    var p2 = S.point([X(t2), Y(16)], { color: K.green, r: 6 });
    var d1 = S.segment([X(t1), Y(16)], [X(t1), 0], { color: K.green, dash: 5, width: 2 });
    var d2 = S.segment([X(t2), Y(16)], [X(t2), 0], { color: K.green, dash: 5, width: 2 });
    var arc = S.graph(function (x) { return Y(h(x / kx)); }, X(t1), X(t2), { color: K.green, width: 5 });
    var iv = S.segment([X(t1), 0], [X(t2), 0], { color: K.green, width: 6 });
    var al1 = S.tex([14, 8.3 - 0.3], '-5t^2 + 20t + 1 > 16', { color: K.white, size: 0.9 });
    var al2 = S.tex([14, 6.9 - 0.4], 't^2 - 4t + 3 < 0', { color: K.white, size: 0.95 });
    var al3 = S.tex([14, 5.5 - 0.4], '(t - 1)(t - 3) < 0', { color: K.white, size: 0.95 });
    var al4 = S.tex([14, 4.1 - 0.4], '1 < t < 3', { color: K.green, size: 1.2 });
    var ans = S.tex([14, 2.2], '3 - 1 = 2\\ \\text{giây}', { color: K.yellow, size: 1.1 });
    var sm = S.tex([14, 0.7], '\\text{lập – giải – diễn giải}', { color: K.yellow, size: 0.9 });

    S.step('Ném một quả bóng lên: độ cao sau $t$ giây là $h = -5t^2 + 20t + 1$ (mét). Đồ thị là một parabol.',
      [S.create(axT), S.create(axH), S.write(lt), S.write(lh), S.lag(S.fadeIn(ticks), 0.1, 0.5), S.create(curve, { delay: 1, dur: 2 }), S.write(fm, { delay: 1.2 })]);
    S.step('Bóng bay lên rồi rơi xuống. Khi $t = 2$ giây, bóng lên cao nhất: $h = ' + h(2) + '$ m.',
      [S.fadeIn([ball, drop, rd, rd2]), S.set(tv, { v: 4, dur: 5, delay: 0.3, ease: 'inOut' })]);
    S.step('Câu hỏi: trong khoảng thời gian nào bóng cao hơn $16$ m? Vẽ đường ngang $h = 16$.',
      [S.fadeOut([rd, rd2], { dur: 0.3 }), S.create(line, { delay: 0.3 }), S.write(l16, { delay: 0.6 }), S.write(ask, { delay: 1 })]);
    S.step('Đường ngang cắt parabol tại hai điểm: $t = ' + t1 + '$ và $t = ' + t2 + '$. Đó là hai nghiệm của $-5t^2 + 20t + 1 = 16$.',
      [S.fadeOut([ball, drop], { dur: 0.3 }), S.create(p1, { delay: 0.3 }), S.create(p2, { delay: 0.8 }), S.create(d1, { delay: 1 }), S.create(d2, { delay: 1.3 })]);
    S.step('Phần parabol <b>nằm trên</b> đường ngang ứng với các $t$ giữa hai nghiệm: $1 < t < 3$.',
      [S.fadeOut(ask, { dur: 0.3 }), S.create(arc, { delay: 0.3, dur: 1.2 }), S.create(iv, { delay: 1, dur: 1.2 })]);
    S.step('Bằng đại số: chuyển vế, chia cho $-5$ (đổi chiều bất đẳng thức), phân tích thành $(t-1)(t-3) < 0$.',
      [S.write(al1), S.write(al2, { delay: 1 }), S.write(al3, { delay: 2 }), S.write(al4, { delay: 3 })]);
    S.step('Diễn giải theo ngữ cảnh: bóng ở trên $16$ m trong $3 - 1 = 2$ giây.',
      [S.write(ans), S.indicate(arc, { delay: 0.5 })]);
    S.step('<b>Tổng kết:</b> chọn ẩn, lập mô hình, giải (đồ thị và đại số khớp nhau), rồi trả lời bằng lời kèm đơn vị.',
      [S.write(sm), S.indicate(al4, { delay: 0.5 })], { wait: 1.5 });
  }
});
