/* ch01 bài 1: so sánh dầm thép hình, dầm bê tông cốt thép và dầm gỗ cùng nhịp, cùng tải — chỉ xét điều kiện bền uốn.
   Thép: chọn I cán nóng GOST 8239-89 nhỏ nhất thỏa M/Wx ≤ f (CCT38, f = 230 MPa).
   Bê tông cốt thép và gỗ: tiết diện chữ nhật, các thông số là GIÁ TRỊ MINH HỌA để so sánh độ lớn:
     BTCT: b = 0,4h, h0 = 0,9h, Mu = αm·Rb·b·h0² với αm = 0,30, Rb = 11,5 MPa, trọng lượng riêng 25 kN/m³;
     gỗ:   b = h/3, Mu = fm·b·h²/6 với fm = 13 MPa, trọng lượng riêng 6 kN/m³.
   Trọng lượng bản thân nhân hệ số 1,05 (thép) và 1,1 (BTCT, gỗ), cộng vào tải tính toán q. */
(function () {
  'use strict';
  GeoWidget.register('ch01_so_sanh', function (ui, el) {
    var S = GeoWidget.Steel, L1 = GeoWidget.ch01k, fmt = GeoWidget.fmt;
    var D = { L: 8, q: 20 };
    var st = Object.assign({}, D), ctl = {};
    ctl.L = ui.slider({ label: 'Nhịp dầm L', min: 3, max: 12, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    ctl.q = ui.slider({ label: 'Tải tính toán q (chưa kể bản thân)', min: 5, max: 40, step: 1, value: st.q, unit: 'kN/m', onInput: function (v) { st.q = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ctl.L.set(st.L); ctl.q.set(st.q); redraw(); }, 'btn secondary');
    var out = ui.readout([['M', 'Mômen do tải q: qL²/8'], ['st', 'Thép CCT38 (I cán nóng)'], ['bt', 'Bê tông cốt thép B20 (minh họa)'], ['go', 'Gỗ (minh họa)'], ['k', 'Trọng lượng bản thân so với dầm thép']]);
    var B = GeoWidget.board2d(ui, { bbox: [-100, 1000, 1500, -300], axis: false, grid: false, ratio: 0.6, maxH: 420,
      hint: 'Ba tiết diện vẽ cùng tỉ lệ · Số dưới hình: trọng lượng bản thân (kN/m)', aria: 'So sánh tiết diện dầm thép, bê tông cốt thép và gỗ' });
    function steel() {
      for (var i = 0; i < S.IBEAMS.length; i++) {
        var I = S.I(S.IBEAMS[i]), g = I.m * 9.81e-3, M = (st.q + 1.05 * g) * st.L * st.L / 8, s = M * 1e6 / (I.Wx * 1e3);
        if (s <= 230) return { I: I, g: g, M: M, s: s, r: s / 230 };
      }
      return null;
    }
    function rect(k, rho, bh, step) {     // k: Mu = k·h³ (N·mm, h mm); rho: kN/m³; bh: b/h; step: làm tròn (mm)
      var h = 200;
      for (var it = 0; it < 60; it++) {
        var g = rho * bh * Math.pow(h / 1000, 2), M = (st.q + 1.1 * g) * st.L * st.L / 8;
        var hn = Math.ceil(Math.cbrt(M * 1e6 / k) / step) * step;
        if (hn === h) break; h = hn;
      }
      g = rho * bh * Math.pow(h / 1000, 2);
      return { h: h, b: Math.round(bh * h), g: g, M: (st.q + 1.1 * g) * st.L * st.L / 8 };
    }
    var cur = null;
    function calc() {
      return { M0: st.q * st.L * st.L / 8, s: steel(), c: rect(0.30 * 11.5 * 0.4 * 0.81, 25, 0.4, 50), w: rect(13 / 18, 6, 1 / 3, 10) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), s = cur.s, c = cur.c, w = cur.w, H = Math.max(c.h, w.h, s ? s.I.h : 0);
      var x0 = 0, gap = 0.18 * H;
      if (s) {
        var I = s.I, b = I.b, h = I.h, tw = I.tw, tf = I.tf, cx = x0 + Math.max(b, 120) / 2;
        M.poly([[cx - b / 2, 0], [cx + b / 2, 0], [cx + b / 2, tf], [cx + tw / 2, tf], [cx + tw / 2, h - tf], [cx + b / 2, h - tf], [cx + b / 2, h], [cx - b / 2, h], [cx - b / 2, h - tf], [cx - tw / 2, h - tf], [cx - tw / 2, tf], [cx - b / 2, tf]],
          { fill: C.fillBlue, color: C.blue, width: 1.5 });
        M.text([cx, -0.07 * H], 'Thép ' + I.name, { color: C.blue, size: 13 });
        M.text([cx, -0.16 * H], 'g = ' + fmt(s.g, 2) + ' kN/m', { color: C.blue, size: 12 });
        x0 = cx + Math.max(b, 120) / 2 + gap;
      } else { M.text([x0 + 60, H / 2], 'vượt I50', { color: C.red, size: 13 }); x0 += 120 + gap; }
      M.poly([[x0, 0], [x0 + c.b, 0], [x0 + c.b, c.h], [x0, c.h]], { fill: C.bg, color: C.text, width: 1.5 });
      var nb = Math.max(2, Math.round(c.b / 80));
      for (var i = 0; i < nb; i++) M.dot([x0 + 40 + i * (c.b - 80) / (nb - 1), 40], { size: 3, color: C.red });
      M.text([x0 + c.b / 2, -0.07 * H], 'BTCT ' + c.b + '×' + c.h, { size: 13 });
      M.text([x0 + c.b / 2, -0.16 * H], 'g = ' + fmt(c.g, 2) + ' kN/m', { size: 12 });
      x0 += c.b + gap;
      M.poly([[x0, 0], [x0 + w.b, 0], [x0 + w.b, w.h], [x0, w.h]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
      M.text([x0 + w.b / 2, -0.07 * H], 'Gỗ ' + w.b + '×' + w.h, { color: C.orange, size: 13 });
      M.text([x0 + w.b / 2, -0.16 * H], 'g = ' + fmt(w.g, 2) + ' kN/m', { color: C.orange, size: 12 });
      M.line([-0.05 * H, 0], [x0 + w.b + 0.05 * H, 0], { color: C.border, width: 1, dash: 2 });
      cur.W = x0 + w.b;
    }
    function redraw() {
      cur = calc();
      var s = cur.s, c = cur.c, w = cur.w;
      out('M', fmt(cur.M0, 1) + ' kN·m');
      out('st', s ? s.I.name + ': g = ' + fmt(s.g, 3) + ' kN/m · σ = ' + fmt(s.s, 1) + ' MPa · σ/f = ' + fmt(s.r, 2) : 'cần dầm tổ hợp (I50 không đủ)');
      out('bt', c.b + '×' + c.h + ' mm: g = ' + fmt(c.g, 2) + ' kN/m');
      out('go', w.b + '×' + w.h + ' mm: g = ' + fmt(w.g, 2) + ' kN/m');
      out('k', s ? 'BTCT gấp ' + fmt(c.g / s.g, 2) + ' lần · gỗ gấp ' + fmt(w.g / s.g, 2) + ' lần' : '—');
      var H = Math.max(c.h, w.h, s ? s.I.h : 0), Wd = (s ? Math.max(s.I.b, 120) : 120) + c.b + w.b + 0.36 * H;
      L1.view(ui, B, [-0.1 * H, 1.12 * H, Wd + 0.1 * H, -0.25 * H], 0.6, 420, draw);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
