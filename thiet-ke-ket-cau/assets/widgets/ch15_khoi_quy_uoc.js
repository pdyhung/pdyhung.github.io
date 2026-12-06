/* ch15_khoi_quy_uoc.js - Khoi mong quy uoc va tinh lun nhom coc (cong lun phan to, TCVN 10304 phu luc C + TCVN 9362) */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  /* he so K0 tai tam hinh vuong canh b o do sau z (Newmark, 4 goc) */
  function K0(z, b) {
    if (z <= 0) return 1;
    var m = b / 2 / z, n = m, t = m * m + n * n + 1;
    var A = 2 * m * n * Math.sqrt(t) / (m * m + n * n + m * m * n * n + 1), Bv = (m * m + n * n + 2) / t;
    var ang = Math.atan2(2 * m * n * Math.sqrt(t), t - m * m * n * n);
    return (A * Bv + ang) / Math.PI;
  }
  GeoWidget.register('ch15_khoi_quy_uoc', function (ui, el) {
    var st = { B: 1.5, hb: 14.8, llv: 3.2, phi: 14.4, N: 58.2, W: 200, E: 2121, g: 1.92, sb0: 25, dz: 1 };
    var g1 = ui.group('Móng và cọc');
    ui.number({ label: 'B = L của đài (m)', value: st.B, min: 0.8, max: 6, step: 0.1, onChange: function (v) { st.B = v; calc(); } }, g1);
    ui.number({ label: 'Bề dày lớp bùn phía trên (m)', value: st.hb, min: 0, max: 30, step: 0.1, onChange: function (v) { st.hb = v; calc(); } }, g1);
    ui.slider({ label: 'Chiều dài làm việc của cọc (m)', min: 1, max: 15, step: 0.1, value: st.llv, decimals: 1, onInput: function (v) { st.llv = v; calc(); } });
    ui.slider({ label: 'Góc ma sát trung bình φtb (độ)', min: 0, max: 35, step: 0.1, value: st.phi, decimals: 1, onInput: function (v) { st.phi = v; calc(); } });
    var g2 = ui.group('Tải và đất nền (đơn vị T, T/m², T/m³)');
    ui.slider({ label: 'Lực dọc chân cột N, tổ hợp SLS (T)', min: 10, max: 300, step: 0.5, value: st.N, decimals: 1, onInput: function (v) { st.N = v; calc(); } });
    ui.number({ label: 'Trọng lượng đất trên đáy khối W (T)', value: st.W, min: 0, max: 2000, step: 5, onChange: function (v) { st.W = v; calc(); } }, g2);
    ui.number({ label: 'E của đất dưới mũi cọc (T/m²)', value: st.E, min: 300, max: 20000, step: 50, onChange: function (v) { st.E = v; calc(); } }, g2);
    ui.number({ label: 'γ đất dưới mũi cọc (T/m³)', value: st.g, min: 1.5, max: 2.2, step: 0.01, onChange: function (v) { st.g = v; calc(); } }, g2);
    ui.number({ label: 'σbt tại đáy khối quy ước (T/m²)', value: st.sb0, min: 1, max: 80, step: 0.5, onChange: function (v) { st.sb0 = v; calc(); } }, g2);
    var out = ui.readout([['al', 'Góc tẻ α = φtb / 4'], ['bq', 'Bề rộng khối quy ước B_qu (m)'], ['stb', 'σtb = (N + W) / B_qu² (T/m²)'], ['stop', 'Tắt lún tại (σgl ≤ 0,2·σbt)'], ['S', 'Độ lún S = Σ 0,8·σgl·dz/E (cm)'], ['ok', 'So với S_gh = 8 cm']]);
    function calc() {
      var al = st.phi / 4, Bq = st.B + 2 * st.llv * Math.tan(al * Math.PI / 180), stb = (st.N + st.W) / (Bq * Bq);
      var rows = [], sb = st.sb0, S = 0, stopZ = null, i, z, sg, lim, Si;
      for (i = 0; i < 40; i++) {
        z = i * st.dz; sg = K0(z, Bq) * stb; lim = 0.2 * sb; Si = 0.8 * sg * st.dz / st.E * 100;
        rows.push({ z: z, sg: sg, lim: lim, Si: Si });
        if (sg <= lim) { stopZ = z; break; }
        S += Si; sb += st.g * st.dz;
      }
      out('al', f(al, 2) + '°');
      out('bq', f(Bq, 3) + ' m');
      out('stb', f(stb, 2) + ' T/m²  (σgl,0 = σtb, như bảng Excel của khóa)');
      out('stop', stopZ == null ? 'chưa tắt trong 40 m' : 'z = ' + f(stopZ, 1) + ' m dưới đáy khối');
      out('S', f(S, 2) + ' cm  (' + f(S * 10, 1) + ' mm)');
      out('ok', S <= 8 ? 'Đạt: S ≤ 8 cm' : 'Không đạt: lún quá 8 cm, tăng chiều dài cọc / đổi móng');
      draw(Bq, stb, rows, stopZ);
      st.res = { al: al, Bq: Bq, stb: stb, S: S, stopZ: stopZ, rows: rows };
    }
    function draw(Bq, stb, rows, stopZ) {
      var W = 640, H = 330, i, s, tot = st.hb + st.llv + Math.max(4, (stopZ == null ? 10 : stopZ) + 1.5), ys = 280 / tot, y0 = 24, xs = 46, cx = 150;
      var Y = function (d) { return y0 + d * ys; }, X = function (m) { return cx + m * xs; };
      s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:380px;font:11px sans-serif" role="img" aria-label="Khối móng quy ước và biểu đồ ứng suất gây lún">';
      s += '<rect x="10" y="' + y0 + '" width="290" height="' + (tot * ys) + '" fill="var(--surface)" stroke="var(--border)"/>';
      if (st.hb > 0) s += '<rect x="10" y="' + y0 + '" width="290" height="' + (st.hb * ys) + '" fill="#a9744f" fill-opacity="0.28"/><text x="16" y="' + (y0 + 14) + '" fill="var(--muted)">Lớp bùn / đất yếu (φ = 0)</text>';
      s += '<text x="16" y="' + (Y(st.hb) + 14) + '" fill="var(--muted)">Lớp đất tốt</text><line x1="10" x2="300" y1="' + Y(st.hb) + '" y2="' + Y(st.hb) + '" stroke="#a9744f" stroke-dasharray="4 3"/>';
      var dB = st.hb + st.llv;
      s += '<polygon points="' + X(-st.B / 2) + ',' + Y(st.hb) + ' ' + X(st.B / 2) + ',' + Y(st.hb) + ' ' + X(Bq / 2) + ',' + Y(dB) + ' ' + X(-Bq / 2) + ',' + Y(dB) + '" fill="#2f6fdb" fill-opacity="0.22" stroke="#2f6fdb" stroke-width="1.5"/>';
      s += '<rect x="' + X(-st.B / 2 - 0.2) + '" y="' + (y0 - 8) + '" width="' + ((st.B + 0.4) * xs) + '" height="8" fill="var(--text)" fill-opacity="0.55"/>';
      [-1, 1].forEach(function (k) { s += '<rect x="' + (X(k * (st.B / 2 - 0.15)) - 3) + '" y="' + y0 + '" width="6" height="' + (dB * ys) + '" fill="var(--text)" fill-opacity="0.5"/>'; });
      s += '<line x1="' + X(-Bq / 2) + '" x2="' + X(Bq / 2) + '" y1="' + Y(dB) + '" y2="' + Y(dB) + '" stroke="#2f6fdb" stroke-width="2"/>';
      s += '<text x="' + X(Bq / 2 + 0.2) + '" y="' + (Y(dB) - 4) + '" fill="#2f6fdb">B_qu = ' + f(Bq, 2) + ' m</text>';
      s += '<text x="' + X(st.B / 2 + 0.3) + '" y="' + (Y(st.hb) + 28) + '" fill="#2f6fdb">B = ' + f(st.B, 2) + '</text>';
      for (i = 0; i < rows.length; i++) s += '<line x1="20" x2="280" y1="' + Y(dB + rows[i].z) + '" y2="' + Y(dB + rows[i].z) + '" stroke="var(--border)" stroke-dasharray="2 4"/>';
      s += '<text x="16" y="' + (H - 6) + '" fill="var(--muted)">Hình không theo tỉ lệ ngang/đứng</text>';
      /* bieu do */
      var px = 360, pw = 260, py = 24, ph = 280, zmax = Math.max(4, rows[rows.length - 1].z + 1), smax = Math.max(stb, 1);
      var PX = function (v) { return px + Math.min(v, smax) / smax * pw; }, PY = function (zz) { return py + zz / zmax * ph; };
      s += '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + ph + '" fill="var(--surface)" stroke="var(--border)"/>';
      for (i = 0; i <= zmax; i += (zmax > 10 ? 2 : 1)) s += '<line x1="' + px + '" x2="' + (px + pw) + '" y1="' + PY(i) + '" y2="' + PY(i) + '" stroke="var(--border)" stroke-dasharray="2 3"/><text x="' + (px - 4) + '" y="' + (PY(i) + 4) + '" text-anchor="end" fill="var(--muted)">' + i + '</text>';
      var a = '', b = '';
      rows.forEach(function (r) { a += PX(r.sg) + ',' + PY(r.z) + ' '; b += PX(r.lim) + ',' + PY(r.z) + ' '; });
      s += '<polyline points="' + a + '" fill="none" stroke="#2f6fdb" stroke-width="2.5"/><polyline points="' + b + '" fill="none" stroke="#e8872b" stroke-width="2.5"/>';
      rows.forEach(function (r) { s += '<circle cx="' + PX(r.sg) + '" cy="' + PY(r.z) + '" r="3" fill="#2f6fdb"/>'; });
      if (stopZ != null) s += '<line x1="' + px + '" x2="' + (px + pw) + '" y1="' + PY(stopZ) + '" y2="' + PY(stopZ) + '" stroke="#c0392b" stroke-width="1.5"/><text x="' + (px + pw - 4) + '" y="' + (PY(stopZ) - 4) + '" text-anchor="end" fill="#c0392b">STOP</text>';
      s += '<text x="' + px + '" y="' + (py + ph + 16) + '" fill="#2f6fdb">— σgl (T/m²)</text><text x="' + (px + 110) + '" y="' + (py + ph + 16) + '" fill="#e8872b">— 0,2·σbt</text>';
      s += '<text x="' + px + '" y="14" fill="var(--muted)">Độ sâu z dưới đáy khối (m)</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
