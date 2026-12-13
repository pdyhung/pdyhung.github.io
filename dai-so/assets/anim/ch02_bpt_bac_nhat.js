/* Hoạt hình ch02 bài 5: 2x + 3 < 11 trên trục số — thử nghiệm, vòng rỗng/đặc, đổi chiều khi nhân số âm */
GeoAnim.register('ch02_bpt_bac_nhat', {
  bbox: [-8, 5, 8, -3.4],
  build: function (S, K) {
    var bg = K.bg || '#0f1117', Y = 0.8, i;
    var base = S.arrow([-7.2, Y], [7.8, Y], { color: K.grey, width: 2 });
    var tk = [];
    for (i = -6; i <= 7; i++) tk.push(S.tex([i, Y - 0.6], String(i), { color: K.muted, size: 0.7 }));
    var eq = S.tex([0, 4.2], '2x + 3 < 11', { size: 1.6 });
    var tv = S.value(-1);
    var ok = function () { return 2 * tv.s.v + 3 < 11; };
    var P = S.point(function () { return [tv.s.v, Y]; }, { color: function () { return ok() ? K.green : K.red; }, r: 7 });
    var read = S.tex([0, -1.6], function () {
      var x = tv.s.v;
      return 'x = ' + S.fmt(x, 1) + ' \\;\\Rightarrow\\; 2x + 3 = ' + S.fmt(2 * x + 3, 1) + (ok() ? ' < 11 \\;\\checkmark' : ' \\ge 11 \\;\\times');
    }, { color: function () { return ok() ? K.green : K.red; }, size: 1.05 });
    var sol = S.tex([0, 2.9], '2x + 3 - 3 < 11 - 3', { size: 1.2 });
    var ray = S.segment([-7, Y], [4, Y], { color: K.green, width: 7 });
    var cir = S.circle([4, Y], 0.2, { color: K.green, fill: bg, fillOpacity: 1, width: 3.5 });
    var s = S.value(0);
    var q = function (v) { return Math.round(v); };
    var P1 = S.point(function () { return [2 * (1 - 2 * s.s.v), Y]; }, { color: K.blue, r: 7 });
    var P2 = S.point(function () { return [5 * (1 - 2 * s.s.v), Y]; }, { color: K.orange, r: 7 });
    var L1 = S.tex(function () { return [2 * (1 - 2 * s.s.v), Y + 0.9]; }, function () { return String(q(2 * (1 - 2 * s.s.v))); }, { color: K.blue, size: 1.1 });
    var L2 = S.tex(function () { return [5 * (1 - 2 * s.s.v), Y + 0.9]; }, function () { return String(q(5 * (1 - 2 * s.s.v))); }, { color: K.orange, size: 1.1 });
    var cmp = S.tex([0, 3.2], function () { return s.s.v < 0.5 ? '2 < 5' : '-2 > -5'; }, { color: K.yellow, size: 1.5 });
    var neg = S.tex([0, 4.2], '-2x + 3 < 11', { size: 1.6 });
    var n1 = S.tex([0, 2.9], '-2x < 8', { size: 1.2 });
    var n2 = S.tex([0, 2.0], 'x > -4', { size: 1.4, color: K.yellow });
    var ray2 = S.segment([-4, Y], [7.6, Y], { color: K.green, width: 7 });
    var cir2 = S.circle([-4, Y], 0.2, { color: K.green, fill: bg, fillOpacity: 1, width: 3.5 });
    var rule = S.tex([0, -2.2], '\\text{nhân hoặc chia cho số âm } \\Rightarrow \\text{ đổi chiều dấu}', { color: K.yellow, size: 1 });

    S.step('Một bất phương trình có thể có <b>cả một tập nghiệm</b>. Hãy thử xem những số nào thỏa $2x + 3 < 11$ trên trục số.',
      [S.write(eq), S.create(base, { delay: 0.4 }), S.lag(S.fadeIn(tk), 0.05, 0.8)]);
    S.step('Cho $x$ chạy từ $-1$ lên: điểm <b>xanh</b> nghĩa là vế trái nhỏ hơn $11$ (nghiệm).',
      [S.fadeIn([P, read]), S.set(tv, { v: 3.5, dur: 4, delay: 0.4, ease: 'inOut' })]);
    S.step('Đến $x = 4$ thì $2x + 3 = 11$, không còn nhỏ hơn $11$: điểm chuyển <b>đỏ</b>. Từ đó trở đi đều không phải nghiệm.',
      [S.set(tv, { v: 6, dur: 3, ease: 'inOut' })]);
    S.step('Giải như phương trình: trừ $3$ hai vế được $2x < 8$, chia cho $2$ (dương, giữ chiều) được $x < 4$.',
      [S.fadeOut([P, read], { dur: 0.5 }), S.write(sol, { delay: 0.5 }), S.retex(sol, '2x < 8', { delay: 2 }), S.retex(sol, 'x < 4', { delay: 3.5 })], { wait: 0.5 });
    S.step('Biểu diễn: tô phần bên trái $4$; <b>vòng rỗng</b> ở $4$ vì $4$ không phải nghiệm. Tập nghiệm là $x < 4$.',
      [S.create(ray, { dur: 1.2 }), S.create(cir, { delay: 1.1, dur: 0.5 }), S.indicate(sol, { delay: 1.5 })]);
    S.step('Nếu đề là $2x + 3 \\le 11$ thì $x = 4$ cũng là nghiệm: vòng rỗng được tô đặc thành <b>vòng đặc</b>.',
      [S.retex(eq, '2x + 3 \\le 11', { delay: 0.3 }), S.retex(sol, 'x \\le 4', { delay: 0.3 }), S.set(cir, { fillOpacity: 1, fill: K.green, delay: 1, dur: 0.8 })]);
    S.step('Vì sao nhân với số âm phải đổi chiều? Xem $2 < 5$ rồi nhân cả hai với $-1$: hai điểm lật qua $0$ và thứ tự bị đảo.',
      [S.fadeOut([ray, cir, sol, eq], { dur: 0.5 }), S.fadeIn([P1, P2, L1, L2, cmp], { delay: 0.6 }), S.set(s, { v: 1, dur: 3, delay: 2, ease: 'inOut' })]);
    S.step('Giải $-2x + 3 < 11$: được $-2x < 8$, rồi chia cho $-2$ và <b>đổi chiều</b>: $x > -4$. Tập nghiệm nằm bên phải $-4$.',
      [S.fadeOut([P1, P2, L1, L2, cmp], { dur: 0.5 }), S.write(neg, { delay: 0.5 }), S.write(n1, { delay: 1.2 }), S.write(n2, { delay: 2.4 }),
       S.create(ray2, { delay: 3, dur: 1.2 }), S.create(cir2, { delay: 4, dur: 0.5 })]);
    S.step('<b>Tóm lại:</b> cộng, trừ hay nhân, chia số dương thì giữ chiều; nhân, chia số âm thì đổi chiều. Vòng rỗng cho $<, >$; vòng đặc cho $\\le, \\ge$.',
      [S.write(rule), S.indicate(rule, { delay: 1.2 }), S.indicate(n2, { delay: 0.5 })], { wait: 1.5 });
  }
});
