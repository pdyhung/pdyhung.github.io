/* ch17_neo_noi.js - Chieu dai neo va noi chong cot thep theo bang S1, S2 cua ban ve ky thuat Go! Phu Ly */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var CL = ['B20', 'B25', 'B30', 'B35', 'B40+'];
  var S1 = { t: { r: [46, 40, 35, 32, 30], v: [56, 48, 42, 38, 36] }, n: { r: [35, 30, 26, 24, 22], v: [42, 36, 31, 29, 27] } };
  var S2 = { t: { r: [56, 48, 42, 38, 36], v: [67, 57, 50, 46, 43] }, n: { r: [42, 36, 31, 29, 27], v: [50, 43, 38, 35, 32] } };
  var HK = { 12: [150, 30, 160, 100], 16: [240, 50, 260, 130], 20: [290, 60, 320, 160], 25: [370, 100, 400, 200], 32: [470, 130, 550, 300], 40: [0, 160, 720, 400] };
  GeoWidget.register('ch17_neo_noi', function (ui, el) {
    var st = { d: 20, kind: 'v', cls: 2, ten: 't', pct: 50, top: false, cov: 30 };
    var g = ui.group('Thanh thép và bê tông');
    ui.select({ label: 'Đường kính Ø (mm)', value: String(st.d), options: [['12', '12'], ['16', '16'], ['20', '20'], ['25', '25'], ['32', '32'], ['40', '40']], onChange: function (v) { st.d = +v; calc(); } });
    ui.select({ label: 'Loại thép', value: st.kind, options: [['v', 'Vằn CB500-V (T)'], ['r', 'Trơn CB240-T (R)']], onChange: function (v) { st.kind = v; calc(); } });
    ui.select({ label: 'Cấp bền bê tông', value: String(st.cls), options: CL.map(function (c, i) { return [String(i), c]; }), onChange: function (v) { st.cls = +v; calc(); } });
    ui.select({ label: 'Trạng thái chịu lực', value: st.ten, options: [['t', 'Chịu kéo'], ['n', 'Chịu nén']], onChange: function (v) { st.ten = v; calc(); } });
    ui.number({ label: 'Tỉ lệ thép nối trên một tiết diện (%)', value: st.pct, min: 10, max: 100, step: 5, onChange: function (v) { st.pct = v; calc(); } }, g);
    ui.number({ label: 'Lớp bảo vệ thép góc / khoảng hở (mm)', value: st.cov, min: 10, max: 100, step: 5, onChange: function (v) { st.cov = v; calc(); } }, g);
    ui.checkbox('Thép trên của sàn/dầm hoặc thép góc trên (nhân 1,4 khi kéo)', st.top, function (v) { st.top = v; calc(); }, g);
    var out = ui.readout([['la', 'Neo thẳng (bảng S1)'], ['ll', 'Nối chồng cơ sở (bảng S2)'], ['fac', 'Hệ số tỉ lệ nối (50 % vằn / 25 % trơn = 1)'], ['lf', 'Nối chồng thiết kế'], ['hk', 'Móc chuẩn A / R / B / C (mm)'], ['mm', 'Thiết kế: dài nối (mm)']]);
    function calc() {
      var base = st.kind === 'v' ? 50 : 25, ref = st.pct <= base ? 1 : 1 + 0.67 * (Math.min(st.pct, 100) - base) / (100 - base);
      if (st.ten === 'n' && st.pct > base) ref = 1 + 1.22 * (Math.min(st.pct, 100) - base) / (100 - base);
      var la = S1[st.ten][st.kind][st.cls], ll = S2[st.ten][st.kind][st.cls], extra = (st.ten === 't' && (st.top || st.cov < 2 * st.d)) ? 1.4 : 1, lf = ll * ref * extra;
      out('la', la + 'Ø = ' + f(la * st.d, 0) + ' mm'); out('ll', ll + 'Ø = ' + f(ll * st.d, 0) + ' mm'); out('fac', f(ref * extra, 2));
      out('lf', f(lf, 1) + 'Ø'); var h = HK[st.d]; out('hk', (h[0] || '–') + ' / ' + h[1] + ' / ' + h[2] + ' / ' + h[3]); out('mm', f(lf * st.d, 0) + ' mm');
      var Lm = lf * st.d, sc = 360 / Math.max(Lm * 1.5, 600), ov = Lm * sc, x1 = 20, x2 = 20 + 200;
      var s = '<svg viewBox="0 0 460 200" style="width:100%;height:auto;max-height:300px;font:12px sans-serif" role="img" aria-label="Nối chồng cốt thép">';
      s += '<line x1="20" y1="70" x2="' + (20 + 180 + ov / 2) + '" y2="70" stroke="#2f6fdb" stroke-width="6"/>';
      s += '<line x1="' + (200 - ov / 2 + 20) + '" y1="95" x2="440" y2="95" stroke="#e67e22" stroke-width="6"/>';
      s += '<line x1="' + (200 - ov / 2 + 20) + '" y1="55" x2="' + (200 - ov / 2 + 20) + '" y2="115" stroke="var(--muted)" stroke-dasharray="4"/><line x1="' + (200 + ov / 2 + 20) + '" y1="55" x2="' + (200 + ov / 2 + 20) + '" y2="115" stroke="var(--muted)" stroke-dasharray="4"/>';
      s += '<text x="30" y="150" fill="var(--text)">Chiều dài nối thiết kế ≈ ' + f(Lm, 0) + ' mm (' + f(lf, 1) + 'Ø)</text></svg>';
      ui.stage.innerHTML = s; st.res = { la: la, ll: ll, lf: lf, Lm: Lm };
    }
    calc(); el.__debug = function () { return st; };
  });
})();
