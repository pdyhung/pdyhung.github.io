/* Hoạt hình ch01 bài 2: nhịp thích hợp của từng loại dầm; vì sao dầm cao (I tỉ lệ h^3) vượt nhịp lớn */
GeoAnim.register('ch01_loai_dam', {
  bbox: [-3, 10, 21, -4],
  build: function (S, K) {
    var f = function (v, d) { return S.fmt(v, d); };
    var X = function (m) { return (m - 10) * 0.6; };
    var types = [
      { n: '\\text{Dầm bản rỗng}', r: [12, 24], c: K.teal, y: 7.4 },
      { n: '\\text{Dầm T}', r: [18, 33], c: K.green, y: 5.5 },
      { n: '\\text{Dầm I}', r: [24, 33], c: K.blue, y: 3.6 },
      { n: '\\text{Dầm Super-T}', r: [35, 40], c: K.orange, y: 1.7 }
    ];
    var axis = S.arrow([X(10) - 0.3, -0.4], [X(42), -0.4], { color: K.muted, width: 2 });
    var tk = [];
    for (var m = 10; m <= 40; m += 5) {
      tk.push(S.segment([X(m), -0.55], [X(m), -0.25], { color: K.muted, width: 2 }));
      tk.push(S.tex([X(m), -1.1], String(m), { color: K.muted, size: 0.7 }));
    }
    var axl = S.tex([X(42) - 1.2, 0.3], '\\text{nhịp (m)}', { color: K.muted, size: 0.75 });
    var bars = types.map(function (t) {
      return {
        bar: S.polygon([[X(t.r[0]), t.y], [X(t.r[1]), t.y], [X(t.r[1]), t.y + 0.7], [X(t.r[0]), t.y + 0.7]], { color: t.c, fill: t.c, fillOpacity: 0.45, width: 2.5 }),
        nm: S.tex([X(t.r[0]), t.y + 1.15], t.n, { color: t.c, size: 0.85, anchor: 'left' }),
        rg: S.tex([X(t.r[1]) + 0.3, t.y + 0.35], t.r[0] + '\\text{–}' + t.r[1] + '\\ \\text{m}', { color: t.c, size: 0.8, anchor: 'left' })
      };
    });
    var mark = S.line([X(20), -0.4], [X(20), 9.5], { color: K.yellow, width: 2, dash: 7 });
    var mt = S.tex([X(20) + 0.2, 9.6], '20\\ \\text{m}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var allBars = [];
    bars.forEach(function (b) { allBars.push(b.bar, b.nm, b.rg); });
    var hv = S.value(6), bw = 4;
    var rc = S.polygon(function () { return [[4, -3], [4 + bw, -3], [4 + bw, -3 + hv.s.v], [4, -3 + hv.s.v]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var tb = S.tex([6, -3.6], 'b = 400\\ \\text{mm}', { color: K.white, size: 0.8 });
    var th = S.tex(function () { return [3.5, -3 + hv.s.v / 2]; }, function () { return 'h = ' + f(hv.s.v * 100, 0) + '\\ \\text{mm}'; }, { color: K.green, size: 0.85, anchor: 'right' });
    var Af = function (h) { return 400 * h * 100; }, If = function (h) { return 400 * Math.pow(h * 100, 3) / 12 / 1e9; };
    var tA = S.tex([10.5, 6.2], function () { return 'A = bh = ' + f(Af(hv.s.v) / 1000, 0) + '\\cdot 10^3\\ \\text{mm}^2'; }, { color: K.orange, size: 1, anchor: 'left' });
    var tI = S.tex([10.5, 4.2], function () { return 'I = \\dfrac{bh^3}{12} = ' + f(If(hv.s.v), 1) + '\\cdot 10^9\\ \\text{mm}^4'; }, { color: K.yellow, size: 1, anchor: 'left' });
    var tR = S.tex([10.5, 1.8], '\\dfrac{A_2}{A_1} = ' + f(Af(12) / Af(6), 0) + ',\\quad \\dfrac{I_2}{I_1} = ' + f(If(12) / If(6), 0), { color: K.white, size: 1.1, anchor: 'left' });
    S.step('Mỗi loại dầm có một <b>khoảng nhịp hợp lý</b>. Trục ngang là nhịp, thanh màu là khoảng thường dùng.',
      [S.create(axis), S.create(tk, { delay: 0.3 }), S.write(axl, { delay: 0.5 })]);
    S.step('Nhịp ngắn 12–24 m: <b>dầm bản rỗng</b> thấp. Nhịp 18–33 m: <b>dầm T</b>.',
      [S.create(bars[0].bar), S.write(bars[0].nm, { delay: 0.3 }), S.write(bars[0].rg, { delay: 0.5 }), S.create(bars[1].bar, { delay: 1.2 }), S.write(bars[1].nm, { delay: 1.5 }), S.write(bars[1].rg, { delay: 1.7 })]);
    S.step('<b>Dầm I</b> (I33 phổ biến) cho 24–33 m, còn <b>Super-T</b> vươn tới 35–40 m.',
      [S.create(bars[2].bar), S.write(bars[2].nm, { delay: 0.3 }), S.write(bars[2].rg, { delay: 0.5 }), S.create(bars[3].bar, { delay: 1.2 }), S.write(bars[3].nm, { delay: 1.5 }), S.write(bars[3].rg, { delay: 1.7 })]);
    S.step('Ví dụ cầu vượt kênh nhịp $20$ m, cao độ khống chế thấp: chọn <b>dầm bản rỗng</b> (cao khoảng 0,65–0,75 m).',
      [S.create(mark), S.write(mt, { delay: 0.5 }), S.indicate(bars[0].bar, { delay: 0.8, dur: 1 })], { wait: 1 });
    S.step('Vì sao nhịp lớn cần dầm cao? Xét mặt cắt chữ nhật $400 \\times 600$ mm. Ta sẽ tăng chiều cao $h$.',
      [S.fadeOut(allBars.concat([axis, axl, mark, mt], tk), { dur: 0.5 }), S.create(rc, { delay: 0.6 }), S.write(th, { delay: 0.8 }), S.write(tb, { delay: 0.9 }), S.write(tA, { delay: 1.1 }), S.write(tI, { delay: 1.3 })]);
    S.step('Gấp đôi chiều cao: diện tích $A$ chỉ gấp 2, nhưng mô men quán tính $I$ gấp tới $2^3 = 8$ lần.',
      [S.set(hv, { v: 12, dur: 3, ease: 'inOut' }), S.write(tR, { delay: 3.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> dầm cao, đưa vật liệu ra xa trục trung hòa, tăng $I$ rất nhanh mà ít tăng trọng lượng – nên nhịp càng lớn dầm càng cao.',
      [S.indicate(tI, { dur: 1.2 }), S.indicate(tR, { delay: 0.4 })], { wait: 1.5 });
  }
});
