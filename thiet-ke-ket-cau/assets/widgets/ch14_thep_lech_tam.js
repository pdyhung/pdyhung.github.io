/* ch14_thep_lech_tam.js - Dai coc khu lech tam: thep lop tren (M lon), lop duoi (As,min), thep tren dam mong >= 30% */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  GeoWidget.register('ch14_thep_lech_tam', function (ui, el) {
    var st = { M: 1179, b: 1700, h: 1000, a: 50, dt: 20, st: 100, db: 16, sb: 100, bm: 0.1, Ad: 1963 };
    var g1 = ui.group('Mặt cắt đài (dải rộng b)');
    ui.number({ label: 'Moment lớp trên M (kN·m)', value: st.M, min: 0, max: 8000, step: 10, onChange: function (v) { st.M = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng dải b (mm)', value: st.b, min: 500, max: 5000, step: 50, onChange: function (v) { st.b = v; calc(); } }, g1);
    ui.number({ label: 'Chiều cao đài h (mm)', value: st.h, min: 500, max: 2000, step: 50, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'a (mm)', value: st.a, min: 30, max: 150, step: 5, onChange: function (v) { st.a = v; calc(); } }, g1);
    var g2 = ui.group('Bố trí thép (B20: Rb = 11,5; CB300-T: Rs = 260 MPa)');
    ui.select({ label: 'Lớp trên Φ', value: '20', options: [14, 16, 18, 20, 22, 25, 28].map(function (d) { return [String(d), 'Φ' + d]; }), onChange: function (v) { st.dt = +v; calc(); } });
    ui.number({ label: 'Bước lớp trên (mm)', value: st.st, min: 50, max: 300, step: 10, onChange: function (v) { st.st = v; calc(); } }, g2);
    ui.select({ label: 'Lớp dưới Φ', value: '16', options: [12, 14, 16, 18, 20].map(function (d) { return [String(d), 'Φ' + d]; }), onChange: function (v) { st.db = +v; calc(); } });
    ui.number({ label: 'Bước lớp dưới (mm)', value: st.sb, min: 50, max: 300, step: 10, onChange: function (v) { st.sb = v; calc(); } }, g2);
    ui.number({ label: 'μmin (%)', value: st.bm, min: 0.05, max: 0.3, step: 0.01, onChange: function (v) { st.bm = v; calc(); } }, g2);
    ui.number({ label: 'As lớp trên dầm móng đã bố trí (mm²)', value: st.Ad, min: 0, max: 20000, step: 50, onChange: function (v) { st.Ad = v; calc(); } }, g2);
    var out = ui.readout([['h0', 'h0 = h − a (mm)'], ['am', 'αm = M/(Rb·b·h0²)'], ['as', 'As tính toán lớp trên (mm²)'], ['bt', 'Lớp trên bố trí (mm²)'], ['kt', 'Kiểm tra lớp trên'], ['mn', 'As,min = μmin·b·h0 (mm²)'], ['bd', 'Lớp dưới bố trí (mm²)'], ['kd', 'Kiểm tra lớp dưới'], ['dm', '30% thép trên đài (mm²)'], ['kdm', 'Thép trên dầm móng']]);
    function calc() {
      var h0 = st.h - st.a, am = st.M * 1e6 / (11.5 * st.b * h0 * h0), ok = am < 0.5, As = ok ? 11.5 * st.b * h0 * (1 - Math.sqrt(1 - 2 * am)) / 260 : 0;
      var nt = Math.floor(st.b / st.st), nb = Math.floor(st.b / st.sb), At = nt * Math.PI * st.dt * st.dt / 4, Ab = nb * Math.PI * st.db * st.db / 4, mn = st.bm / 100 * st.b * h0;
      out('h0', f(h0)); out('am', f(am, 4)); out('as', ok ? f(As) : 'không giải được: tăng h');
      out('bt', nt + ' Φ' + st.dt + ' = ' + f(At)); out('kt', ok ? (At >= Math.max(As, mn) ? 'ĐẠT ✔' : 'KHÔNG ĐẠT ✘: cần ≥ ' + f(Math.max(As, mn))) : '-');
      out('mn', f(mn)); out('bd', nb + ' Φ' + st.db + ' = ' + f(Ab)); out('kd', Ab >= mn ? 'ĐẠT ✔ (≥ As,min)' : 'KHÔNG ĐẠT ✘ (< As,min)');
      out('dm', f(0.3 * At)); out('kdm', st.Ad >= 0.3 * At ? f(st.Ad) + ' ≥ 30% ✔' : f(st.Ad) + ' < 30% ✘');
      draw(nt, nb, At, Ab);
      st.res = { h0: h0, am: am, As: As, nt: nt, nb: nb, At: At, Ab: Ab, mn: mn };
    }
    function draw(nt, nb, At, Ab) {
      var Wd = 460, H = 230, bw = 320, bh = Math.min(170, 320 * st.h / st.b), x0 = 70, y0 = 20, i, s, okT = At >= 0, nn;
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:300px;font:12px sans-serif" role="img" aria-label="Mặt cắt đài với thép lớp trên và lớp dưới">';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>';
      nn = Math.min(nt, 24);
      for (i = 0; i < nn; i++) s += '<circle cx="' + (x0 + 10 + i * (bw - 20) / Math.max(nn - 1, 1)) + '" cy="' + (y0 + 10) + '" r="' + (2 + st.dt / 8) + '" fill="#2f6fdb"/>';
      nn = Math.min(nb, 24);
      for (i = 0; i < nn; i++) s += '<circle cx="' + (x0 + 10 + i * (bw - 20) / Math.max(nn - 1, 1)) + '" cy="' + (y0 + bh - 10) + '" r="' + (2 + st.db / 8) + '" fill="#e8872b"/>';
      s += '<text x="' + (x0 + bw + 8) + '" y="' + (y0 + 14) + '" fill="#2f6fdb">lớp trên: ' + nt + 'Φ' + st.dt + '</text>';
      s += '<text x="' + (x0 + bw + 8) + '" y="' + (y0 + bh - 6) + '" fill="#e8872b">lớp dưới: ' + nb + 'Φ' + st.db + '</text>';
      s += '<text x="' + (x0 + bw / 2) + '" y="' + (y0 + bh + 22) + '" text-anchor="middle" fill="var(--muted)">b = ' + f(st.b) + ' mm, h = ' + f(st.h) + ' mm (số thanh vẽ tối đa 24)</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
