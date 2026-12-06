/* ch08_dai_tuong.js - Dai tuong rong 1 m: ap luc dat/nuoc, so do ngam-khop (tang ham) hoac ngam-tu do (ho boi), moment va luc cat */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch08_dai_tuong', function (ui, el) {
    var st = { kind: 'ham', load: 'dat', h: 2.5, gam: 18, K: 1, q: 0, hw: 1.5, gf: 1 };
    var g1 = ui.group('Sơ đồ và chiều cao tường');
    ui.select({ label: 'Sơ đồ liên kết', value: st.kind, options: [['ham', 'Tầng hầm: ngàm chân, khớp đỉnh (có sàn nắp)'], ['cx', 'Hồ bơi: ngàm chân, đỉnh tự do (công xôn)']], onChange: function (v) { st.kind = v; calc(); } });
    ui.select({ label: 'Tải tác dụng', value: st.load, options: [['dat', 'Áp lực đất'], ['nuoc', 'Áp lực nước (đầy)'], ['dn', 'Đất + nước ngầm']], onChange: function (v) { st.load = v; calc(); } });
    ui.number({ label: 'Chiều cao tường h (m)', value: st.h, min: 0.5, max: 8, step: 0.1, onChange: function (v) { st.h = v; calc(); } }, g1);
    var g2 = ui.group('Đất, nước, tải ngoài');
    ui.number({ label: 'Trọng lượng riêng đất γ (kN/m³)', value: st.gam, min: 10, max: 22, step: 0.5, onChange: function (v) { st.gam = v; calc(); } }, g2);
    ui.number({ label: 'Hệ số áp lực K (khóa dùng 1,0)', value: st.K, min: 0.1, max: 1.5, step: 0.05, onChange: function (v) { st.K = v; calc(); } }, g2);
    ui.number({ label: 'Tải mặt đất q (kN/m²)', value: st.q, min: 0, max: 50, step: 1, onChange: function (v) { st.q = v; calc(); } }, g2);
    ui.number({ label: 'Mực nước ngầm cao hơn chân tường (m)', value: st.hw, min: 0, max: 8, step: 0.1, onChange: function (v) { st.hw = v; calc(); } }, g2);
    ui.number({ label: 'Hệ số tổ hợp γf (1,0 = giá trị tiêu chuẩn)', value: st.gf, min: 1, max: 1.5, step: 0.05, onChange: function (v) { st.gf = v; calc(); } }, g2);
    var out = ui.readout([['p', 'Áp lực lớn nhất ở chân tường'], ['W', 'Hợp lực áp lực W'], ['R', 'Phản lực đỉnh R (khớp)'], ['V', 'Lực cắt chân tường V'], ['Mg', 'Moment chân tường (gối)'], ['Mn', 'Moment nhịp lớn nhất'], ['pos', 'Vị trí moment nhịp (từ đỉnh)'], ['face', 'Mặt căng ở chân tường']]);
    function pr(z) { // ap luc tai do sau z (kN/m2) tu dinh tuong
      var h = st.h, gw = 10, zw = Math.max(0, h - st.hw);
      if (st.load === 'nuoc') return gw * z;
      if (st.load === 'dat') return st.K * (st.q + st.gam * z);
      if (z <= zw) return st.K * (st.q + st.gam * z);
      return st.K * (st.q + st.gam * zw + (st.gam - gw) * (z - zw)) + gw * (z - zw);
    }
    function calc() {
      var h = st.h, n = 200, ds = h / n, i, s, c, W = 0, Mw = 0, Rn = 0, w = [], pm;
      for (i = 0; i < n; i++) { s = (i + 0.5) * ds; w.push(st.gf * pr(s)); }
      for (i = 0; i < n; i++) { s = (i + 0.5) * ds; c = h - s; W += w[i] * ds; Mw += w[i] * c * ds; Rn += w[i] * c * c * (3 * h - c) / 6 * ds; }
      var R = st.kind === 'ham' ? Rn * 3 / (h * h * h) : 0;
      var Mg = Mw - R * h, V = W - R, Ms = [], mx = -1e9, mn = 1e9, zm = 0, acc = 0, accM = 0;
      for (i = 0; i <= n; i++) {
        var z = i * ds, M = R * z, j;
        // M(z) = R z - sum w (z - s) ds, s<z
        var sm = 0; for (j = 0; j < n; j++) { var sj = (j + 0.5) * ds; if (sj < z) sm += w[j] * (z - sj) * ds; }
        M -= sm; Ms.push(M);
        if (M > mx) { mx = M; zm = z; } if (M < mn) mn = M;
      }
      var MnV = st.kind === 'ham' ? mx : 0;
      pm = w[n - 1] + (w[n - 1] - w[n - 2]) / 2;
      out('p', f(pm, 2) + ' kN/m²  (= kN/m trên dải 1 m)');
      out('W', f(W, 2) + ' kN/m');
      out('R', st.kind === 'ham' ? f(R, 2) + ' kN/m' : 'không có (đỉnh tự do)');
      out('V', f(V, 2) + ' kN/m');
      out('Mg', f(Math.abs(Mg), 2) + ' kN·m/m');
      out('Mn', st.kind === 'ham' ? f(MnV, 2) + ' kN·m/m' : 'không có (công xôn)');
      out('pos', st.kind === 'ham' ? f(zm, 2) + ' m' : '-');
      out('face', (st.load === 'nuoc' ? 'mặt trong (phía nước)' : 'mặt đất (phía ngoài)') + ' ; nhịp căng mặt đối diện');
      draw(w, Ms, Mg, R);
      st.res = { W: W, R: R, V: V, Mg: Math.abs(Mg), Mn: MnV, zm: zm, p: pm };
    }
    function draw(w, Ms, Mg, R) {
      var h = st.h, n = w.length, Wd = 460, H = 330, y0 = 30, y1 = 290, sy = (y1 - y0) / h, wx = 70, mx = 0, i;
      var pmax = Math.max.apply(null, w) || 1, sx = 90 / pmax;
      var s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img" aria-label="Tường, áp lực và biểu đồ moment">';
      s += '<rect x="' + (wx - 8) + '" y="' + y0 + '" width="8" height="' + (y1 - y0) + '" fill="var(--muted)" opacity="0.6"/>';
      s += '<rect x="' + (wx - 24) + '" y="' + y1 + '" width="40" height="8" fill="var(--muted)"/>';
      var pts = (wx) + ',' + y0 + ' ';
      for (i = 0; i < n; i++) pts += (wx + w[i] * sx) + ',' + (y0 + (i + 0.5) * h / n * sy) + ' ';
      pts += wx + ',' + y1;
      s += '<polygon points="' + pts + '" fill="#2f6fdb" opacity="0.35" stroke="#2f6fdb"/>';
      for (i = 1; i <= 4; i++) { var yy = y0 + (y1 - y0) * i / 5; var k2 = Math.min(n - 1, Math.round(n * i / 5)); s += '<line x1="' + (wx + w[k2] * sx) + '" y1="' + yy + '" x2="' + wx + '" y2="' + yy + '" stroke="#2f6fdb" opacity="0.6" marker-end="none"/>'; }
      s += '<text x="' + (wx + 4) + '" y="' + (y0 - 10) + '" fill="var(--text)">' + (st.kind === 'ham' ? 'Khớp (sàn nắp)' : 'Đầu tự do') + '</text>';
      s += '<text x="' + (wx + 6) + '" y="' + (y1 + 20) + '" fill="var(--text)">Ngàm ở dầm móng · p = ' + f(w[n - 1], 1) + '</text>';
      var ox = 300, dw = 130, mM = 1e-6;
      for (i = 0; i < Ms.length; i++) mM = Math.max(mM, Math.abs(Ms[i]));
      var sm = dw / mM;
      s += '<line x1="' + ox + '" y1="' + y0 + '" x2="' + ox + '" y2="' + y1 + '" stroke="var(--muted)"/>';
      var p2 = '';
      for (i = 0; i < Ms.length; i++) p2 += (ox + Ms[i] * sm) + ',' + (y0 + i / (Ms.length - 1) * (y1 - y0)) + ' ';
      s += '<polyline points="' + p2 + '" fill="none" stroke="#c0392b" stroke-width="2.5"/>';
      s += '<text x="' + (ox - 20) + '" y="' + (y0 - 10) + '" fill="var(--text)">Moment M (kN·m/m)</text>';
      s += '<text x="' + (ox - 20) + '" y="' + (y1 + 20) + '" fill="#c0392b">gối ' + f(Math.abs(Mg), 2) + (st.kind === 'ham' ? ' · nhịp ' + f(st.res ? st.res.Mn : 0, 2) : '') + '</text>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
