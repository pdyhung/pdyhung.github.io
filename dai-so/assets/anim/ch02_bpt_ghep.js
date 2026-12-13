/* Hoạt hình ch02 bài 6: bất phương trình ghép — "và" là giao, "hoặc" là hợp, có thể rỗng */
GeoAnim.register('ch02_bpt_ghep', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var bg = K.bg || '#0f1117', i;
    var YA = 3, YB = 1.4, YN = -0.3, YO = -1.9, YT = -3.4;
    function row(y) { return S.segment([-7, y], [7.6, y], { color: K.grey, width: 2 }); }
    var rows = [row(YA), row(YB), row(YN)];
    var rowO = row(YO);
    var tk = [];
    for (i = -6; i <= 7; i++) tk.push(S.tex([i, YT], String(i), { color: K.muted, size: 0.7 }));
    var la = S.tex([-7.6, YA + 0.75], 'x > -2', { color: K.blue, size: 1, anchor: 'left' });
    var lb = S.tex([-7.6, YB + 0.75], 'x \\le 5', { color: K.orange, size: 1, anchor: 'left' });
    var ln = S.tex([-7.6, YN + 0.75], '\\text{và}', { color: K.green, size: 1, anchor: 'left' });
    var lo = S.tex([-7.6, YO + 0.75], '\\text{hoặc}', { color: K.purple, size: 1, anchor: 'left' });
    var ra = S.segment([-2, YA], [7.6, YA], { color: K.blue, width: 7 });
    var ca = S.circle([-2, YA], 0.2, { color: K.blue, fill: bg, fillOpacity: 1, width: 3.5 });
    var rb = S.segment([-7, YB], [5, YB], { color: K.orange, width: 7 });
    var cb = S.circle([5, YB], 0.2, { color: K.orange, fill: K.orange, fillOpacity: 1, width: 3.5 });
    var band = S.polygon([[-2, YA + 0.5], [5, YA + 0.5], [5, YN - 0.4], [-2, YN - 0.4]], { color: K.green, fill: K.green, fillOpacity: 0.12, width: 0 });
    var rn = S.segment([-2, YN], [5, YN], { color: K.green, width: 7 });
    var cn1 = S.circle([-2, YN], 0.2, { color: K.green, fill: bg, fillOpacity: 1, width: 3.5 });
    var cn2 = S.circle([5, YN], 0.2, { color: K.green, fill: K.green, fillOpacity: 1, width: 3.5 });
    var tn = S.tex([7.8, YN + 0.75], '(-2;\\,5]', { color: K.green, size: 1.1, anchor: 'right' });
    var emp = S.tex([0, YN + 0.75], '\\varnothing\\;\\text{(không có số nào)}', { color: K.red, size: 1.1 });
    var ro1 = S.segment([-7, YO], [-1, YO], { color: K.purple, width: 7 });
    var ro2 = S.segment([3, YO], [7.6, YO], { color: K.purple, width: 7 });
    var co1 = S.circle([-1, YO], 0.2, { color: K.purple, fill: bg, fillOpacity: 1, width: 3.5 });
    var co2 = S.circle([3, YO], 0.2, { color: K.purple, fill: bg, fillOpacity: 1, width: 3.5 });
    var to = S.tex([7.8, YO + 0.75], '(-\\infty;\\,-1)\\cup(3;\\,+\\infty)', { color: K.purple, size: 1, anchor: 'right' });
    var rule = S.tex([0, 4.5], '\\text{và} \\to \\text{giao } (\\cap) \\qquad \\text{hoặc} \\to \\text{hợp } (\\cup)', { color: K.yellow, size: 1.1 });

    S.step('Hai điều kiện được nối bằng “và” hay “hoặc” cho kết quả khác nhau. Điều kiện thứ nhất: $x > -2$, vòng rỗng ở $-2$.',
      [S.create(rows[0]), S.lag(S.fadeIn(tk), 0.04, 0.3), S.write(la, { delay: 0.5 }), S.create(ra, { delay: 1 }), S.create(ca, { delay: 1.8, dur: 0.5 })]);
    S.step('Điều kiện thứ hai: $x \\le 5$, vòng đặc ở $5$ vì lấy cả $5$.',
      [S.create(rows[1]), S.write(lb, { delay: 0.3 }), S.create(rb, { delay: 0.7 }), S.create(cb, { delay: 1.5, dur: 0.5 })]);
    S.step('Nối bằng <b>“và”</b>: $x$ phải thỏa cả hai, tức nằm ở <b>phần chung</b> của hai vùng — đó là giao.',
      [S.create(rows[2]), S.write(ln), S.fadeIn(band, { delay: 0.5 }), S.create(rn, { delay: 1, dur: 1.2 }), S.create([cn1, cn2], { delay: 2, dur: 0.5 })]);
    S.step('Tập nghiệm là $-2 < x \\le 5$, viết bằng ký hiệu khoảng $(-2;\\,5]$.',
      [S.write(tn), S.indicate(rn, { delay: 0.8 })]);
    S.step('Đổi điều kiện: $x < -1$ <b>và</b> $x > 3$. Hai vùng bây giờ nằm ở hai phía và không chạm nhau.',
      [S.fadeOut([band, rn, cn1, cn2, tn], { dur: 0.5 }),
       S.retex(la, 'x < -1', { delay: 0.6 }), S.retex(lb, 'x > 3', { delay: 0.6 }),
       S.transform(ra, [[-7, YA], [-1, YA]], { delay: 0.6, dur: 1.2 }), S.shift(ca, [1, 0], { delay: 0.6, dur: 1.2 }),
       S.transform(rb, [[3, YB], [7.6, YB]], { delay: 0.6, dur: 1.2 }), S.shift(cb, [-2, 0], { delay: 0.6, dur: 1.2 }), S.set(cb, { fill: bg, delay: 0.6, dur: 1.2 })]);
    S.step('“Và”: không có số nào thuộc cả hai vùng, tập nghiệm là <b>rỗng</b> $\\varnothing$ — bất phương trình vô nghiệm.',
      [S.fadeIn(emp, { shift: [0, 0.3] }), S.indicate(emp, { delay: 0.6 })]);
    S.step('Nối bằng <b>“hoặc”</b>: chỉ cần thỏa một trong hai, nên lấy <b>gộp</b> cả hai vùng — đó là hợp.',
      [S.create(rowO, { delay: 0.3 }), S.write(lo, { delay: 0.5 }), S.create([ro1, ro2], { delay: 1, dur: 1.2 }), S.create([co1, co2], { delay: 2, dur: 0.5 }), S.write(to, { delay: 2.4 })]);
    S.step('<b>Tóm lại:</b> “và” lấy phần chung (giao, có thể rỗng); “hoặc” lấy phần gộp (hợp). Biểu diễn trên trục số rồi viết bằng ký hiệu khoảng.',
      [S.write(rule), S.indicate(to, { delay: 1 }), S.indicate(rule, { delay: 1.5 })], { wait: 1.5 });
  }
});
