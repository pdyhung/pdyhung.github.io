/* ch10_thep_san_ham.js — Thép sàn hầm 2 lớp: bao hai tổ hợp, lớp ngoài/lớp trong theo moment, As, Φ@a, kiểm tra tối thiểu Φ12a200 */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var RB = { B15: 8.5, B20: 11.5, B25: 14.5, B30: 17 }, RS = { CB240: 210, CB300: 260, CB400: 350 };
  function design(M, h0, Rb, Rs) {
    var am = M * 1e6 / (Rb * 1000 * h0 * h0), xiR = 0.8 / (1 + Rs / 210000 / 0.0035), aR = xiR * (1 - xiR / 2);
    if (am > aR) return { am: am, aR: aR, ok: false, As: NaN };
    var xi = 1 - Math.sqrt(1 - 2 * am);
    return { am: am, aR: aR, xi: xi, ok: true, As: Rb * 1000 * xi * h0 / Rs };
  }
  function pick(As, d) {
    var ab = Math.PI * d * d / 4, s = Math.floor(1000 * ab / As / 25) * 25;
    s = Math.min(200, Math.max(s, 50));
    return { s: s, Ab: 1000 * ab / s };
  }
  GeoWidget.register('ch10_thep_san_ham', function (ui, el) {
    var st = { h: 150, c: 25, g: 'B20', s: 'CB300', dA: 14, dB: 12, a1: 18, a2: 39, b1: 14, b2: 30 };
    var g1 = ui.group('Sàn và vật liệu');
    ui.number({ label: 'Dày sàn h (mm)', value: st.h, min: 100, max: 400, step: 10, onChange: function (v) { st.h = v; draw(); } }, g1);
    ui.number({ label: 'Lớp bảo vệ c (mm)', value: st.c, min: 15, max: 60, step: 5, onChange: function (v) { st.c = v; draw(); } }, g1);
    ui.select({ label: 'Bê tông', value: st.g, options: Object.keys(RB).map(function (k) { return [k, k + ' (Rb = ' + f(RB[k], 1) + ')']; }), onChange: function (v) { st.g = v; draw(); } });
    ui.select({ label: 'Thép', value: st.s, options: Object.keys(RS).map(function (k) { return [k, k + ' (Rs = ' + RS[k] + ')']; }), onChange: function (v) { st.s = v; draw(); } });
    var g2 = ui.group('Moment mặt dưới (kN·m/m): tổ hợp 1 | tổ hợp 2');
    [['a1', 'Phương A, tổ hợp 1'], ['a2', 'Phương A, tổ hợp 2'], ['b1', 'Phương B, tổ hợp 1'], ['b2', 'Phương B, tổ hợp 2']].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: 0, max: 300, step: 0.5, onChange: function (v) { st[p[0]] = v; draw(); } }, g2);
    });
    var g3 = ui.group('Đường kính');
    ui.select({ label: 'Φ lớp ngoài', value: st.dA, options: [[10, 'Φ10'], [12, 'Φ12'], [14, 'Φ14'], [16, 'Φ16'], [18, 'Φ18']], onChange: function (v) { st.dA = +v; draw(); } });
    ui.select({ label: 'Φ lớp trong', value: st.dB, options: [[10, 'Φ10'], [12, 'Φ12'], [14, 'Φ14'], [16, 'Φ16'], [18, 'Φ18']], onChange: function (v) { st.dB = +v; draw(); } });
    var out = ui.readout([['env', 'Moment bao phương A / B'], ['out', 'Lớp ngoài (moment lớn)'], ['h0o', 'h0 lớp ngoài'], ['Aso', 'As cần / bố trí lớp ngoài'], ['inn', 'Lớp trong'], ['h0i', 'h0 lớp trong'], ['Asi', 'As cần / bố trí lớp trong'], ['min', 'Tối thiểu Φ12a200'], ['rev', 'Nếu đặt ngược (lớp lớn vào trong)'], ['st', 'Kết luận']]);
    function calc() {
      var Rb = RB[st.g], Rs = RS[st.s];
      var MA = Math.max(st.a1, st.a2), MB = Math.max(st.b1, st.b2), aBig = MA >= MB;
      var Mo = aBig ? MA : MB, Mi = aBig ? MB : MA;
      var ho = st.h - st.c - st.dA / 2, hi = st.h - st.c - st.dA - st.dB / 2;
      var o = design(Mo, ho, Rb, Rs), i = design(Mi, hi, Rb, Rs);
      var po = o.ok ? pick(o.As, st.dA) : null, pi = i.ok ? pick(i.As, st.dB) : null;
      var minAs = Math.PI * 144 / 4 * 5, hrev = st.h - st.c - st.dA - st.dB / 2;
      var r = design(Mo, hrev, Rb, Rs);
      return { MA: MA, MB: MB, aBig: aBig, Mo: Mo, Mi: Mi, ho: ho, hi: hi, o: o, i: i, po: po, pi: pi, minAs: minAs, rev: r };
    }
    function draw() {
      var c = calc(), s = '', t = 150, sc = 1.1, x0 = 40, w = 420;
      s += '<rect x="' + x0 + '" y="40" width="' + w + '" height="' + (t * sc) + '" fill="var(--surface,#eee)" fill-opacity="0.5" stroke="var(--text)" stroke-width="2"/>';
      var yb = 40 + t * sc, yo = yb - (st.c + st.dA / 2) * sc, yi = yb - (st.c + st.dA + st.dB / 2) * sc;
      s += '<line x1="' + (x0 + 8) + '" y1="' + yo + '" x2="' + (x0 + w - 8) + '" y2="' + yo + '" stroke="#e07b00" stroke-width="' + (st.dA * sc / 2 + 1) + '"/>';
      s += '<line x1="' + (x0 + 8) + '" y1="' + yi + '" x2="' + (x0 + w - 8) + '" y2="' + yi + '" stroke="#2f6fdb" stroke-width="' + (st.dB * sc / 2 + 1) + '"/>';
      s += '<text x="' + (x0 + w + 8) + '" y="' + (yo + 4) + '" fill="#e07b00">lớp ngoài Φ' + st.dA + ' (phương ' + (c.aBig ? 'A' : 'B') + ')</text>';
      s += '<text x="' + (x0 + w + 8) + '" y="' + (yi - 6) + '" fill="#2f6fdb">lớp trong Φ' + st.dB + '</text>';
      s += '<text x="' + x0 + '" y="28" fill="var(--text)">Mặt cắt mặt dưới sàn, h = ' + st.h + ' mm</text>';
      ui.stage.innerHTML = '<svg viewBox="0 0 640 230" style="width:100%;height:auto;max-height:300px;font:12px sans-serif" role="img" aria-label="Hai lớp thép sàn hầm">' + s + '</svg>';
      out('env', f(c.MA, 1) + ' / ' + f(c.MB, 1) + ' kN·m/m');
      out('out', 'phương ' + (c.aBig ? 'A' : 'B') + ', M = ' + f(c.Mo, 1)); out('h0o', f(c.ho, 1) + ' mm');
      out('Aso', c.o.ok ? f(c.o.As / 100, 2) + ' cm²/m → Φ' + st.dA + 'a' + c.po.s + ' = ' + f(c.po.Ab / 100, 2) + ' cm²/m' : 'αm > αR: tăng h');
      out('inn', 'phương ' + (c.aBig ? 'B' : 'A') + ', M = ' + f(c.Mi, 1)); out('h0i', f(c.hi, 1) + ' mm');
      out('Asi', c.i.ok ? f(c.i.As / 100, 2) + ' cm²/m → Φ' + st.dB + 'a' + c.pi.s + ' = ' + f(c.pi.Ab / 100, 2) + ' cm²/m' : 'αm > αR: tăng h');
      out('min', f(c.minAs / 100, 2) + ' cm²/m (Φ12a200 = 5,65)');
      out('rev', c.rev.ok ? 'cần ' + f(c.rev.As / 100, 2) + ' cm²/m (thêm ' + f((c.rev.As - c.o.As) / 100, 2) + ')' : 'không đủ');
      var msg = []; if (!c.o.ok || !c.i.ok) msg.push('tăng chiều dày'); else { if (c.o.As < c.minAs) msg.push('lớp ngoài: lấy tối thiểu Φ12a200'); if (c.i.As < c.minAs) msg.push('lớp trong: lấy tối thiểu Φ12a200'); }
      out('st', msg.length ? msg.join('; ') : 'As tính được ≥ tối thiểu');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
