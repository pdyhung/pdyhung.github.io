GeoAnim.register('ch04_tinh_tai', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function vc(x, d) { return x.toFixed(d).replace('.', ','); }
    function vm(x, d) { return x.toFixed(d).replace('.', '{,}'); }
    var L = 32.4, gam = 24.5;
    var wg = 13.84, wSlab = 0.2 * 2.2 * gam, wDn = 5 * (0.2 * 1.1 * 2 * gam) / L;
    var wDC1 = wg + wSlab + wDn, wDC2 = 2 * (6 + 0.15 * 1.0 * gam) / 5, wDW = 0.075 * 22.5 * 8 / 5;
    var wT = wDC1 + wDC2 + wDW;
    var MDC1 = wDC1 * L * L / 8, MDC2 = wDC2 * L * L / 8, MDW = wDW * L * L / 8;
    var Ms = MDC1 + MDC2 + MDW, Mu = 1.25 * (MDC1 + MDC2) + 1.5 * MDW;
    var Vs = wT * L / 2;
    var xl = -6.5, xr = 6.5, sx = (xr - xl) / L, by = 1.0, hs = 0.045;
    function X(x) { return xl + x * sx; }
    var beam = S.segment([xl, by], [xr, by], { color: K.white, width: 7 });
    var supL = S.polygon([[xl, by - 0.2], [xl - 0.35, by - 0.7], [xl + 0.35, by - 0.7]], { color: K.muted, fill: K.muted, fillOpacity: 0.4, width: 2 });
    var supR = S.polygon([[xr, by - 0.2], [xr - 0.35, by - 0.7], [xr + 0.35, by - 0.7]], { color: K.muted, fill: K.muted, fillOpacity: 0.4, width: 2 });
    var dimA = S.arrow([xl, by - 1.0], [xr, by - 1.0], { color: K.muted, width: 1.5 });
    var dimB = S.arrow([xr, by - 1.0], [xl, by - 1.0], { color: K.muted, width: 1.5 });
    var dimL = S.tex([0, by - 0.7], 'L = 32{,}4\\ \\text{m}', { color: K.muted, size: 0.8 });
    function layer(b, t, col) { return S.polygon([[xl, by + 0.15 + b * hs], [xr, by + 0.15 + b * hs], [xr, by + 0.15 + t * hs], [xl, by + 0.15 + t * hs]], { color: col, fill: col, fillOpacity: 0.35, width: 2 }); }
    var l1 = layer(0, wDC1, K.blue), l2 = layer(wDC1, wDC1 + wDC2, K.green), l3 = layer(wDC1 + wDC2, wT, K.orange);
    var t1 = S.tex([-7.6, 4.6], 'DC_1 = ' + vm(wg, 2) + ' + ' + vm(wSlab, 2) + ' + ' + vm(wDn, 2) + ' = ' + vm(wDC1, 2) + '\\ \\text{kN/m}', { color: K.blue, size: 0.8, anchor: 'left' });
    var t1b = S.tex([-7.6, 4.1], '\\text{(dầm + bản + dầm ngang, mặt cắt dầm đơn)}', { color: K.blue, size: 0.65, anchor: 'left' });
    var t2 = S.tex([-7.6, 3.65], 'DC_2 = ' + vm(wDC2, 2) + '\\ \\text{kN/m (lan can, lề)}', { color: K.green, size: 0.8, anchor: 'left' });
    var t3 = S.tex([-7.6, 3.15], 'DW = ' + vm(wDW, 2) + '\\ \\text{kN/m (lớp phủ)}', { color: K.orange, size: 0.8, anchor: 'left' });
    var tT = S.tex([3.5, 3.4], 'w = ' + vm(wT, 2) + '\\ \\text{kN/m}', { color: K.yellow, size: 1 });
    var base = -0.7, Dm = 3.1;
    var mpts = [], i; for (i = 0; i <= 40; i++) { var q = i / 40; mpts.push([xl + q * (xr - xl), base - Dm * 4 * q * (1 - q)]); }
    var mcurve = S.path(mpts, { color: K.yellow, width: 3 });
    var marea = S.polygon(mpts, { color: K.yellow, fill: K.yellow, fillOpacity: 0.15, width: 0 });
    var mf = S.tex([0, -4.3], 'M(x) = \\dfrac{w\\,x\\,(L - x)}{2}\\ \\Rightarrow\\ M_{max} = \\dfrac{wL^2}{8} = ' + vm(Ms, 0) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.yellow, size: 0.95 });
    var vb = -2.5, Dv = 1.5;
    var vpoly = S.polygon([[xl, vb], [xl, vb + Dv], [xr, vb - Dv], [xr, vb]], { color: K.teal, fill: K.teal, fillOpacity: 0.2, width: 3 });
    var vz = S.segment([xl, vb], [xr, vb], { color: K.muted, width: 1.5 });
    var vf = S.tex([0, -4.4], 'V(x) = w\\left(\\dfrac{L}{2} - x\\right)\\ \\Rightarrow\\ V_{max} = \\dfrac{wL}{2} = ' + vm(Vs, 1) + '\\ \\text{kN}', { color: K.teal, size: 0.95 });
    var dz = [dimA, dimB, dimL];
    var c1 = S.tex([0, 3.6], 'M_{DC1} = ' + vm(MDC1, 0) + ',\\ \\ M_{DC2} = ' + vm(MDC2, 0) + ',\\ \\ M_{DW} = ' + vm(MDW, 0) + '\\ \\ (\\text{kN}\\cdot\\text{m})', { size: 0.9 });
    var c2 = S.tex([0, 1.9], '\\text{Cường độ I: } 1{,}25(M_{DC1} + M_{DC2}) + 1{,}5\\,M_{DW} = ' + vm(Mu, 0) + '\\ \\text{kN}\\cdot\\text{m}', { size: 0.85, color: K.orange });
    var c3 = S.tex([0, 0.3], '\\text{Sử dụng I: } M_{DC1} + M_{DC2} + M_{DW} = ' + vm(Ms, 0) + '\\ \\text{kN}\\cdot\\text{m}', { size: 0.85, color: K.blue });
    var c4 = S.text([0, -1.4], 'Hệ số tải: DC 1,25; DW 1,5 (Cường độ I) và 1,0 (Sử dụng I)', { size: 0.9, color: K.muted });
    var c5 = S.text([0, -2.4], 'Hoạt tải sẽ cộng thêm ở Bài 6', { size: 0.9, color: K.muted });

    S.step('Dầm giữa là dầm giản đơn nhịp $L = 32{,}4$ m. Tĩnh tải luôn có mặt và là một tải phân bố đều.', [S.create(beam), S.create([supL, supR], { delay: 0.3 }), S.create(dimA, { delay: 0.6 }), S.create(dimB, { delay: 0.6 }), S.fadeIn(dimL, { delay: 0.8 })]);
    S.step('<b>DC1</b>: dầm chủ, bản mặt cầu và dầm ngang, tác dụng lên mặt cắt dầm đơn: $' + vm(wDC1, 2) + '$ kN/m.', [S.create(l1, { dur: 1.2 }), S.write(t1, { delay: 0.4 }), S.fadeIn(t1b, { delay: 1 })]);
    S.step('<b>DC2</b>: lan can và lề người đi, chia đều cho 5 dầm: $' + vm(wDC2, 2) + '$ kN/m, đặt lên mặt cắt liên hợp.', [S.create(l2, { dur: 1.2 }), S.write(t2, { delay: 0.4 })]);
    S.step('<b>DW</b>: lớp phủ mặt cầu 75 mm trên phần xe chạy 8 m, chia cho 5 dầm: $' + vm(wDW, 2) + '$ kN/m.', [S.create(l3, { dur: 1.2 }), S.write(t3, { delay: 0.4 })]);
    S.step('Cộng ba loại: dầm giữa chịu $w = ' + vm(wT, 2) + '$ kN/m, tức khoảng ba tấn trên mỗi mét dài.', [S.write(tT), S.indicate([l1, l2, l3], { color: K.yellow, delay: 0.6 })]);
    S.step('Tải đều trên dầm giản đơn cho biểu đồ mô men hình parabol, lớn nhất giữa nhịp: $M_{max} = wL^2/8 = ' + vm(Ms, 0) + '$ kN·m.', [S.fadeOut(dz), S.create(mcurve, { dur: 1.8 }), S.fadeIn(marea, { delay: 1.2 }), S.write(mf, { delay: 1 })]);
    S.step('Lực cắt là đường thẳng, lớn nhất tại gối: $V_{max} = wL/2 = ' + vm(Vs, 1) + '$ kN, bằng 0 giữa nhịp.', [S.fadeOut([mcurve, marea, mf]), S.create(vz), S.create(vpoly, { delay: 0.3, dur: 1.5 }), S.write(vf, { delay: 1 })]);
    S.step('Mô men từng loại tải tại giữa nhịp: $M_{DC1} = ' + vm(MDC1, 0) + '$, $M_{DC2} = ' + vm(MDC2, 0) + '$, $M_{DW} = ' + vm(MDW, 0) + '$ kN·m.', [S.fadeOut([beam, supL, supR, l1, l2, l3, t1, t1b, t2, t3, tT, vz, vpoly, vf]), S.write(c1, { delay: 0.8 })]);
    S.step('Tổ hợp tĩnh tải: Cường độ I (1,25 DC, 1,5 DW) cho $' + vm(Mu, 0) + '$ kN·m; Sử dụng I (hệ số 1,0) cho $' + vm(Ms, 0) + '$ kN·m.', [S.write(c2, { delay: 0.2, dur: 1.8 }), S.write(c3, { delay: 1.5, dur: 1.8 }), S.fadeIn([c4, c5], { delay: 2.5 }), S.indicate([c2, c3], { color: K.yellow, delay: 3 })]);
  }
});
