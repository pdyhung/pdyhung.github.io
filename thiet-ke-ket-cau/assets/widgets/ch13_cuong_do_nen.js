/* ch13_cuong_do_nen.js - Cuong do tieu chuan R(b,h) theo bang tinh cua khoa (TCVN 9362:2012) va chon be rong mong bang tu tai moi met dai */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); };
  var NEN = { tot: [250, 0.05, 'Nền tốt, đất cát (R0 = 250; k1 = 0,05)'], tre: [300, 0.125, 'Nền gia cố cọc tre/cừ tràm, á sét hoặc á cát (R0 = 300; k1 = 0,125)'], tu: [200, 0.05, 'Tự nhập R0 và k1 (mặc định R0 = 200; k1 = 0,05)'] };
  function Rf(R0, k1, b, h) { var bb = Math.max(b, 1), t = R0 * (1 + k1 * (bb - 1)); return h <= 2 ? t * (h + 2) / 4 : t + 4 * (h - 2); }
  GeoWidget.register('ch13_cuong_do_nen', function (ui, el) {
    var st = { nen: 'tot', R0: 250, k1: 0.05, b: 1.8, h: 1.5, n: 5, qf: 12, bt: 2.5, gh: 20 };
    var g1 = ui.group('Đất nền và độ sâu chôn móng');
    ui.select({ label: 'Loại nền', value: st.nen, options: Object.keys(NEN).map(function (k) { return [k, NEN[k][2]]; }), onChange: function (v) { st.nen = v; st.R0 = NEN[v][0]; st.k1 = NEN[v][1]; if (v !== 'tu') { r0.value = st.R0; k1i.value = st.k1; } calc(); } });
    var r0 = ui.number({ label: 'R0 (kPa)', value: st.R0, min: 50, max: 600, step: 5, onChange: function (v) { st.R0 = v; calc(); } }, g1);
    var k1i = ui.number({ label: 'Hệ số k1', value: st.k1, min: 0, max: 0.3, step: 0.005, onChange: function (v) { st.k1 = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng móng b để tra R (m)', value: st.b, min: 0.5, max: 4, step: 0.1, onChange: function (v) { st.b = v; calc(); } }, g1);
    ui.number({ label: 'Độ sâu chôn móng h (m)', value: st.h, min: 0.5, max: 4, step: 0.1, onChange: function (v) { st.h = v; calc(); } }, g1);
    var g2 = ui.group('Tải lên một mét dài móng băng (tiêu chuẩn)');
    ui.number({ label: 'Số tầng quy đổi (kể cả mái)', value: st.n, min: 1, max: 10, step: 1, onChange: function (v) { st.n = v; calc(); } }, g2);
    ui.number({ label: 'Tải tiêu chuẩn mỗi tầng (kN/m²)', value: st.qf, min: 5, max: 25, step: 0.5, onChange: function (v) { st.qf = v; calc(); } }, g2);
    ui.number({ label: 'Bề rộng truyền tải về băng (m)', value: st.bt, min: 0.5, max: 8, step: 0.1, onChange: function (v) { st.bt = v; calc(); } }, g2);
    ui.number({ label: 'γ_tb (kN/m³) của móng và đất', value: st.gh, min: 15, max: 25, step: 0.5, onChange: function (v) { st.gh = v; calc(); } }, g2);
    var out = ui.readout([['R', 'R tại b đã nhập (kPa)'], ['q', 'Tải tiêu chuẩn trên 1 m dài (kN/m)'], ['B', 'B cần thiết (m), lặp vì R phụ thuộc B'], ['R2', 'R tại B cần thiết (kPa); σ_tb (kPa)'], ['n', 'Nhận xét']]);
    function calc() {
      var R = Rf(st.R0, st.k1, st.b, st.h), q = st.n * st.qf * st.bt, B = 0.8, i, ok = true, gh = st.gh * st.h;
      for (i = 0; i < 60; i++) { var Ri = Rf(st.R0, st.k1, B, st.h); if (Ri - gh <= 1) { ok = false; break; } var nb = q / (Ri - gh); if (Math.abs(nb - B) < 1e-6) { B = nb; break; } B = nb; }
      var R2 = Rf(st.R0, st.k1, B, st.h), sig = q / B + gh;
      out('R', f(R, 2));
      out('q', f(q, 1));
      out('B', ok ? f(B, 2) : 'không có nghiệm (R nhỏ hơn γ·h)');
      out('R2', ok ? f(R2, 1) + ';  σ_tb = ' + f(sig, 1) : '–');
      out('n', !ok ? 'Nền quá yếu cho độ sâu này' : B > 2.5 ? 'B > 2,5 m: xem lại phương án (gia cố nền, móng bè hoặc móng cọc)' : B < 0.8 ? 'B nhỏ hơn 0,8 m: chọn theo cấu tạo (dầm móng 300–400 mm cộng cánh)' : 'Bề rộng hợp lý cho nhà phố');
      draw(R, q, B, ok);
      st.res = { R: R, q: q, B: ok ? B : NaN, R2: R2, sig: sig, ok: ok };
    }
    function draw(R, q, B, ok) {
      var W = 520, H = 330, x0 = 55, x1 = 500, y0 = 280, y1 = 40, bmin = 0.5, bmax = 3.5, i, s, gh = st.gh * st.h;
      var X = function (b) { return x0 + (b - bmin) / (bmax - bmin) * (x1 - x0); };
      var vals = [], v; for (v = bmin; v <= bmax + 1e-9; v += 0.05) vals.push([v, Rf(st.R0, st.k1, v, st.h), q / v + gh]);
      var ymax = 0; vals.forEach(function (p) { ymax = Math.max(ymax, p[1], Math.min(p[2], 2 * p[1])); }); ymax = Math.ceil(ymax / 50) * 50 + 50;
      var Y = function (y) { return y0 - y / ymax * (y0 - y1); };
      s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:340px;font:11px sans-serif" role="img" aria-label="Đồ thị R theo b và áp lực đáy theo B">';
      s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="var(--muted)"/><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="var(--muted)"/>';
      for (v = 0.5; v <= 3.5; v += 0.5) s += '<text x="' + X(v) + '" y="' + (y0 + 14) + '" text-anchor="middle" fill="var(--muted)">' + f(v, 1) + '</text>';
      for (v = 0; v <= ymax; v += 50) s += '<text x="' + (x0 - 5) + '" y="' + (Y(v) + 4) + '" text-anchor="end" fill="var(--muted)">' + v + '</text><line x1="' + x0 + '" y1="' + Y(v) + '" x2="' + x1 + '" y2="' + Y(v) + '" stroke="var(--border)" stroke-width=".5"/>';
      var d1 = '', d2 = '';
      vals.forEach(function (p, k) { d1 += (k ? 'L' : 'M') + X(p[0]) + ',' + Y(p[1]); if (p[2] <= ymax) d2 += (d2 ? 'L' : 'M') + X(p[0]) + ',' + Y(p[2]); });
      s += '<path d="' + d1 + '" fill="none" stroke="#2f6fdb" stroke-width="2.2"/><path d="' + d2 + '" fill="none" stroke="#e8872b" stroke-width="2.2"/>';
      if (ok && B >= bmin && B <= bmax) s += '<circle cx="' + X(B) + '" cy="' + Y(Rf(st.R0, st.k1, B, st.h)) + '" r="5.5" fill="#c0392b"/><text x="' + (X(B) + 8) + '" y="' + (Y(Rf(st.R0, st.k1, B, st.h)) - 8) + '" fill="#c0392b">B = ' + f(B, 2) + ' m</text>';
      s += '<text x="' + (x0 + 6) + '" y="22" fill="#2f6fdb">— R(b) (kPa)</text><text x="' + (x0 + 110) + '" y="22" fill="#e8872b">— σ_tb = q/B + γ·h (kPa)</text>';
      s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 8) + '" text-anchor="middle" fill="var(--muted)">Bề rộng B (m)</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
