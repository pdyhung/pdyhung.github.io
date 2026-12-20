/* E phụ thuộc ứng suất: E(σ′) = Eref·((c·cosφ + σ′·sinφ)/(c·cosφ + pref·sinφ))^m; cát lớp 3 Đồ án 1 (c′ = 1, φ′ = 30°, m = 0,5; E50 = 25000 tại σ′3 = 53,5 kN/m²) */
GeoAnim.register('ch08_hs_quy_ve_pref', {
  bbox: [-1.9, 6.6, 9.4, -2.1],
  build: function (S, K) {
    var vn = function (x, d) { return x.toFixed(d).replace(".", ","); };
    var c = 1, ph = 30 * Math.PI / 180, pref = 100, sg = 53.5, E = 25000;
    var fac = function (s, m) { return Math.pow((c * Math.cos(ph) + s * Math.sin(ph)) / (c * Math.cos(ph) + pref * Math.sin(ph)), m); };
    var Eref = E / fac(sg, 0.5), Eref1 = E / fac(sg, 1), X = function (s) { return s / 50; }, Y = function (v) { return v / 10000 * 0.75; };
    var ax = S.arrow([0, 0], [8.6, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 6.0], { color: K.grey, width: 2 });
    var tx = S.text([8.4, -1.35], "$\\sigma'$ (kN/m²)", { color: K.muted, anchor: 'right' }), ty = S.text([0.3, 6.15], '$E$ (MPa)', { color: K.muted, anchor: 'left' });
    var tk = [100, 200, 300, 400].map(function (v) { return S.text([X(v), -0.5], String(v), { color: K.muted }); });
    var te = [20000, 40000, 60000].map(function (v) { return S.text([-0.3, Y(v)], String(v / 1000), { color: K.muted, anchor: 'right' }); });
    function curve(m, col, dash) { var pts = [], s; for (s = 0; s <= (m === 0.5 ? 420 : 150); s += 10) pts.push([X(s), Y((m === 0.5 ? Eref : Eref1) * fac(s, m))]); return S.polyline(pts, { color: col, width: dash ? 2.5 : 4, dash: dash }); }
    var c5 = curve(0.5, K.blue), c1 = curve(1, K.grey, 7);
    var pm = S.point([X(sg), Y(E)], { color: K.red, r: 7 }), tm = S.text([X(sg) + 0.3, Y(E) - 0.55], 'đo', { color: K.red, anchor: 'left' });
    var vl = S.segment([X(pref), 0], [X(pref), Y(Eref)], { color: K.orange, dash: 6, width: 2 }), pr = S.point([X(pref), Y(Eref)], { color: K.orange, r: 7 });
    var tr = S.text([X(pref) + 0.25, Y(Eref) - 0.75], 'tại $p^{ref}$: ' + vn(Eref, 0), { color: K.orange, anchor: 'left' });
    var tp = S.text([X(pref), -1.0], '$p^{ref} = 100$', { color: K.orange });
    var fm = S.tex([5.9, 0.95], "E = E^{ref}\\left(\\dfrac{c'\\cos\\varphi' + \\sigma'\\sin\\varphi'}{c'\\cos\\varphi' + p^{ref}\\sin\\varphi'}\\right)^{m}", { color: K.yellow, size: 0.85 });
    var tm1 = S.text([X(150) + 0.25, Y(Eref1 * fac(150, 1))], 'm = 1: $E^{ref}$ = ' + vn(Eref1, 0), { color: K.muted, anchor: 'left' });
    var fin = S.text([-1.7, -1.75], 'Nhập $E^{ref}$, không nhập giá trị đo.', { color: K.green, anchor: 'left' });
    S.step('Trong Hardening Soil độ cứng không phải hằng số: đất chịu ứng suất lớn thì cứng hơn. Đường cong là $E$ theo $\\sigma\'$ của cát lớp 3.', [S.create([ax, ay]), S.write([tx, ty], { delay: 0.5 }), S.fadeIn(tk.concat(te), { delay: 0.5 }), S.create(c5, { delay: 0.8, dur: 1.5 })]);
    S.step('Thí nghiệm cho một mô đun tại một ứng suất: $E_{50} = 25\\,000$ kN/m² đo ở $\\sigma\'_3 = 53{,}5$ kN/m² (chấm đỏ).', [S.create(pm), S.write(tm, { delay: 0.4 })]);
    S.step('PLAXIS không muốn nhận giá trị đó. Nó cần mô đun tại áp lực chuẩn $p^{ref} = 100$ kN/m², rồi tự đổi theo ứng suất từng điểm.', [S.create(vl), S.write(tp, { delay: 0.3 })]);
    S.step('Công thức đổi dùng $c\'$, $\\varphi\'$ và số mũ $m$: cát $m \\approx 0{,}5$, sét mềm $m$ gần 1.', [S.write(fm)]);
    S.step('Đi ngược theo đường cong từ chấm đỏ tới $p^{ref}$ ta được $E_{50}^{ref} = ' + S.fmt(Eref, 0) + '$ kN/m² (chấm cam).', [S.create(pr), S.write(tr, { delay: 0.4 }), S.indicate(pr, { delay: 0.8 })]);
    S.step('Số mũ $m$ ảnh hưởng nhiều: nếu nhầm dùng $m = 1$ cho cùng số liệu đo thì $E^{ref}$ thành ' + S.fmt(Eref1, 0) + ', lệch ' + S.fmt((Eref1 / Eref - 1) * 100, 0) + ' %.', [S.create(c1, { dur: 1.2 }), S.fadeIn(tm1, { delay: 1 })]);
    S.step('Hãy ghi lại: đo ở ứng suất nào, quy về $p^{ref}$ với $m$ nào. $E_{ur}^{ref}$ lấy khoảng 3–5 lần $E_{50}^{ref}$.', [S.fadeIn(fin), S.indicate(pr, { delay: 0.6 })], { wait: 1.2 });
  }
});
