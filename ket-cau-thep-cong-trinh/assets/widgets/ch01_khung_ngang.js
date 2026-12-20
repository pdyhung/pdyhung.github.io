(function () {
  'use strict';
  /* Kích thước khung ngang nhà công nghiệp một tầng: từ cao trình đỉnh ray H1 và cầu trục (bảng minh họa) suy ra H2, H, Ht, Hd, Lk, khe hở đầu cầu trục.
     cfg: {"L":24,"Q":20,"H1":9,"hdct":0.6,"f":0.3,"lam":0.75,"a":0.25,"ht":0.5,"H3":0.8,"mod":true} */
  GeoWidget.register('ch01_khung_ngang', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { L: cfg.L || 24, Q: String(cfg.Q || 20), H1: cfg.H1 || 9, hdct: cfg.hdct || 0.6, f: cfg.f || 0.3, lam: String(cfg.lam || 0.75), a: String(cfg.a != null ? cfg.a : 0.25), ht: cfg.ht || 0.5, H3: cfg.H3 || 0.8, mod: cfg.mod !== false };
    var st = JSON.parse(JSON.stringify(D0)), sl = {}, se = {};
    var L1 = GeoWidget.ch01;
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    function Sel(k, label, opts) { se[k] = ui.select({ label: label, value: st[k], options: opts, onChange: function (v) { st[k] = v; redraw(); } }); }
    S('L', 'Nhịp nhà L', 18, 36, 6, 'm');
    Sel('Q', 'Sức trục Q', L1.CRANES.map(function (c) { return [String(c.Q), c.Q + ' t (H_c = ' + GeoWidget.fmt(c.Hc, 2) + ' m, B₁ = ' + GeoWidget.fmt(c.B1, 2) + ' m)']; }));
    S('H1', 'Cao trình đỉnh ray H₁', 5, 16, 0.1, 'm', 1);
    S('hdct', 'Chiều cao dầm cầu trục', 0.4, 1.4, 0.05, 'm', 2);
    S('f', 'Khe hở kể độ võng dàn f', 0.2, 0.4, 0.05, 'm', 2);
    Sel('lam', 'λ: trục ray – trục định vị', [['0.75', '750 mm'], ['1', '1000 mm']]);
    Sel('a', 'a: mép ngoài cột – trục định vị', [['0', '0'], ['0.25', '250 mm'], ['0.5', '500 mm']]);
    S('ht', 'Chiều cao tiết diện cột trên h_t', 0.4, 1, 0.05, 'm', 2);
    S('H3', 'Phần cột dưới cốt ±0,00', 0.4, 1.2, 0.1, 'm', 1);
    ui.checkbox('Làm tròn H lên bội số 0,6 m', st.mod, function (v) { st.mod = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); Object.keys(se).forEach(function (k) { st[k] = D0[k]; se[k].value = D0[k]; }); redraw(); }, 'btn secondary');
    var out = ui.readout([['H2', 'H₂ = H_c + 0,1 + f (sau làm tròn)'], ['H', 'H: nền → cánh dưới dàn'], ['Ht', 'Cột trên H_t = H₂ + h_dct + h_r'], ['Hd', 'Cột dưới H_d = H − H_t + H₃'], ['Lk', 'Nhịp cầu trục L_k = L − 2λ'], ['D', 'Khe hở đầu cầu trục λ − B₁ − (h_t − a)'], ['hd', 'Chiều cao cột dưới h_d = a + λ']]);
    var r, hr = 0.15;
    function compute() { r = L1.dims({ L: st.L, H1: st.H1, Q: +st.Q, hdct: st.hdct, hr: hr, f: st.f, H3: st.H3, lam: +st.lam, a: +st.a, ht: st.ht, mod: st.mod ? 0.6 : 0 }); r.gap = +st.lam - r.c.B1 - (st.ht - +st.a); }
    function bbox() { return GeoWidget.ch01.fit(ui, [-7.4, r.H + 4.0, st.L + 6.4, -st.H3 - 2.4], 0.62, 520); }
    var B = GeoWidget.board2d(ui, { bbox: [-5, 16, 28, -3], axis: false, grid: false, ratio: 0.62, maxH: 520, keepAspect: true,
      hint: 'Mặt cắt ngang khung (m) · Vàng: đường bao gabarit cầu trục · Khe hở đầu cầu trục: xanh nếu ≥ 75 mm', aria: 'Mặt cắt ngang khung nhà công nghiệp với các kích thước chính' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), a = +st.a, lam = +st.lam, L = st.L, H = r.H, ys = H - r.Ht, hd = r.hd, ht = st.ht, c = r.c;
      function rect(x0, y0, x1, y1, o) { o = o || {}; return M.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { fill: o.fill || C.fillBlue, color: o.color || C.text, width: o.width || 1.5 }); }
      function vdim(x, y0, y1, lab, side, col) {
        col = col || C.muted;
        board.create('arrow', [[x, y0], [x, y1]], { fixed: true, highlight: false, strokeColor: col, strokeWidth: 1.2, firstArrow: { type: 2, size: 4 }, lastArrow: { type: 2, size: 4 } });
        M.line([x - 0.2, y0], [x + 0.2, y0], { color: col, width: 1 }); M.line([x - 0.2, y1], [x + 0.2, y1], { color: col, width: 1 });
        M.text([x + side * 0.25, (y0 + y1) / 2], lab, { color: col, size: 12, ax: side < 0 ? 'right' : 'left' });
      }
      function hdim(y, x0, x1, lab, col, ty) {
        col = col || C.muted;
        board.create('arrow', [[x0, y], [x1, y]], { fixed: true, highlight: false, strokeColor: col, strokeWidth: 1.2, firstArrow: { type: 2, size: 4 }, lastArrow: { type: 2, size: 4 } });
        M.text([(x0 + x1) / 2, y + (ty || 0.45)], lab, { color: col, size: 12 });
      }
      var F = function (x) { return GeoWidget.fmt(x, 2); };
      // nền, móng
      M.line([-4, 0], [L + 4, 0], { color: C.muted, width: 1.5 });
      M.text([L + 3.9, 0.35], '±0,00', { color: C.muted, size: 11, ax: 'right' });
      [[-a, -a + hd], [L + a - hd, L + a]].forEach(function (s) { rect(s[0] - 0.4, -st.H3 - 0.6, s[1] + 0.4, -st.H3, { fill: C.bg, color: C.muted }); });
      // cột
      rect(-a, -st.H3, -a + hd, ys); rect(-a, ys, -a + ht, H);
      rect(L + a - hd, -st.H3, L + a, ys); rect(L + a - ht, ys, L + a, H);
      // trục định vị
      [0, L].forEach(function (x) { M.line([x, -st.H3 - 1.0], [x, H + 3.4], { color: C.purple, width: 1, dash: 3 }); });
      // dàn mái
      var h0 = 2.2, top = function (x) { return H + h0 + Math.min(x, L - x) / 10; };
      M.line([0, H], [L, H], { width: 2.5 });
      board.create('curve', [[0, 0, L / 2, L, L], [H, top(0), top(L / 2), top(L), H]], { strokeColor: C.text, strokeWidth: 2.5, fixed: true, highlight: false });
      var np = Math.round(L / 3);
      for (var i = 0; i < np; i++) { var x0 = 3 * i, x1 = x0 + 3; M.line(i % 2 ? [x0, top(x0)] : [x0, H], i % 2 ? [x1, H] : [x1, top(x1)], { width: 1 }); }
      // dầm cầu trục, ray
      [lam, L - lam].forEach(function (x) { rect(x - 0.18, ys, x + 0.18, ys + st.hdct, { fill: C.fillOrange, color: C.orange }); rect(x - 0.06, ys + st.hdct, x + 0.06, st.H1, { fill: C.orange, color: C.orange, width: 1 }); });
      // cầu trục (đường bao gabarit)
      board.create('polygon', [[lam - c.B1, st.H1], [L - lam + c.B1, st.H1], [L - lam + c.B1, st.H1 + c.Hc], [lam - c.B1, st.H1 + c.Hc]], { fixed: true, highlight: false, fillColor: 'rgba(191,135,0,0.12)', fillOpacity: 1,
        borders: { strokeColor: C.yellow, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false }, vertices: { visible: false } });
      M.text([L / 2, st.H1 + c.Hc / 2], 'cầu trục ' + c.Q + ' t · L_k = ' + F(r.Lk) + ' m', { color: C.yellow, size: 12 });
      [lam, L - lam].forEach(function (x) { board.create('circle', [[x, st.H1 + 0.18], 0.18], { fixed: true, highlight: false, strokeColor: C.yellow, fillColor: C.bg, strokeWidth: 1.5 }); });
      // khe hở đầu cầu trục
      var ok = r.gap >= 0.075 - 1e-9, gc = ok ? C.green : C.red, yg = st.H1 + c.Hc * 0.78;
      M.line([-a + ht, yg], [lam - c.B1, yg], { color: gc, width: 3 });
      M.text([lam - c.B1 + 0.3, yg], 'khe hở ' + Math.round(r.gap * 1000) + ' mm', { color: gc, size: 12, ax: 'left' });
      // kích thước
      vdim(-a - 1.0, 0, st.H1, 'H₁ = ' + F(st.H1), -1);
      vdim(-a - 1.0, st.H1, H, 'H₂ = ' + F(r.H2), -1, C.yellow);
      vdim(-a - 3.4, 0, H, 'H = ' + F(H), 1);
      vdim(L + a + 0.9, ys, H, 'H_t = ' + F(r.Ht), 1, C.blue);
      vdim(L + a + 0.9, -st.H3, ys, 'H_d = ' + F(r.Hd), 1, C.blue);
      hdim(-st.H3 - 1.6, 0, L, 'L = ' + F(L));
      hdim(ys - 0.9, 0, lam, 'λ', C.purple, -0.5);
    }
    function redraw() {
      compute();
      var F = function (x) { return GeoWidget.fmt(x, 2) + ' m'; };
      out('H2', F(r.H2) + (st.mod && Math.abs(r.H - r.Hraw) > 1e-9 ? ' (chưa tròn ' + GeoWidget.fmt(r.c.Hc + 0.1 + st.f, 2) + ')' : ''));
      out('H', F(r.H) + (st.mod ? ' (tính được ' + GeoWidget.fmt(r.Hraw, 2) + ')' : ''));
      out('Ht', F(r.Ht)); out('Hd', F(r.Hd) + ' · cả cột ' + F(r.Hcot)); out('Lk', F(r.Lk));
      out('D', Math.round(r.gap * 1000) + ' mm ' + (r.gap >= 0.075 - 1e-9 ? '≥ 75 mm ✓' : '< 75 mm: tăng λ hoặc giảm h_t'));
      out('hd', F(r.hd));
      if (B) { if (!B.board) B.bbox = bbox(); B.build(draw); B.board.setBoundingBox(bbox(), true); }
    }
    redraw();
    el.__debug = function () { return { st: st, r: r }; };
  });
})();
