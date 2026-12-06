/* ch12_lun.js - Tinh lun mong don theo phuong phap cong lun cac lop phan to (TCVN 9362:2012), K0 tai tam mong chu nhat (cong thuc Newmark), dieu kien dung 0,2.sigma_bt */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  function Ic(m, n) { var s = m * m + n * n + 1, t = 2 * m * n * Math.sqrt(s) / (s + m * m * n * n) * (s + 1) / s, a = Math.atan2(2 * m * n * Math.sqrt(s), s - m * m * n * n); return (t + a) / (4 * Math.PI); }
  function K0(z, B, L) { if (z <= 0) return 1; return 4 * Ic((L / 2) / z, (B / 2) / z); }
  GeoWidget.register('ch12_lun', function (ui, el) {
    var st = { B: 1.5, L: 1.5, P: 582, Df: 1.8, g0: 20, gam: 19, zw: 20, E1: 21340, E2: 22430, E3: 19780, dz: 1, beta: 0.8, Sgh: 8 };
    var g1 = ui.group('Móng và tải');
    ui.number({ label: 'Bề rộng B (m)', value: st.B, min: 0.6, max: 6, step: 0.1, onChange: function (v) { st.B = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dài L (m)', value: st.L, min: 0.6, max: 10, step: 0.1, onChange: function (v) { st.L = v; calc(); } }, g1);
    ui.slider({ label: 'Tải tiêu chuẩn tại đáy móng P (kN)', min: 100, max: 3000, step: 1, value: st.P, decimals: 0, onInput: function (v) { st.P = v; calc(); } });
    ui.number({ label: 'Độ sâu đáy móng Df (m)', value: st.Df, min: 0.5, max: 4, step: 0.1, onChange: function (v) { st.Df = v; calc(); } }, g1);
    ui.number({ label: 'γ đất trên đáy móng (kN/m³)', value: st.g0, min: 14, max: 24, step: 1, onChange: function (v) { st.g0 = v; calc(); } }, g1);
    var g2 = ui.group('Nền đất dưới đáy móng');
    ui.number({ label: 'γ đất dưới đáy móng (kN/m³)', value: st.gam, min: 14, max: 24, step: 0.5, onChange: function (v) { st.gam = v; calc(); } }, g2);
    ui.number({ label: 'Mực nước ngầm cách mặt đất (m); 20 = không có', value: st.zw, min: 0, max: 20, step: 0.5, onChange: function (v) { st.zw = v; calc(); } }, g2);
    ui.number({ label: 'E (kPa) từ đáy móng đến 2 m', value: st.E1, min: 2000, max: 100000, step: 500, onChange: function (v) { st.E1 = v; calc(); } }, g2);
    ui.number({ label: 'E (kPa) từ 2 m đến 4 m', value: st.E2, min: 2000, max: 100000, step: 500, onChange: function (v) { st.E2 = v; calc(); } }, g2);
    ui.number({ label: 'E (kPa) dưới 4 m', value: st.E3, min: 2000, max: 100000, step: 500, onChange: function (v) { st.E3 = v; calc(); } }, g2);
    var g3 = ui.group('Phương pháp');
    ui.number({ label: 'Bề dày lớp phân tố dz (m)', value: st.dz, min: 0.25, max: 1, step: 0.25, onChange: function (v) { st.dz = v; calc(); } }, g3);
    ui.number({ label: 'Hệ số β (TCVN 9362: 0,8)', value: st.beta, min: 0.5, max: 1, step: 0.05, onChange: function (v) { st.beta = v; calc(); } }, g3);
    ui.number({ label: 'Độ lún giới hạn Sgh (cm), nhà khung BTCT = 8', value: st.Sgh, min: 1, max: 20, step: 0.5, onChange: function (v) { st.Sgh = v; calc(); } }, g3);
    var out = ui.readout([['p', 'Ứng suất trung bình tại đáy móng p (kPa)'], ['pg', 'Ứng suất gây lún p_gl = p − γ·Df (kPa)'], ['n', 'Số lớp tính / chiều sâu vùng nén Hc (m)'], ['S', 'Độ lún S = Σ β·σgl·dz/E (cm)'], ['ok', 'So với Sgh'], ['tab', 'Bảng lớp (z đáy lớp: σgl/σbt)']]);
    function calc() {
      var L = Math.max(st.B, st.L), B = Math.min(st.B, st.L), p = st.P / (B * L), sb0 = st.Df * st.g0, pg = Math.max(0, p - sb0);
      var sbt = function (z) { var zz = st.Df + z; if (zz <= st.zw) return sb0 + st.gam * z; var dry = Math.max(0, st.zw - st.Df); return sb0 + st.gam * dry + (st.gam - 10) * (z - dry); };
      var rows = [], S = 0, i, z, n = Math.round(15 / st.dz), Hc = 0;
      for (i = 0; i < n; i++) {
        var zt = i * st.dz, zb = zt + st.dz, zm = zt + st.dz / 2;
        var sgt = K0(zt, B, L) * pg, sbtt = sbt(zt);
        if (sgt <= 0.2 * sbtt) break;
        var E = zm < 2 ? st.E1 : zm < 4 ? st.E2 : st.E3, sg = K0(zm, B, L) * pg, si = st.beta * sg * st.dz / E * 100;
        S += si; Hc = zb; rows.push({ zb: zb, sg: K0(zb, B, L) * pg, sb: sbt(zb), si: si, E: E });
      }
      out('p', f(p, 1) + ' (A = ' + f(B * L, 2) + ' m²)');
      out('pg', f(pg, 1) + ' (σbt tại đáy móng = ' + f(sb0, 1) + ')');
      out('n', rows.length + ' lớp / Hc = ' + f(Hc, 1) + ' m');
      out('S', f(S, 2));
      out('ok', f(S, 2) + ' cm ' + (S <= st.Sgh ? '≤ ' : '> ') + f(st.Sgh, 1) + ' cm: ' + (S <= st.Sgh ? 'đạt' : 'KHÔNG đạt, tăng kích thước móng hoặc xử lý nền'));
      out('tab', rows.map(function (r) { return f(r.zb, 1) + ' m: ' + f(r.sg, 1) + '/' + f(r.sb, 1); }).join(';  ') || '—');
      st.res = { p: p, pg: pg, S: S, Hc: Hc, rows: rows };
      draw(rows, pg, sb0, sbt, B, L);
    }
    function draw(rows, pg, sb0, sbt, B, L) {
      var s = '<svg viewBox="0 0 560 300" style="width:100%;height:auto;max-height:360px;font:11px sans-serif" role="img" aria-label="Ứng suất gây lún và 0,2 lần ứng suất bản thân theo độ sâu">';
      var x0 = 60, y0 = 30, pw = 330, ph = 240, zmax = 15, smax = Math.max(pg, 0.2 * sbt(zmax), 50), X = function (v) { return x0 + Math.min(v, smax) / smax * pw; }, Y = function (z) { return y0 + z / zmax * ph; }, i, z;
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" fill="var(--surface)" stroke="var(--border)"/>';
      for (i = 0; i <= 15; i += 3) s += '<line x1="' + x0 + '" x2="' + (x0 + pw) + '" y1="' + Y(i) + '" y2="' + Y(i) + '" stroke="var(--border)" stroke-dasharray="2 3"/><text x="' + (x0 - 6) + '" y="' + (Y(i) + 4) + '" text-anchor="end" fill="var(--muted)">' + i + ' m</text>';
      var a = '', b = '';
      for (z = 0; z <= zmax; z += 0.25) { a += X(K0(z, B, L) * pg) + ',' + Y(z) + ' '; b += X(0.2 * sbt(z)) + ',' + Y(z) + ' '; }
      s += '<polyline points="' + a + '" fill="none" stroke="#2f6fdb" stroke-width="2.5"/><polyline points="' + b + '" fill="none" stroke="#e8872b" stroke-width="2.5" stroke-dasharray="6 3"/>';
      var Hc = st.res ? 0 : 0;
      rows.forEach(function (r) { s += '<rect x="' + (x0 + pw + 20) + '" y="' + (Y(r.zb) - st.dz / zmax * ph) + '" width="' + Math.min(130, r.si * 120) + '" height="' + Math.max(2, st.dz / zmax * ph - 2) + '" fill="#2a9d4b" opacity="0.6"/>'; });
      s += '<text x="' + x0 + '" y="20" fill="#2f6fdb">— σgl (kPa)</text><text x="' + (x0 + 110) + '" y="20" fill="#e8872b">- - 0,2·σbt (kPa)</text><text x="' + (x0 + pw + 20) + '" y="20" fill="#2a9d4b">độ lún từng lớp</text>';
      s += '<text x="' + (x0 + pw) + '" y="' + (y0 + ph + 16) + '" text-anchor="end" fill="var(--muted)">thang ứng suất 0 – ' + f(smax, 0) + ' kPa</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
