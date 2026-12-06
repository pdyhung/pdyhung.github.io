/* ch13_ban_mong.js - Dai 1 m ban canh mong bang (console tu mep dam mong): M = q.a^2/2, As, kiem tra As,min va bo tri thep */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); };
  var BT = { B20: 11.5, B25: 14.5, B30: 17 }, TH = { CB300: 260, CB400: 350 };
  GeoWidget.register('ch13_ban_mong', function (ui, el) {
    var st = { B: 1.7, bd: 0.4, h: 400, a: 50, q: 151.4, bt: 'B20', th: 'CB300', d: 12, s: 200 };
    var g1 = ui.group('Kích thước');
    ui.number({ label: 'Bề rộng móng B (m)', value: st.B, min: 0.6, max: 6, step: 0.05, onChange: function (v) { st.B = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng dầm móng b_d (m)', value: st.bd, min: 0.2, max: 1, step: 0.05, onChange: function (v) { st.bd = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dày bản tại mép dầm h (mm)', value: st.h, min: 200, max: 800, step: 10, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'Lớp bảo vệ đến trọng tâm thép a (mm)', value: st.a, min: 30, max: 100, step: 5, onChange: function (v) { st.a = v; calc(); } }, g1);
    var g2 = ui.group('Tải và vật liệu');
    ui.number({ label: 'Áp lực đất ULS (kPa, không kể trọng lượng bản)', value: st.q, min: 0, max: 600, step: 1, onChange: function (v) { st.q = v; calc(); } }, g2);
    ui.select({ label: 'Bê tông', value: st.bt, options: [['B20', 'B20 (Rb = 11,5 MPa)'], ['B25', 'B25 (Rb = 14,5 MPa)'], ['B30', 'B30 (Rb = 17 MPa)']], onChange: function (v) { st.bt = v; calc(); } });
    ui.select({ label: 'Thép', value: st.th, options: [['CB300', 'CB300-T (Rs = 260 MPa)'], ['CB400', 'CB400-V (Rs = 350 MPa)']], onChange: function (v) { st.th = v; calc(); } });
    var g3 = ui.group('Thép bố trí lớp dưới (vuông góc dầm)');
    ui.number({ label: 'Đường kính Φ (mm)', value: st.d, min: 8, max: 32, step: 2, onChange: function (v) { st.d = v; calc(); } }, g3);
    ui.number({ label: 'Khoảng cách @ (mm)', value: st.s, min: 50, max: 400, step: 10, onChange: function (v) { st.s = v; calc(); } }, g3);
    var out = ui.readout([['a', 'Chiều dài console c = (B − b_d)/2 (m)'], ['M', 'Moment M = q·c²/2 trên dải 1 m (kN·m/m)'], ['h0', 'h0 = h − a (mm); α_m; ξ'], ['As', 'As cần thiết; As,min = 0,1%·b·h (mm²/m)'], ['Ab', 'As bố trí (mm²/m); hàm lượng μ'], ['chk', 'Kết luận']]);
    function calc() {
      var c = (st.B - st.bd) / 2, M = st.q * c * c / 2, h0 = st.h - st.a, Rb = BT[st.bt], Rs = TH[st.th];
      var am = M * 1e6 / (Rb * 1000 * h0 * h0), msg = '', As = 0, xi = 0;
      if (am >= 0.5) { msg = 'α_m ≥ 0,5: tiết diện quá nhỏ, tăng chiều dày bản'; xi = NaN; As = NaN; } else { xi = 1 - Math.sqrt(1 - 2 * am); As = Rb * 1000 * h0 * xi / Rs; }
      var Amin = 0.001 * 1000 * st.h, Ab = 1000 / st.s * Math.PI * st.d * st.d / 4, need = Math.max(As || 0, Amin);
      out('a', f(c, 3));
      out('M', f(M, 2));
      out('h0', f(h0, 0) + ' mm; ' + f(am, 4) + '; ' + (isNaN(xi) ? '–' : f(xi, 4)));
      out('As', (isNaN(As) ? '–' : f(As, 0)) + '; ' + f(Amin, 0) + (As < Amin ? ' (As,min khống chế)' : ''));
      out('Ab', f(Ab, 0) + ';  μ = ' + f(Ab / (1000 * h0) * 100, 3) + ' %');
      out('chk', msg || (Ab >= need ? 'ĐẠT: Φ' + st.d + 'a' + st.s + ' ≥ ' + f(need, 0) + ' mm²/m' : 'CHƯA ĐẠT: giảm khoảng cách hoặc tăng Φ (cần ≥ ' + f(need, 0) + ' mm²/m)'));
      draw(c, M);
      st.res = { c: c, M: M, h0: h0, am: am, As: As, Amin: Amin, Ab: Ab, ok: Ab >= need && !isNaN(As) };
    }
    function draw(c, M) {
      var W = 520, H = 300, sx = 440 / Math.max(st.B, 0.5), x0 = 40, Bw = st.B * sx, bd = st.bd * sx, hh = Math.max(st.h / 1000 * sx, 14), y1 = 120, i, s;
      s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:320px;font:11px sans-serif" role="img" aria-label="Mặt cắt ngang móng băng và dải console 1 m">';
      s += '<defs><marker id="ar13b" markerWidth="7" markerHeight="7" refX="3.5" refY="1" orient="auto"><path d="M0,7 L3.5,0 L7,7z" fill="#2e9b57"/></marker></defs>';
      var xm = x0 + Bw / 2, dh = 90;
      s += '<rect x="' + (xm - bd / 2) + '" y="' + (y1 - dh) + '" width="' + bd + '" height="' + dh + '" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>';
      s += '<rect x="' + x0 + '" y="' + y1 + '" width="' + Bw + '" height="' + hh + '" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>';
      s += '<text x="' + xm + '" y="' + (y1 - dh / 2 + 4) + '" text-anchor="middle" fill="var(--muted)">dầm móng</text>';
      var ys = y1 + hh - st.a / 1000 * sx;
      s += '<line x1="' + (x0 + 6) + '" y1="' + ys + '" x2="' + (x0 + Bw - 6) + '" y2="' + ys + '" stroke="#c0392b" stroke-width="3"/>';
      var n = 8;
      for (i = 0; i < n; i++) { var ax = x0 + (i + 0.5) * Bw / n; s += '<line x1="' + ax + '" y1="' + (y1 + hh + 38) + '" x2="' + ax + '" y2="' + (y1 + hh + 2) + '" stroke="#2e9b57" stroke-width="1.6" marker-end="url(#ar13b)"/>'; }
      s += '<text x="' + xm + '" y="' + (y1 + hh + 52) + '" text-anchor="middle" fill="#2e9b57">q = ' + f(st.q, 1) + ' kPa (đất đẩy lên)</text>';
      /* kích thước */
      s += '<line x1="' + x0 + '" y1="' + (y1 + hh + 70) + '" x2="' + (xm - bd / 2) + '" y2="' + (y1 + hh + 70) + '" stroke="var(--muted)"/><text x="' + (x0 + (Bw - bd) / 4) + '" y="' + (y1 + hh + 84) + '" text-anchor="middle" fill="var(--text)">c = ' + f(c, 2) + ' m</text>';
      s += '<line x1="' + (xm + bd / 2) + '" y1="' + (y1 + hh + 70) + '" x2="' + (x0 + Bw) + '" y2="' + (y1 + hh + 70) + '" stroke="var(--muted)"/><text x="' + (xm + bd / 2 + (Bw - bd) / 4) + '" y="' + (y1 + hh + 84) + '" text-anchor="middle" fill="var(--text)">c = ' + f(c, 2) + ' m</text>';
      s += '<text x="' + x0 + '" y="16" fill="var(--muted)">Mặt cắt ngang: lấy dải 1 m dọc theo móng, ngàm tại mép dầm</text>';
      s += '<text x="' + x0 + '" y="34" fill="var(--text)">M = ' + f(M, 2) + ' kN·m/m  →  thép dưới Φ' + st.d + 'a' + st.s + '</text>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
