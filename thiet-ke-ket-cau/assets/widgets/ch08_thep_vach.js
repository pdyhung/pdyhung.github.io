/* ch08_thep_vach.js - Tinh thep dung cho vach (dai 1 m) theo TCVN 5574:2018 va kiem tra bo tri */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var RB = { B15: 8.5, B20: 11.5, B25: 14.5, B30: 17 };
  var RS = { 'CB240-T': 210, 'CB300-T': 260, 'CB300-V': 260, 'CB400-V': 350 };
  GeoWidget.register('ch08_thep_vach', function (ui, el) {
    var st = { M: 18.66, h: 200, a: 25, bt: 'B20', thep: 'CB300-T', gb2: 0.9, d: 12, s: 200, dh: 8, sh: 200 };
    var g1 = ui.group('Nội lực và tiết diện (dải b = 1 m)');
    ui.number({ label: 'Moment M (kN·m/m)', value: st.M, min: 0, max: 300, step: 0.1, onChange: function (v) { st.M = v; calc(); } }, g1);
    ui.number({ label: 'Bề dày tường h (mm)', value: st.h, min: 120, max: 600, step: 10, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'Khoảng a từ mép đến tâm thép (mm)', value: st.a, min: 15, max: 80, step: 1, onChange: function (v) { st.a = v; calc(); } }, g1);
    ui.select({ label: 'Bê tông', value: st.bt, options: Object.keys(RB).map(function (k) { return [k, k + ' (Rb = ' + f(RB[k], 1) + ' MPa)']; }), onChange: function (v) { st.bt = v; calc(); } });
    ui.select({ label: 'Cốt thép', value: st.thep, options: Object.keys(RS).map(function (k) { return [k, k + ' (Rs = ' + RS[k] + ' MPa)']; }), onChange: function (v) { st.thep = v; calc(); } });
    ui.select({ label: 'Hệ số γb2', value: '0.9', options: [['0.9', '0,9 (như bảng tính Excel của khóa)'], ['1', '1,0']], onChange: function (v) { st.gb2 = +v; calc(); } });
    var g2 = ui.group('Bố trí thép đứng chịu uốn và thép ngang chống co ngót');
    ui.select({ label: 'Đường kính thép đứng Φ', value: '12', options: [8, 10, 12, 14, 16, 18, 20].map(function (d) { return [String(d), 'Φ' + d]; }), onChange: function (v) { st.d = +v; calc(); } });
    ui.number({ label: 'Bước thép đứng s (mm)', value: st.s, min: 50, max: 300, step: 10, onChange: function (v) { st.s = v; calc(); } }, g2);
    ui.select({ label: 'Thép ngang Φ', value: '8', options: [6, 8, 10].map(function (d) { return [String(d), 'Φ' + d]; }), onChange: function (v) { st.dh = +v; calc(); } });
    ui.number({ label: 'Bước thép ngang (mm)', value: st.sh, min: 100, max: 300, step: 10, onChange: function (v) { st.sh = v; calc(); } }, g2);
    var out = ui.readout([['h0', 'h0 = h − a'], ['am', 'αm'], ['aR', 'αR (xi_R theo vật liệu)'], ['As', 'As cần thiết'], ['mu', 'μ = As/(b·h)'], ['Asb', 'As bố trí'], ['mub', 'μ bố trí'], ['Mrd', 'Khả năng chịu moment [M]'], ['dc', 'Hệ số sử dụng M/[M]'], ['ok', 'Kết luận'], ['Ash', 'As thép ngang (mỗi lớp, cm²/m)']]);
    function calc() {
      var Rb = RB[st.bt] * st.gb2, Rs = RS[st.thep], h0 = (st.h - st.a) / 1000, M = st.M;
      var xiR = 0.8 / (1 + Rs / 200000 / 0.0035), aR = xiR * (1 - 0.5 * xiR);
      var am = M / (Rb * 1000 * h0 * h0), ok1 = am < aR, As = 0, mu = 0;
      if (ok1) { var z = 0.5 * (1 + Math.sqrt(1 - 2 * am)); As = M / (Rs * 1000 * z * h0) * 1e4; mu = As / (st.h / 10 * 100) * 100; }
      var Asb = Math.PI * st.d * st.d / 4 * 1000 / st.s / 100, mub = Asb / (st.h / 10 * 100) * 100;
      var F = Rs * 1000 * Asb * 1e-4, x = F / (Rb * 1000), Mrd = F * (h0 - x / 2);
      var Ash = Math.PI * st.dh * st.dh / 4 * 1000 / st.sh / 100;
      out('h0', f(h0 * 1000, 0) + ' mm'); out('am', f(am, 4)); out('aR', f(aR, 3));
      out('As', ok1 ? f(As, 2) + ' cm²/m' : 'αm > αR: tăng h hoặc cấp bê tông'); out('mu', ok1 ? f(mu, 3) + ' %' : '-');
      out('Asb', f(Asb, 3) + ' cm²/m (Φ' + st.d + 'a' + st.s + ')'); out('mub', f(mub, 3) + ' %');
      out('Mrd', f(Mrd, 2) + ' kN·m/m'); out('dc', f(M / Mrd, 2));
      out('ok', (ok1 && Asb >= As && !(st.d === 10 || st.d === 18) && st.d >= 12 ? 'Đạt (đúng gu của khóa: Φ12a200 trở lên)' : (ok1 && Asb >= As ? 'Đủ khả năng chịu moment nhưng nên dùng Φ12 (tránh Φ10, Φ18)' : 'Không đạt: tăng thép')));
      out('Ash', f(Ash, 2));
      draw(h0, Asb);
      st.res = { As: As, am: am, aR: aR, Asb: Asb, Mrd: Mrd, mu: mu };
    }
    function draw(h0, Asb) {
      var Wd = 460, H = 300, x0 = 40, wlen = 380, y0 = 30, hp = Math.max(30, Math.min(120, st.h * 0.4)), sc = wlen / 1000;
      var s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:360px;font:12px sans-serif" role="img" aria-label="Mặt cắt tường và bố trí thép">';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + wlen + '" height="' + hp + '" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/>';
      var n = Math.floor(1000 / st.s) + 1, i, xs, ra = Math.max(2.5, st.d * sc * 0.9), ya = y0 + st.a * 0.4;
      for (i = 0; i < n; i++) { xs = x0 + (i * st.s + (1000 - (n - 1) * st.s) / 2) * sc; s += '<circle cx="' + xs + '" cy="' + ya + '" r="' + ra + '" fill="#c0392b"/>'; }
      for (i = 0; i < n; i++) { xs = x0 + (i * st.s + (1000 - (n - 1) * st.s) / 2) * sc; s += '<circle cx="' + xs + '" cy="' + (y0 + hp - st.a * 0.4) + '" r="' + Math.max(2, ra * 0.7) + '" fill="#e8872b" opacity="0.8"/>'; }
      s += '<text x="' + x0 + '" y="' + (y0 - 8) + '" fill="var(--text)">Mặt căng (thép chịu kéo, Φ' + st.d + 'a' + st.s + ') — dải rộng 1 m</text>';
      s += '<text x="' + x0 + '" y="' + (y0 + hp + 20) + '" fill="var(--text)">Mặt đối diện: thép đứng cấu tạo (chấm cam)</text>';
      s += '<text x="' + x0 + '" y="' + (y0 + hp + 40) + '" fill="var(--muted)">Thép ngang Φ' + st.dh + 'a' + st.sh + ' (chống co ngót) đặt phía ngoài thép đứng</text>';
      s += '<text x="' + x0 + '" y="' + (y0 + hp + 70) + '" fill="var(--text)">As cần ' + f(st.res ? st.res.As : 0, 2) + ' cm²/m, bố trí ' + f(Asb, 2) + ' cm²/m</text>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
