/* ch03_luoi_tang.js — Story Data: chiều cao tầng, cao độ, chiều cao nhà và chuyển vị đỉnh cho phép */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img">' + inner + '</svg>'; }

  GeoWidget.register('ch03_luoi_tang', function (ui, el) {
    var names = ['Tang Ham', 'T1', 'T2', 'T3', 'HB', 'ST', 'Mai 1', 'Mai 2'];
    var st = { h: [1, 2.5, 2.8, 2.9, 2.5, 1.7, 2.8, 2.1] };
    var grp = ui.group('Chiều cao tầng (m)');
    names.forEach(function (n, i) {
      ui.number({ label: n, value: st.h[i], min: 0.3, max: 6, step: 0.1, onChange: function (v) { st.h[i] = v; draw(); } }, grp);
    });
    var out = ui.readout([['top', 'Cao độ đỉnh Mai 2'], ['ground', 'Cao độ mặt đất (T1)'], ['H', 'H trên mặt đất'], ['lim', 'Δmax = H/500'], ['all', 'Tổng kể cả 1 m hầm ảo']]);
    function elev() { var e = [], z = 0; st.h.forEach(function (h) { z += h; e.push(z); }); return e; }
    function draw() {
      var e = elev(), top = e[e.length - 1], gz = e[1], sc = 330 / top, s = '';
      s += '<line x1="40" y1="' + (360 - 0) + '" x2="520" y2="360" stroke="var(--muted)"/><text x="46" y="376" fill="var(--text)">BASE 0,00</text>';
      for (var i = 0; i < e.length; i++) {
        var y0 = 360 - (i ? e[i - 1] : 0) * sc, y1 = 360 - e[i] * sc;
        s += '<rect x="150" y="' + y1 + '" width="150" height="' + (y0 - y1) + '" fill="' + (i === 0 ? 'var(--border)' : 'none') + '" stroke="var(--text)"/>' +
          '<text x="225" y="' + ((y0 + y1) / 2 + 4) + '" text-anchor="middle" fill="var(--text)">' + names[i] + ' (' + f(st.h[i], 1) + ')</text>' +
          '<text x="310" y="' + (y1 + 4) + '" fill="var(--muted)">+' + f(e[i], 2) + '</text>';
      }
      var yg = 360 - gz * sc;
      s += '<line x1="60" y1="' + yg + '" x2="140" y2="' + yg + '" stroke="var(--accent,#2f6fdb)" stroke-width="2"/><text x="40" y="' + (yg - 6) + '" fill="var(--text)">mặt đất</text>' +
        '<text x="400" y="30" fill="var(--text)">Tầng Base ở đáy hầm; 1 m đầu là hầm ảo</text>';
      ui.stage.innerHTML = svg(560, 390, s);
      var H = top - gz;
      out('top', f(top, 2) + ' m'); out('ground', f(gz, 2) + ' m'); out('H', f(H, 2) + ' m'); out('lim', f(H * 1000 / 500, 1) + ' mm'); out('all', f(top, 2) + ' m (không hầm ảo: ' + f(top - st.h[0], 2) + ' m)');
    }
    draw();
    el.__debug = function () { return { st: st, e: elev() }; };
  });
})();
