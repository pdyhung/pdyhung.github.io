/* ch03_so_bo_tiet_dien.js — Sơ bộ cột Ac = k·N/Rb (N = Ad·n·q), dầm hd = L/12, sàn */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img">' + inner + '</svg>'; }

  var RB = { B15: 8.5, B20: 11.5, B25: 14.5, B30: 17, B35: 19.5, B40: 22 };
  GeoWidget.register('ch03_so_bo_tiet_dien', function (ui, el) {
    var st = { a1: 4, a2: 4, b1: 5.5, b2: 5.5, n: 7, q: 15, g: 'B20', k: 1, b: 200 };
    var g1 = ui.group('Nhịp quanh cột (m)');
    [['a1', 'Nhịp X bên trái'], ['a2', 'Nhịp X bên phải'], ['b1', 'Nhịp Y bên dưới'], ['b2', 'Nhịp Y bên trên']].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: 0, max: 12, step: 0.1, onChange: function (v) { st[p[0]] = v; draw(); } }, g1);
    });
    var g2 = ui.group('Tải và vật liệu');
    ui.number({ label: 'Số tầng quy đổi n', value: st.n, min: 1, max: 30, step: 1, onChange: function (v) { st.n = v; draw(); } }, g2);
    ui.number({ label: 'q (kN/m²)', value: st.q, min: 5, max: 25, step: 0.5, onChange: function (v) { st.q = v; draw(); } }, g2);
    ui.number({ label: 'Hệ số k', value: st.k, min: 1, max: 2, step: 0.1, onChange: function (v) { st.k = v; draw(); } }, g2);
    ui.number({ label: 'Bề rộng b (mm)', value: st.b, min: 150, max: 600, step: 10, onChange: function (v) { st.b = v; draw(); } }, g2);
    ui.select({ label: 'Bê tông', value: st.g, options: Object.keys(RB).map(function (k) { return [k, k + ' (Rb = ' + f(RB[k], 1) + ' MPa)']; }), onChange: function (v) { st.g = v; draw(); } });
    var out = ui.readout([['ad', 'Ad = (a1+a2)/2 · (b1+b2)/2'], ['N', 'N = Ad·n·q'], ['ac', 'Ac = k·N/Rb'], ['h', 'h = Ac/b'], ['bm', 'Dầm nhịp X: L/12'], ['bn', 'Dầm nhịp Y: L/12']]);
    function calc() {
      var ad = (st.a1 + st.a2) / 2 * (st.b1 + st.b2) / 2, N = ad * st.n * st.q, ac = st.k * N * 1000 / RB[st.g];
      return { ad: ad, N: N, ac: ac, h: ac / st.b, hx: Math.max(st.a1, st.a2) * 1000 / 12, hy: Math.max(st.b1, st.b2) * 1000 / 12 };
    }
    function draw() {
      var c = calc(), tot = 24, sc = 20, ox = 160, oy = 200, s = '';
      var xs = [-st.a1, 0, st.a2], ys = [-st.b2, 0, st.b1];
      xs.forEach(function (x) { s += '<line x1="' + (ox + x * sc) + '" y1="' + (oy - ys[0] * sc) + '" x2="' + (ox + x * sc) + '" y2="' + (oy - ys[2] * sc) + '" stroke="var(--muted)" stroke-dasharray="4 3"/>'; });
      ys.forEach(function (y) { s += '<line x1="' + (ox + xs[0] * sc) + '" y1="' + (oy - y * sc) + '" x2="' + (ox + xs[2] * sc) + '" y2="' + (oy - y * sc) + '" stroke="var(--muted)" stroke-dasharray="4 3"/>'; });
      s += '<rect x="' + (ox - st.a1 / 2 * sc) + '" y="' + (oy - st.b1 / 2 * sc) + '" width="' + ((st.a1 + st.a2) / 2 * sc) + '" height="' + ((st.b1 + st.b2) / 2 * sc) + '" fill="var(--accent,#2f6fdb)" fill-opacity="0.25" stroke="var(--accent,#2f6fdb)"/>';
      s += '<rect x="' + (ox - 5) + '" y="' + (oy - 5) + '" width="10" height="10" fill="var(--text)"/>';
      s += '<text x="' + (ox + 10) + '" y="' + (oy - 10) + '" fill="var(--text)">cột, Ad = ' + f(c.ad, 1) + ' m²</text>';
      s += '<text x="12" y="18" fill="var(--text)">Mặt bằng: vùng tô là diện tích truyền tải của cột</text>';
      ui.stage.innerHTML = svg(420, 400, s);
      out('ad', f(c.ad, 2) + ' m²'); out('N', f(c.N, 0) + ' kN'); out('ac', f(c.ac, 0) + ' mm²');
      out('h', f(c.h, 0) + ' mm (b = ' + f(st.b, 0) + ')'); out('bm', f(c.hx, 0) + ' mm'); out('bn', f(c.hy, 0) + ' mm');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
