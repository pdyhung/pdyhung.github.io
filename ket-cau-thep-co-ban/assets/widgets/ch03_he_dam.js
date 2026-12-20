/* ch03 bài 1: hệ dầm đơn giản / phổ thông / phức tạp — mặt bằng, đường truyền tải và lượng thép trên 1 m² sàn.
   Bản sàn thép chọn chiều dày theo công thức l/t (bài 2); dầm chọn thép I cán nhẹ nhất đạt cường độ và độ võng,
   không có I cán nào đạt thì ước tính dầm tổ hợp theo chiều cao kinh tế (bài 3). Thép CCT38, f = 230 MPa. */
(function () {
  'use strict';
  GeoWidget.register('ch03_he_dam', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var f = 230, E = S.E, E1 = E / 0.91, gp = 1.2, gg = 1.05;
    var D = { sys: 2, L: 12, B: 6, a: 1.0, b2: 3, p: 15 };
    var st = Object.assign({}, D), ctl = {};
    var sSys = ui.select({ label: 'Loại hệ dầm', value: String(st.sys), options: [['1', 'Đơn giản: dầm sàn tựa lên tường'], ['2', 'Phổ thông: dầm phụ → dầm chính'], ['3', 'Phức tạp: dầm sàn → dầm phụ → dầm chính']], onChange: function (v) { st.sys = +v; redraw(); } });
    ctl.L = ui.slider({ label: 'Nhịp dầm chính L', min: 6, max: 18, step: 1, value: st.L, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    ctl.B = ui.slider({ label: 'Bước dầm chính B (= nhịp dầm phụ)', min: 3, max: 9, step: 0.5, value: st.B, decimals: 1, unit: 'm', onInput: function (v) { st.B = v; redraw(); } });
    ctl.a = ui.slider({ label: 'Khoảng cách dầm đỡ sàn a', min: 0.6, max: 2, step: 0.1, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    ctl.b2 = ui.slider({ label: 'Bước dầm phụ (hệ phức tạp)', min: 2, max: 4, step: 0.5, value: st.b2, decimals: 1, unit: 'm', onInput: function (v) { st.b2 = v; redraw(); } });
    ctl.p = ui.slider({ label: 'Hoạt tải tiêu chuẩn p_c', min: 5, max: 30, step: 1, value: st.p, unit: 'kN/m²', onInput: function (v) { st.p = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sSys.value = String(st.sys); redraw(); }, 'btn secondary');
    var tbl = document.createElement('div'); tbl.className = 'ctl'; tbl.style.overflowX = 'auto'; ui.side.appendChild(tbl);
    var out = ui.readout([['slab', 'Bản sàn (l/t theo độ võng 1/150)'], ['kg', 'Thép trên 1 m² sàn'], ['col', 'Lực truyền xuống cột / tường']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 13, 19, -1], axis: false, grid: false, ratio: 0.62, maxH: 440,
      hint: 'Mặt bằng: xanh đậm là dầm chính, cam là dầm phụ, xanh lá là dầm sàn · vùng tô là diện tích truyền tải về dầm được chọn', aria: 'Mặt bằng hệ dầm sàn thép' });
    var res = null;

    /* thiết kế một dầm đơn giản nhịp Lm (m), tải đều qc0, q0 (kN/m, chưa có trọng lượng bản thân), giới hạn võng 1/n0 */
    function beam(Lm, qc0, q0, n0) {
      var g = 0, s = null, it, q, qc, M;
      for (it = 0; it < 4; it++) {
        q = q0 + gg * g; qc = qc0 + g; M = q * Lm * Lm / 8;
        var W = M * 1e6 / f / 1e3, I = 5 * qc * Math.pow(Lm * 1000, 3) * n0 / (384 * E) / 1e4;
        s = L3.pickI(W, I);
        if (s) { g = s.m * 9.81e-3; continue; }
        var eb = L3.estBuilt(M * 1e6 / f, 120), hmin = 5 / 24 * f * Lm * 1000 * n0 / E * qc / q;
        var h = Math.max(eb.h, hmin), A = 2 * M * 1e6 / f / h + 2 / 3 * h * h / 120;
        s = { name: 'tổ hợp h≈' + Math.round(h / 10) * 10, m: A * 7.85e-3, built: true, h: h };
        g = s.m * 9.81e-3;
      }
      q = q0 + gg * g; qc = qc0 + g;
      return { L: Lm, q: q, qc: qc, M: q * Lm * Lm / 8, R: q * Lm / 2, s: s, kg: s.m };
    }
    function calc() {
      var a = st.a, lt = 4 * 150 / 15 * (1 + 72 * (E1 / 10) / (Math.pow(150, 4) * st.p * 1e-4));
      var t = Math.max(6, Math.ceil(a * 1000 / lt)), gs = t * 1e-3 * 78.5;
      var wc = st.p + gs, w = gp * st.p + gg * gs, lv = [], kg = t * 7.85;
      if (st.sys === 1) {
        var b = beam(st.B, wc * a, w * a, 250); b.nm = 'Dầm sàn'; b.sp = a; lv.push(b);
        kg += b.kg / a;
        return { t: t, lt: lt, lv: lv, kg: kg, top: 'tường: ' + fmt(b.R / a, 1) + ' kN/m (mỗi bên)' };
      }
      if (st.sys === 2) {
        var d1 = beam(st.B, wc * a, w * a, 250); d1.nm = 'Dầm phụ'; d1.sp = a;
        var g1 = d1.kg * 9.81e-3 / a;
        var d2 = beam(st.L, (wc + g1) * st.B, (w + gg * g1) * st.B, 400); d2.nm = 'Dầm chính'; d2.sp = st.B;
        lv = [d1, d2]; kg += d1.kg / a + d2.kg / st.B;
        return { t: t, lt: lt, lv: lv, kg: kg, top: 'cột giữa: ' + fmt(2 * d2.R, 0) + ' kN' };
      }
      var b2 = st.b2;
      var e1 = beam(b2, wc * a, w * a, 250); e1.nm = 'Dầm sàn'; e1.sp = a;
      var ge = e1.kg * 9.81e-3 / a;
      var e2 = beam(st.B, (wc + ge) * b2, (w + gg * ge) * b2, 250); e2.nm = 'Dầm phụ'; e2.sp = b2;
      var g2 = ge + e2.kg * 9.81e-3 / b2;
      var e3 = beam(st.L, (wc + g2) * st.B, (w + gg * g2) * st.B, 400); e3.nm = 'Dầm chính'; e3.sp = st.B;
      lv = [e1, e2, e3]; kg += e1.kg / a + e2.kg / b2 + e3.kg / st.B;
      return { t: t, lt: lt, lv: lv, kg: kg, top: 'cột giữa: ' + fmt(2 * e3.R, 0) + ' kN' };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), Lx = st.L, By = st.B, a = st.a, k, x, y;
      var Y = st.sys === 1 ? [0, By] : [0, By, 2 * By];
      // diện truyền tải
      if (st.sys === 1) Mh.poly([[Lx / 2 - a / 2, 0], [Lx / 2 + a / 2, 0], [Lx / 2 + a / 2, By], [Lx / 2 - a / 2, By]], { fill: C.fillOrange, color: C.orange, width: 0 });
      else Mh.poly([[0, By / 2], [Lx, By / 2], [Lx, 1.5 * By], [0, 1.5 * By]], { fill: C.fillOrange, color: C.orange, width: 0 });
      if (st.sys === 1) {
        Y.forEach(function (yy) { Mh.poly([[-0.3, yy - 0.18], [Lx + 0.3, yy - 0.18], [Lx + 0.3, yy + 0.18], [-0.3, yy + 0.18]], { fill: C.bg, color: C.muted, width: 1 }); });
        for (x = a / 2; x < Lx; x += a) Mh.line([x, 0], [x, By], { color: C.green, width: 2 });
        Mh.text([Lx / 2, By + 0.7], 'tường chịu lực', { color: C.muted, size: 13 });
        Mh.text([Lx / 2, -0.7], 'tường chịu lực', { color: C.muted, size: 13 });
        return;
      }
      if (st.sys === 2) {
        for (x = a; x < Lx - 1e-6; x += a) Mh.line([x, 0], [x, 2 * By], { color: C.orange, width: 2 });
      } else {
        var b2 = st.b2, xs = [];
        for (x = b2; x < Lx - 1e-6; x += b2) { xs.push(x); Mh.line([x, 0], [x, 2 * By], { color: C.orange, width: 3 }); }
        var xb = [0].concat(xs, [Lx]);
        for (k = 0; k < xb.length - 1; k++) for (y = a; y < 2 * By - 1e-6; y += a) { if (Math.abs(y - By) < 1e-6) continue; Mh.line([xb[k], y], [xb[k + 1], y], { color: C.green, width: 1.5 }); }
      }
      Y.forEach(function (yy, i) { Mh.line([0, yy], [Lx, yy], { color: i === 1 ? C.blue : C.muted, width: i === 1 ? 6 : 4 }); });
      [0, Lx].forEach(function (xx) { Y.forEach(function (yy) { Mh.poly([[xx - 0.25, yy - 0.25], [xx + 0.25, yy - 0.25], [xx + 0.25, yy + 0.25], [xx - 0.25, yy + 0.25]], { fill: C.text, color: C.text }); }); });
      Mh.dim([0, 2 * By], [Lx, 2 * By], 'L = ' + fmt(Lx, 0) + ' m', [0, 0.8]);
      Mh.dim([Lx, 0], [Lx, By], 'B', [0.9, 0], { tx: 0.35, ty: 0 });
      Mh.text([Lx + 1.6, By], 'dầm chính', { color: C.blue, size: 13, ax: 'left' });
      Mh.text([Lx + 1.6, 1.5 * By], st.sys === 2 ? 'dầm phụ' : 'dầm phụ, dầm sàn', { color: C.orange, size: 13, ax: 'left' });
    }
    function redraw() {
      res = calc();
      ctl.b2.input.disabled = st.sys !== 3;
      var h = '<table style="font-size:13px;border-collapse:collapse;width:100%"><tr><th style="text-align:left">Cấp dầm</th><th>nhịp</th><th>q (kN/m)</th><th>M (kN·m)</th><th>tiết diện</th><th>kg/m²</th></tr>';
      res.lv.forEach(function (b) {
        h += '<tr><td>' + b.nm + '</td><td style="text-align:right">' + fmt(b.L, 1) + ' m</td><td style="text-align:right">' + fmt(b.q, 1) + '</td><td style="text-align:right">' + fmt(b.M, 0) +
          '</td><td style="text-align:right">' + b.s.name + '</td><td style="text-align:right">' + fmt(b.kg / b.sp, 1) + '</td></tr>';
      });
      h += '</table><div style="font-size:12px;color:var(--muted)">q, M: tải tính toán kể cả trọng lượng bản thân. Dầm tổ hợp: khối lượng ước tính theo chiều cao kinh tế.</div>';
      tbl.innerHTML = h;
      out('slab', 'l/t ≤ ' + fmt(res.lt, 0) + ' → t = ' + res.t + ' mm (' + fmt(res.t * 7.85, 1) + ' kg/m²)');
      out('kg', fmt(res.kg, 1) + ' kg/m²');
      out('col', res.top);
      var Ymax = st.sys === 1 ? st.B : 2 * st.B;
      L3.view(ui, B, [-1.2, Ymax + 1.8, st.L + 4.5, -1.2], 0.62, 440, draw);
    }
    redraw();
    el.__debug = function () { return { t: res.t, kg: res.kg, lv: res.lv.map(function (b) { return [b.nm, b.q, b.M, b.s.name]; }) }; };
  });
})();
