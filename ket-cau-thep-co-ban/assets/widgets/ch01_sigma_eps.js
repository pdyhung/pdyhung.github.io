/* ch01 bài 3: biểu đồ σ–ε khi kéo thép; kéo điểm làm việc dọc đường cong, dỡ tải, mô hình đàn hồi – dẻo lý tưởng.
   f_y, f_u của CCT34/38/42 lấy từ GeoWidget.Steel (t ≤ 20 mm). Các biến dạng mốc (cuối thềm chảy ε_h, ε tại f_u, ε khi đứt)
   và đường cong của thép cường độ cao (σ0,2 = 390, f_u = 540 MPa, dạng Ramberg–Osgood n = 12) là GIÁ TRỊ MINH HỌA.
   Trục ngang không theo tỉ lệ: 0…0,2 % · 0,2…2,5 % · 2,5…30 % được giãn khác nhau. */
(function () {
  'use strict';
  GeoWidget.register('ch01_sigma_eps', function (ui, el) {
    var S = GeoWidget.Steel, L1 = GeoWidget.ch01k, fmt = GeoWidget.fmt, E = S.E;
    var P = {
      CCT34: { eh: 0.025, eu: 0.16, er: 0.28 }, CCT38: { eh: 0.022, eu: 0.15, er: 0.26 }, CCT42: { eh: 0.020, eu: 0.14, er: 0.24 },
      HS: { s02: 390, fu: 540, n: 12, er: 0.16 }
    };
    var D = { g: 'CCT38', s: 3.5, un: false, ep: false, l0: 200 };
    var st = Object.assign({}, D), ctl = {};
    var sg = ui.select({ label: 'Loại thép', value: st.g, options: [['CCT34', 'CCT34 (có thềm chảy)'], ['CCT38', 'CCT38 (có thềm chảy)'], ['CCT42', 'CCT42 (có thềm chảy)'], ['HS', 'Thép cường độ cao, không có thềm chảy (minh họa)']],
      onChange: function (v) { st.g = v; redraw(); } });
    ctl.s = ui.slider({ label: 'Điểm làm việc (kéo dọc đường cong)', min: 0, max: 10, step: 0.02, value: st.s, decimals: 2, onInput: function (v) { st.s = v; redraw(); } });
    ctl.l0 = ui.slider({ label: 'Chiều dài đoạn đo l₀', min: 50, max: 500, step: 10, value: st.l0, unit: 'mm', onInput: function (v) { st.l0 = v; redraw(); } });
    var cUn = ui.checkbox('Dỡ tải từ điểm làm việc', st.un, function (v) { st.un = v; redraw(); });
    var cEp = ui.checkbox('Mô hình đàn hồi – dẻo lý tưởng', st.ep, function (v) { st.ep = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sg.value = st.g; ctl.s.set(st.s); ctl.l0.set(st.l0); cUn.checked = st.un; cEp.checked = st.ep; redraw(); }, 'btn secondary');
    var out = ui.readout([['e', 'Biến dạng ε'], ['s', 'Ứng suất σ'], ['z', 'Giai đoạn'], ['dl', 'Độ dãn đoạn đo Δl = ε·l₀'], ['res', 'Biến dạng dư khi dỡ tải ε − σ/E']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.2, 620, 10.6, -90], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 440,
      hint: 'Trục ngang không theo tỉ lệ · Chấm đỏ: điểm làm việc · Nét đứt: f, f_y, f_u', aria: 'Biểu đồ ứng suất – biến dạng của thép khi kéo' });
    // trục ngang phi tuyến
    var EB = [0, 0.002, 0.025, 0.30], XB = [0, 2, 4.5, 10];
    function X(e) { for (var i = 1; i < EB.length; i++) if (e <= EB[i] || i === EB.length - 1) return XB[i - 1] + (e - EB[i - 1]) / (EB[i] - EB[i - 1]) * (XB[i] - XB[i - 1]); }
    function Einv(x) { for (var i = 1; i < XB.length; i++) if (x <= XB[i] || i === XB.length - 1) return EB[i - 1] + (x - XB[i - 1]) / (XB[i] - XB[i - 1]) * (EB[i] - EB[i - 1]); }
    function mat() {
      if (st.g === 'HS') {
        var h = P.HS, eu = h.fu / E + 0.002 * Math.pow(h.fu / h.s02, h.n);
        return { hs: true, fy: h.s02, fu: h.fu, f: Math.round(h.s02 / S.gM), ey: h.s02 / E + 0.002, eu: eu, er: h.er };
      }
      var g = S.grade(st.g, 10), p = P[st.g];
      return { hs: false, fy: g.fy, fu: g.fu, f: g.f, ey: g.fy / E, eh: p.eh, eu: p.eu, er: p.er };
    }
    function sigma(m, e) {
      if (e > m.er) return 0;
      if (e > m.eu) return m.fu - 0.15 * m.fu * Math.pow((e - m.eu) / (m.er - m.eu), 2);
      if (m.hs) {   // đảo công thức Ramberg–Osgood ε = σ/E + 0,002 (σ/σ0,2)^n
        var a = 0, b = m.fu;
        for (var k = 0; k < 60; k++) { var c = (a + b) / 2; if (c / E + 0.002 * Math.pow(c / m.fy, P.HS.n) > e) b = c; else a = c; }
        return (a + b) / 2;
      }
      if (e <= m.ey) return E * e;
      if (e <= m.eh) return m.fy;
      var u = (m.eu - e) / (m.eu - m.eh); return m.fy + (m.fu - m.fy) * (1 - u * u);
    }
    function stage(m, e) {
      if (e > m.er) return 'đã đứt';
      if (e > m.eu) return 'thắt cổ (lực giảm), sắp đứt';
      if (m.hs) return e <= 0.8 * m.fy / E ? 'đàn hồi (gần tỉ lệ)' : e < m.ey ? 'đàn hồi – dẻo, chưa tới σ0,2' : 'củng cố (sau σ0,2)';
      if (e <= m.ey) return 'đàn hồi: σ = Eε';
      if (e <= m.eh) return 'chảy dẻo (thềm chảy): σ = f_y';
      return 'củng cố';
    }
    var cur = null;
    function calc() {
      var m = mat(), e = Einv(st.s), s = sigma(m, e);
      return { m: m, e: e, s: s, res: e > m.er ? NaN : Math.max(0, e - s / E) };
    }
    function draw(board, C) {
      var m = cur.m, M = L1.axes(board, C, { x0: 0, x1: 10.3, y0: 0, y1: 600, xt: [[X(0.001), '0,1%'], [X(0.002), '0,2%'], [X(0.01), '1%'], [X(0.025), '2,5%'], [X(0.10), '10%'], [X(0.20), '20%'], [X(0.30), '30%']],
        yt: [[100, '100'], [200, '200'], [300, '300'], [400, '400'], [500, '500']], xl: 'ε', yl: 'σ (MPa)', tick: 8, tickx: 0.08 });
      var pts = [], n = 400, xr = X(m.er);
      for (var i = 0; i <= n; i++) { var x = xr * i / n; pts.push([x, sigma(m, Einv(x))]); }
      L1.curve(board, pts, { color: C.blue, width: 3 });
      M.dot([xr, sigma(m, m.er)], { color: C.red, size: 4 }); M.text([xr + 0.12, sigma(m, m.er) - 25], 'đứt', { color: C.red, size: 12, ax: 'left' });
      [[m.f, 'f = ' + m.f, C.green], [m.fy, (m.hs ? 'σ₀,₂ = ' : 'f_y = ') + m.fy, C.purple], [m.fu, 'f_u = ' + m.fu, C.orange]].forEach(function (q, k) {
        M.line([0, q[0]], [10.1, q[0]], { color: q[2], width: 1, dash: 2 });
        M.text([10.15, q[0] + (k === 0 ? -14 : k === 1 ? 14 : 0)], q[1], { color: q[2], size: 11, ax: 'left' });
      });
      if (st.ep) {
        M.line([0, 0], [X(m.fy / E), m.fy], { color: C.purple, width: 2.5, dash: 3 });
        M.line([X(m.fy / E), m.fy], [xr, m.fy], { color: C.purple, width: 2.5, dash: 3 });
      }
      if (cur.e <= m.er) {
        if (st.un && cur.res > 1e-6) {
          M.line([X(cur.e), cur.s], [X(cur.res), 0], { color: C.green, width: 2, dash: 1 });
          M.dot([X(cur.res), 0], { color: C.green, size: 3 });
          M.text([X(cur.res), -55], 'ε dư', { color: C.green, size: 12 });
        }
        M.line([X(cur.e), 0], [X(cur.e), cur.s], { color: C.red, width: 1, dash: 2 });
        M.dot([X(cur.e), cur.s], { color: C.red, size: 5 });
      }
    }
    function redraw() {
      cur = calc();
      var m = cur.m;
      out('e', cur.e > m.er ? '> ' + fmt(m.er * 100, 0) + ' % (đã đứt)' : fmt(cur.e * 100, cur.e < 0.01 ? 3 : 2) + ' %');
      out('s', fmt(cur.s, 1) + ' MPa' + (cur.s > 0 ? ' (σ/f_y = ' + fmt(cur.s / m.fy, 2) + ')' : ''));
      out('z', stage(m, cur.e));
      out('dl', cur.e > m.er ? '—' : fmt(cur.e * st.l0, 2) + ' mm');
      out('res', isFinite(cur.res) ? fmt(cur.res * 100, 3) + ' %' + (cur.res < 1e-6 ? ' (đàn hồi: trở về hoàn toàn)' : '') : '—');
      L1.view(ui, B, [-1.2, 640, 11.4, -100], 0.62, 440, draw, false);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
