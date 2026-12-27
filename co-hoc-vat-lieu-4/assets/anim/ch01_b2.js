// Hoạt hình ch01 bài 2: từ quan hệ mômen – độ cong tới phương trình vi phân đường đàn hồi EI y'' = M.
GeoAnim.register('ch01_b2', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var flat = [], bent = [], i, R = 9, cy = 2.6 - R;
    for (i = 0; i <= 40; i++) { var x = -5 + 10 * i / 40; flat.push([x, 2.6]); var a = (x / R); bent.push([R * Math.sin(a), cy + R * Math.cos(a)]); }
    var beam = S.polyline(flat, { color: K.white, width: 6 });
    var ML = S.arc([-5.25, 1.25], 0.75, 120, 300, { color: K.purple, width: 3.5, arrow: true }), MR = S.arc([5.25, 1.25], 0.75, 60, -120, { color: K.purple, width: 3.5, arrow: true });
    var tM = S.tex([-6.4, 2.3], 'M', { color: K.purple, size: 1.2 }), tM2 = S.tex([6.4, 2.3], 'M', { color: K.purple, size: 1.2 });
    var c0 = S.point([0, cy], { color: K.yellow, r: 5 });
    var r1 = S.segment([0, cy], [bent[8][0], bent[8][1]], { color: K.yellow, width: 2, dash: 6 }), r2 = S.segment([0, cy], [bent[32][0], bent[32][1]], { color: K.yellow, width: 2, dash: 6 });
    var trho = S.tex([-1.4, -1.6], '\\rho', { color: K.yellow, size: 1.3 });
    var e1 = S.tex([0, -1.9], '\\kappa = \\frac{1}{\\rho} = \\frac{M}{EI}', { color: K.white, size: 1.2 });
    var e2 = S.tex([0, -2.9], '\\frac{1}{\\rho} = \\frac{y\'\'}{\\left[1 + (y\')^2\\right]^{3/2}} \\;\\approx\\; y\'\'\\quad (y\' \\ll 1)', { color: K.white, size: 1.05 });
    var e3 = S.tex([0, -3.9], 'EI\\,\\frac{d^2y}{dx^2} = M(x)', { color: K.yellow, size: 1.35 });
    var ax = S.arrow([-6.8, -0.4], [-5.6, -0.4], { color: K.grey, width: 2 }), ay = S.arrow([-6.8, -0.4], [-6.8, 0.8], { color: K.grey, width: 2 });
    var tx = S.tex([-5.3, -0.4], 'x', { color: K.grey }), ty = S.tex([-6.8, 1.1], 'y', { color: K.grey });
    S.step('Một dầm thẳng, trục $x$ dọc dầm, $y$ hướng <b>lên</b> (quy ước của sách cho độ võng).', [S.create(beam), S.create([ax, ay], { delay: 0.5 }), S.write([tx, ty], { delay: 0.8 })]);
    S.step('Đặt hai ngẫu lực $M$ dương ở hai đầu (uốn “mặt cười”). Dầm cong thành một cung tròn.', [S.transform(beam, bent, { dur: 1.4 }), S.create([ML, MR], { delay: 1.2 }), S.write([tM, tM2], { delay: 1.5 })]);
    S.step('Cung tròn có tâm cong và bán kính cong $\\rho$. Ở Sách 3 ta đã có: độ cong tỉ lệ với mômen.', [S.fadeIn(c0), S.create([r1, r2], { delay: 0.3 }), S.write(trho, { delay: 0.6 }), S.fadeOut([c0, r1, r2, trho], { delay: 2.2 }), S.write(e1, { delay: 2.6 })]);
    S.step('Toán giải tích cho công thức độ cong của đường $y(x)$. Độ võng nhỏ nên $y\'$ rất bé, $(y\')^2$ bỏ qua được.', [S.write(e2)]);
    S.step('Ghép lại: <b>phương trình vi phân đường đàn hồi</b>. Biết $M(x)$, tích phân hai lần ra $y(x)$.', [S.write(e3), S.indicate(e3, { delay: 0.8 })], { wait: 1.5 });
  }
});
