/* ch03_vat_lieu.js — Khai báo vật liệu bê tông trong ETABS: Rb, Rbt, Eb, G, trọng lượng riêng */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img">' + inner + '</svg>'; }

  var G = [['B15', 8.5, 0.75, 24000], ['B20', 11.5, 0.9, 27500], ['B22,5', 13, 1, 28500], ['B25', 14.5, 1.05, 30000], ['B30', 17, 1.15, 32500], ['B35', 19.5, 1.3, 34500], ['B40', 22, 1.4, 36000], ['B45', 25, 1.5, 37500], ['B50', 27.5, 1.6, 38000], ['B55', 30, 1.7, 39000], ['B60', 33, 1.8, 39500]];
  GeoWidget.register('ch03_vat_lieu', function (ui, el) {
    var st = { g: 4, nu: 0.2, rho: 2500 };
    var sel = ui.select({ label: 'Cấp độ bền bê tông', value: String(st.g), options: G.map(function (r, i) { return [String(i), r[0]]; }), onChange: function (v) { st.g = +v; draw(); } });
    var sn = ui.slider({ label: 'Hệ số Poisson ν', min: 0.15, max: 0.25, step: 0.01, value: st.nu, decimals: 2, onInput: function (v) { st.nu = v; draw(); } });
    var sr = ui.slider({ label: 'Khối lượng riêng (mass)', min: 2300, max: 2600, step: 25, value: st.rho, decimals: 0, unit: 'kg/m³', onInput: function (v) { st.rho = v; draw(); } });
    var out = ui.readout([['rb', 'Rb (nén)'], ['rbt', 'Rbt (kéo)'], ['eb', 'E = Eb'], ['g', 'G = E / 2(1+ν)'], ['w', 'Weight per Unit Volume'], ['a', 'Hệ số giãn nở nhiệt']]);
    function calc() { var r = G[st.g]; return { rb: r[1], rbt: r[2], eb: r[3], g: r[3] / (2 * (1 + st.nu)), w: st.rho * 9.81 / 1000 }; }
    function draw() {
      var c = calc(), max = 40000, s = '';
      G.forEach(function (r, i) {
        var x = 30 + i * 46, h = r[3] / max * 220, on = i === st.g;
        s += '<rect x="' + x + '" y="' + (250 - h) + '" width="34" height="' + h + '" fill="' + (on ? 'var(--accent,#2f6fdb)' : 'var(--border)') + '"/>' +
          '<text x="' + (x + 17) + '" y="268" text-anchor="middle" fill="var(--text)">' + r[0] + '</text>';
      });
      s += '<text x="30" y="20" fill="var(--text)">Mô đun đàn hồi Eb (MPa) theo cấp độ bền: ' + G[st.g][0] + ' = ' + f(c.eb, 0) + '</text>';
      ui.stage.innerHTML = svg(560, 280, s);
      out('rb', f(c.rb, 1) + ' MPa'); out('rbt', f(c.rbt, 2) + ' MPa'); out('eb', f(c.eb, 0) + ' MPa');
      out('g', f(c.g, 2) + ' MPa'); out('w', f(c.w, 3) + ' kN/m³'); out('a', '1,0e-5 1/°C');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
