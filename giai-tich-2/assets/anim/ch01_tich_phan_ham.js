/* Hoạt hình ch01 bài 5: ∫_0^π sin x dx = [−cos x]_0^π = 2 */
GeoAnim.register('ch01_tich_phan_ham', {
  bbox: [-0.6, 2.4, 7.4, -1.9], axes: true,
  build: function (S, K) {
    var PI = Math.PI;
    var lb = S.tex([PI, -0.3], '\\pi', { color: K.muted, size: 0.7 });
    var lb2 = S.tex([PI / 2, -0.3], '\\tfrac{\\pi}{2}', { color: K.muted, size: 0.6 });
    var gs = S.graph(Math.sin, 0, PI, { color: K.blue, width: 3 });
    var area = S.polygon(function () { var p = [[0, 0]], i; for (i = 0; i <= 60; i++) p.push([PI * i / 60, Math.sin(PI * i / 60)]); p.push([PI, 0]); return p; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.35 });
    var tq = S.tex([3.9, 1.8], '\\int_0^{\\pi} \\sin x\\,dx = ?', { color: K.text, size: 0.75, anchor: 'left' });
    var gF = S.graph(function (x) { return -Math.cos(x); }, 0, PI, { color: K.purple, width: 3, dash: 8 });
    var tF = S.tex([3.9, 1.0], '(-\\cos x)\' = \\sin x', { color: K.purple, size: 0.65, anchor: 'left' });
    var pa = S.point([0, -1], { color: K.orange, r: 5, label: 'F(0) = -1', labelDir: [0.8, -0.3] });
    var pb = S.point([PI, 1], { color: K.orange, r: 5, label: 'F(\\pi) = 1', labelDir: [0.15, 0.3] });
    var hl = S.segment([0, -1], [PI + 0.4, -1], { color: K.grey, width: 1.5, dash: 5 });
    var jump = S.arrow([PI + 0.35, -1], [PI + 0.35, 1], { color: K.yellow, width: 3 });
    var tj = S.tex([PI + 0.55, 0], '2', { color: K.yellow, size: 1, anchor: 'left' });
    var tcalc = S.tex([3.95, -0.4], '= -\\cos\\pi + \\cos 0', { color: K.yellow, size: 0.7, anchor: 'left' });
    var tcalc2 = S.tex([3.95, -0.9], '= 1 + 1 = 2', { color: K.yellow, size: 0.7, anchor: 'left' });
    var gen = S.tex([3.95, 1.0], '\\int_a^b f = F(b) - F(a)', { color: K.yellow, size: 0.6, anchor: 'left' });
    S.step('Tính diện tích một "vòm" của đồ thị $y = \\sin x$, từ $0$ đến $\\pi$.',
      [S.create(gs, { dur: 1.3 }), S.fadeIn([lb, lb2]), S.fadeIn(area, { delay: 1 }), S.write(tq, { delay: 1.2 })]);
    S.step('Không cần tổng Riemann: chỉ cần một nguyên hàm. Vì $(-\\cos x)\' = \\sin x$ nên chọn $F(x) = -\\cos x$ (nét tím).',
      [S.create(gF, { dur: 1.3 }), S.write(tF, { delay: 1 })]);
    S.step('Đọc giá trị $F$ ở hai cận: $F(0) = -1$ và $F(\\pi) = 1$.', [S.fadeIn(pa), S.fadeIn(pb, { delay: 0.6 })]);
    S.step('Tích phân bằng độ chênh $F(\\pi) - F(0)$: đồ thị $F$ đi lên đúng $2$ đơn vị.',
      [S.create(hl, { dur: 0.6 }), S.create(jump, { delay: 0.6, dur: 0.9 }), S.fadeIn(tj, { delay: 1.4 }), S.write(tcalc, { delay: 1.6 }), S.write(tcalc2, { delay: 2.4 })]);
    S.step('Vậy diện tích vòm sin đúng bằng $2$, một con số tròn trịa.', [S.retex(tq, '\\int_0^{\\pi} \\sin x\\,dx = 2'), S.indicate(area, { delay: 0.8 })]);
    S.step('Cách làm cho mọi hàm thường gặp: tra bảng nguyên hàm, rồi lấy $F(b) - F(a)$.', [S.fadeOut(tF, { dur: 0.4 }), S.write(gen, { delay: 0.4 }), S.indicate(gen, { delay: 2 })], { wait: 1.5 });
  }
});
