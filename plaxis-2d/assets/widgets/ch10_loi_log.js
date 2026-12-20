/* ch10_loi_log.js — Đọc kết quả tính từng giai đoạn: ✓ / ⚠ / ✗ và ΣMstage khi không hội tụ (PK.wall, đồ án 1; thiếu chống hoặc nhập c, φ quá thấp) */
(function () {
  'use strict';
  GeoWidget.register('ch10_loi_log', function (ui, el) {
    var Es = 2.1e8, Ec = 3.25e7, B = 32, Ls = 5, L = 30, D = Math.PI / 180;
    var LY = [{ h: 1.5, gu: 17, gs: 19, c: 1, phi: 24, kh: 5000 }, { h: 4.5, gu: 16, gs: 16.5, c: 8, phi: 20, kh: 5000 }, { h: 8, gu: 18.5, gs: 19.5, c: 1, phi: 30, kh: 20000 }, { h: 18, gu: 19, gs: 20, c: 3, phi: 31, kh: 30000 }, { h: 18, gu: 20, gs: 20.5, c: 30, phi: 24, kh: 40000 }];
    var A35 = 171.9e-4, A40 = 218.7e-4;
    var SR = [{ z: 1, A: A35 }, { z: 4.5, A: A40 }, { z: 7.5, A: A40 }, { z: 10.5, A: A40 }].map(function (s) { return { z: s.z, k: PK.strutK(Es, s.A, Ls, B / 2) }; });
    var STG = [{ nm: 'Tường, tải', exc: 0, ns: 0 }];
    [[1.5, 0], [5, 1], [8, 2], [11, 3], [13, 4]].forEach(function (p, i) {
      if (i) STG.push({ nm: 'Lắp chống ' + p[1], exc: STG[STG.length - 1].exc, ns: p[1] });
      STG.push({ nm: 'Đào −' + String(p[0]).replace('.', ',') + ' m', exc: p[0], ns: p[1] });
    });
    var st = { n: 0, k: 1 }, g = ui.group('Mô hình (đồ án 1)');
    [['n', 'Số tầng chống đã khai báo (0–4)', 0, 4, 1], ['k', 'Hệ số nhân c′ và tanφ′ (1 = đúng số liệu)', 0.3, 1, 0.05]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['dung', 'Đang tính với'], ['f', 'Giai đoạn dừng'], ['sm', 'ΣMstage khi dừng'], ['it', 'Số vòng lặp lúc dừng'], ['w', 'Chuyển vị tường lớn nhất đã tính'], ['cd', 'Chẩn đoán']]);
    function lay(k) { return LY.map(function (l) { return { h: l.h, gu: l.gu, gs: l.gs, c: l.c * k, phi: Math.atan(Math.tan(l.phi * D) * k) / D, kh: l.kh }; }); }
    function stages(n, upto) { return STG.slice(0, upto === undefined ? STG.length : upto).map(function (s) { return { name: s.nm, exc: s.exc, struts: SR.slice(0, Math.min(s.ns, n)) }; }); }
    function run(S, k) { return PK.wall({ L: L, EI: PK.sec.wall(0.8, Ec).EI, layers: lay(k), q: 20, gwl: 3, seep: true, dz: 0.5, stages: S }); }
    var cache = {};
    function calc() {
      var n = Math.round(st.n), k = st.k, key = n + '|' + k; if (cache[key]) return cache[key];
      var S = stages(n), res = run(S, k), f = -1, i, sm = 1;
      for (i = 0; i < res.length; i++) if (!res[i].ok) { f = i; break; }
      if (f >= 0) {
        var lo = 0, hi = 1, pe = f ? S[f - 1].exc : 0;
        for (i = 0; i < 14; i++) { var a = (lo + hi) / 2, T = S.slice(0, f).concat([{ name: S[f].name, exc: pe + a * (S[f].exc - pe), struts: S[f].struts }]); if (run(T, k)[f].ok) lo = a; else hi = a; }
        sm = lo;
      }
      return (cache[key] = { n: n, k: k, res: res, f: f, sm: sm });
    }
    var K = MK.svg(ui, 600, 440, draw);
    function draw() {
      var C = K.C(); K.clear(); var D0 = calc(), res = D0.res, i, y0 = 50, rh = 35, bx = 200, bw = 190, wbad = 0.3, lastw = 0, warn = -1;
      K.text(20, 28, 'Danh sách giai đoạn (như cửa sổ Calculations)', { 'font-size': 18, fill: C.muted });
      for (i = 0; i < STG.length; i++) {
        var y = y0 + i * rh, r = res[i], done = D0.f < 0 || i <= D0.f, ok = done && r.ok, bad = done && ok && r.wmax > wbad, cl = !done ? C.muted : (!ok ? C.red : (bad ? C.orange : C.green));
        K.text(20, y + 24, (i + 1) + '. ' + STG[i].nm, { 'font-size': 18 });
        K.el('rect', { x: bx, y: y + 6, width: bw, height: 22, fill: 'none', stroke: C.border });
        var fr = !done ? 0 : (ok ? 1 : D0.sm); if (fr > 0) K.el('rect', { x: bx, y: y + 6, width: bw * fr, height: 22, fill: cl, opacity: 0.55 });
        K.text(bx + bw + 14, y + 25, !done ? '○ chưa tính' : (!ok ? '✗ ΣM = ' + MK.f(D0.sm, 3) : (bad ? '⚠ w = ' + MK.f(1000 * r.wmax, 0) + ' mm' : '✓ w = ' + MK.f(1000 * r.wmax, 1) + ' mm')), { 'font-size': 18, fill: cl });
        if (ok) lastw = r.wmax; if (bad && warn < 0) warn = i;
      }
      K.text(20, y0 + STG.length * rh + 20, 'Thanh đầy = ΣMstage đạt được. ⚠: hội tụ nhưng w > 300 mm, vô lý.', { 'font-size': 16, fill: C.muted });
      var f = D0.f;
      out('dung', D0.n + ' chống, hệ số ' + MK.f(D0.k, 2)); out('f', f < 0 ? 'Không có, tất cả đều ✓' : (f + 1) + ': ' + STG[f].nm); out('sm', f < 0 ? '1,000' : MK.f(D0.sm, 3)); out('it', f < 0 ? '—' : String(res[f].it));
      out('w', MK.f(1000 * lastw, 1) + ' mm'); out('cd', f >= 0 ? 'Phá hoại: thêm chống' : (warn >= 0 ? 'Vô lý: xem thông số' : 'Hợp lý'));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
