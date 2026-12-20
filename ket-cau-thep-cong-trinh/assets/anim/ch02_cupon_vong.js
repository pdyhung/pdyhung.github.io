/* Hoạt hình ch02 bài 3: cupôn sườn – vòng. Sườn chịu tải như nửa vòm ba khớp; lực xô H đẩy vòng đỉnh vào trong (nén)
   và đẩy vòng chân ra ngoài (kéo); cân bằng nửa vòng cho N = H / (2 sin(π/n)). */
GeoAnim.register('ch02_cupon_vong', {
  bbox: [-8.6, 5, 8.6, -4.8],
  build: function (S, K) {
    var i, ex = -4.4, yb = -2.4, Re = 3.5, r0e = 0.55, fe = 2.6;
    function ribY(r) { var t = (r - r0e) / (Re - r0e); return yb + fe * (1 - t * t); }
    function ribPts(s) { var p = []; for (var k = 0; k <= 30; k++) { var r = r0e + (Re - r0e) * k / 30; p.push([ex + s * r, ribY(r)]); } return p; }
    var ribL = S.polyline(ribPts(-1), { color: K.white, width: 4 }), ribR = S.polyline(ribPts(1), { color: K.white, width: 4 });
    var crownE = S.polygon([[ex - r0e, yb + fe - 0.12], [ex + r0e, yb + fe - 0.12], [ex + r0e, yb + fe + 0.12], [ex - r0e, yb + fe + 0.12]], { color: K.white, width: 2 });
    var baseE = S.segment([ex - Re, yb], [ex + Re, yb], { color: K.grey, width: 2, dash: 5 });
    var t1 = S.text([ex, 4.4], 'Mặt cắt đứng', { color: K.muted, size: 0.75 });
    var loads = [];
    for (i = 0; i <= 6; i++) { var rr = r0e + (Re - r0e) * i / 6; [-1, 1].forEach(function (s) { var x = ex + s * rr, y = ribY(rr); loads.push(S.arrow([x, y + 0.95], [x, y + 0.12], { color: K.red, width: 2 })); }); }
    var Hc = S.arrow([ex + r0e + 1.3, yb + fe], [ex + r0e + 0.1, yb + fe], { color: K.blue, width: 3 });
    var Hb = S.arrow([ex + Re - 0.1, yb + 0.25], [ex + Re + 1.2, yb + 0.25], { color: K.green, width: 3 });
    var lHc = S.tex([ex + r0e + 0.75, yb + fe + 0.45], 'H', { color: K.blue, size: 0.85 });
    var lHb = S.tex([ex + Re + 0.65, yb + 0.7], 'H', { color: K.green, size: 0.85 });
    var fH = S.tex([ex, -3.6], 'H = \\dfrac{M_{\\text{chân}}}{f}', { color: K.yellow, size: 0.85 });
    // mặt bằng
    var cx = 4.5, cy = -0.1, R = 3.3, r0 = 0.85, n = 12, rib = [], inw = [], outw = [];
    var t2 = S.text([cx, 4.4], 'Mặt bằng: n = 12 sườn', { color: K.muted, size: 0.75 });
    var ringB = S.circle([cx, cy], R, { color: K.white, width: 2.5 });
    var ringC = S.circle([cx, cy], r0, { color: K.white, width: 2.5 });
    for (i = 0; i < n; i++) {
      var a = 2 * Math.PI * i / n, c = Math.cos(a), s = Math.sin(a);
      rib.push(S.segment([cx + r0 * c, cy + r0 * s], [cx + R * c, cy + R * s], { color: K.grey, width: 2 }));
      inw.push(S.arrow([cx + (r0 + 0.75) * c, cy + (r0 + 0.75) * s], [cx + (r0 + 0.05) * c, cy + (r0 + 0.05) * s], { color: K.blue, width: 2.2 }));
      outw.push(S.arrow([cx + (R - 0.05) * c, cy + (R - 0.05) * s], [cx + (R + 0.7) * c, cy + (R + 0.7) * s], { color: K.green, width: 2.2 }));
    }
    var lC = S.text([cx, cy - r0 - 0.45], 'nén', { color: K.blue, size: 0.7 });
    var lB = S.text([cx + R + 0.55, cy - R - 0.2], 'kéo', { color: K.green, size: 0.75 });
    var fN = S.tex([0, 4.3], 'N_{\\text{vòng}} = \\dfrac{H}{2\\sin(\\pi/n)} \\approx \\dfrac{nH}{2\\pi}', { color: K.yellow, size: 0.85 });
    var cut = S.segment([cx - R - 0.9, cy], [cx + R + 0.9, cy], { color: K.yellow, width: 1.5, dash: 6 });
    var NL = S.arrow([cx - R - 0.2, cy - 0.05], [cx - R - 0.2, cy - 1.1], { color: K.yellow, width: 3 });
    var NR = S.arrow([cx + R + 0.2, cy - 0.05], [cx + R + 0.2, cy - 1.1], { color: K.yellow, width: 3 });
    var lN = S.tex([cx + R + 0.75, cy - 0.8], 'N', { color: K.yellow, size: 0.8 });

    S.step('Cupôn sườn và vòng gồm nhiều sườn cong xếp theo hướng tâm. Đầu trên các sườn tì vào một <b>vòng đỉnh</b>, chân sườn tựa lên <b>vòng chân</b>.',
      [S.create([ribL, ribR], { dur: 1.4 }), S.create(crownE, { delay: 1 }), S.create(baseE, { delay: 1.2 }), S.write(t1, { delay: 0.3 })]);
    S.step('Dưới tải đứng, mỗi sườn làm việc như nửa vòm ba khớp. Sườn muốn duỗi ra: đầu trên đẩy vòng đỉnh vào trong, chân sườn đẩy vòng chân ra ngoài với cùng lực xô $H$.',
      [S.lag(loads.map(function (l) { return S.create(l, { dur: 0.35 }); }), 0.05), S.create([Hc, Hb], { delay: 1 }), S.write([lHc, lHb], { delay: 1.3 }), S.write(fH, { delay: 1.8 })], { wait: 0.5 });
    S.step('Nhìn trên mặt bằng: mười hai sườn nối vòng đỉnh với vòng chân.',
      [S.write(t2), S.create([ringB, ringC], { dur: 1.2 }), S.lag(rib.map(function (r) { return S.create(r, { dur: 0.4 }); }), 0.06, 0.6)]);
    S.step('Mọi sườn cùng đẩy vào vòng đỉnh những lực hướng tâm $H$. Vòng đỉnh bị ép từ mọi phía nên chịu <b>nén</b>.',
      [S.lag(inw.map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.05), S.set(ringC, { color: K.blue, width: 4 }, { delay: 0.8 }), S.write(lC, { delay: 1 })], { wait: 0.4 });
    S.step('Ở chân, sườn đẩy vòng chân ra ngoài. Vòng chân bị căng như đai thùng gỗ nên chịu <b>kéo</b>. Nhờ hai vòng tự cân bằng lực xô, gối đỡ chỉ còn nhận phản lực đứng.',
      [S.lag(outw.map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.05), S.set(ringB, { color: K.green, width: 4 }, { delay: 0.8 }), S.write(lB, { delay: 1 })], { wait: 0.4 });
    S.step('Cắt vòng chân theo một đường kính và xét nửa trên. Hợp lực các lực hướng tâm trên nửa vòng do hai lực kéo $N$ cân bằng, cho $N = H/(2\\sin(\\pi/n))$, gần bằng $nH/(2\\pi)$ khi số sườn lớn.',
      [S.create(cut), S.create([NL, NR], { delay: 0.6 }), S.write(lN, { delay: 0.9 }), S.write(fN, { delay: 1.2 }), S.fadeOut(outw.slice(7, 12), { delay: 0.3 })], { wait: 1 });
  }
});
