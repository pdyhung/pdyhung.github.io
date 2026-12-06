/* ch06_as_min.js — Diện tích thép tối thiểu As,min: bảng tính Mathcad (EN 1992 9.2.1.1) so với 0,1 % TCVN, và 5φ16 tối thiểu của dầm tiết diện lớn */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img">' + inner + '</svg>'; }

  var FCK = { B20: 16, B25: 20, B30: 25, B35: 28, B40: 32, B45: 35, B50: 40 };
  var FY = { CB240: 210, CB300: 260, CB400: 350, CB500: 435 };
  GeoWidget.register('ch06_as_min', function (ui, el) {
    var st = { b: 500, h: 1000, kind: 'dam', g: 'B20', s: 'CB300', d: 16, n: 5, Am: 2 };
    var g1 = ui.group('Tiết diện');
    [['b', 'b (mm)', 100, 1500, 10], ['h', 'h (mm)', 200, 2000, 10], ['Am', 'As tính theo mô-men (cm²)', 0, 200, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g1);
    });
    ui.select({ label: 'Cấu kiện', value: st.kind, options: [['dam', 'Dầm / sàn (một lớp)'], ['cot', 'Cột (tổng thép)']], onChange: function (v) { st.kind = v; draw(); } });
    ui.select({ label: 'Bê tông', value: st.g, options: Object.keys(FCK).map(function (k) { return [k, k + ' (fck = ' + FCK[k] + ')']; }), onChange: function (v) { st.g = v; draw(); } });
    ui.select({ label: 'Thép (fyk = Rs)', value: st.s, options: Object.keys(FY).map(function (k) { return [k, k + ' (' + FY[k] + ' MPa)']; }), onChange: function (v) { st.s = v; draw(); } });
    var g2 = ui.group('Thép bố trí');
    ui.select({ label: 'Đường kính φ', value: st.d, options: [[12, 'φ12'], [14, 'φ14'], [16, 'φ16'], [18, 'φ18'], [20, 'φ20'], [22, 'φ22'], [25, 'φ25']], onChange: function (v) { st.d = +v; draw(); } });
    ui.number({ label: 'Số thanh n', value: st.n, min: 1, max: 30, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g2);
    var out = ui.readout([['fctm', 'fctm = 0,3·fck^(2/3)'], ['a1', 'As,min = 0,26·fctm/fyk·b·h'], ['a2', '0,0018·b·h'], ['a3', '0,1 % b·h (TCVN, dầm)'], ['amin', 'As,min dùng'], ['req', 'Lấy max(As mô-men, As,min)'], ['bt', 'Bố trí'], ['n', 'Số thanh tối thiểu'], ['st', 'Kết luận']]);
    function calc() {
      var fctm = 0.3 * Math.pow(FCK[st.g], 2 / 3), bh = st.b * st.h, fy = FY[st.s];
      var a1 = 0.26 * fctm / fy * bh / 100, a2 = 0.0018 * bh / 100, a3 = 0.001 * bh / 100, col = 0.009 * bh / 100;
      var amin = st.kind === 'cot' ? col : Math.max(a1, a2), ab = Math.PI * st.d * st.d / 4 / 100, req = Math.max(st.Am, amin);
      return { fctm: fctm, a1: a1, a2: a2, a3: a3, col: col, amin: amin, req: req, ab: ab, bt: st.n * ab, nmin: Math.max(2, Math.ceil(req / ab - 1e-9)) };
    }
    function draw() {
      var c = calc(), W = 460, H = 200, s = '', mx = Math.max(c.req, c.bt, c.a3, c.a1, c.a2) * 1.15 || 1, bw = 60;
      var items = [['Mô-men', st.Am, '#5b9bd5'], ['As,min', c.amin, '#f0ad4e'], ['0,1 %', c.a3, 'var(--muted)'], ['Bố trí', c.bt, c.bt >= c.req ? '#4caf50' : '#d9534f']];
      items.forEach(function (it, i) {
        var x = 40 + i * 105, hh = 130 * it[1] / mx;
        s += '<rect x="' + x + '" y="' + (160 - hh) + '" width="' + bw + '" height="' + hh + '" fill="' + it[2] + '"/>';
        s += '<text x="' + (x + bw / 2) + '" y="' + (176) + '" text-anchor="middle" fill="var(--text)">' + it[0] + '</text><text x="' + (x + bw / 2) + '" y="' + (154 - hh) + '" text-anchor="middle" fill="var(--text)">' + f(it[1], 2) + '</text>';
      });
      s += '<text x="10" y="16" fill="var(--text)">Diện tích thép (cm²)</text>';
      ui.stage.innerHTML = svg(W, H, s);
      out('fctm', f(c.fctm, 3) + ' MPa'); out('a1', f(c.a1, 2) + ' cm²'); out('a2', f(c.a2, 2) + ' cm²'); out('a3', f(c.a3, 2) + ' cm²');
      out('amin', f(c.amin, 2) + ' cm²' + (st.kind === 'cot' ? ' (0,9 % b·h, bảng tính)' : ' (max của hai giá trị đầu)'));
      out('req', f(c.req, 2) + ' cm² ' + (st.Am >= c.amin ? '(mô-men quyết định)' : '(As,min quyết định)'));
      out('bt', st.n + 'φ' + st.d + ' = ' + f(c.bt, 2) + ' cm²'); out('n', c.nmin + 'φ' + st.d);
      var msg = []; if (c.bt < c.req) msg.push('thiếu thép'); if (st.h > 700 && st.kind === 'dam') msg.push('h > 700: thêm thép cấu tạo giữa thân dầm'); out('st', msg.length ? msg.join('; ') : 'Đạt');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
