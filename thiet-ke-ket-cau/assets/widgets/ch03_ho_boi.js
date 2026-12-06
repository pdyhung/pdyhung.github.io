/* ch03_ho_boi.js — Áp lực nước hồ bơi p = γw·h, so với hoạt tải người; hệ số giảm độ cứng vách */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:420px;font:12px sans-serif" role="img">' + inner + '</svg>'; }

  GeoWidget.register('ch03_ho_boi', function (ui, el) {
    var st = { h: 1.1, gw: 10, person: 2, mod: 0.1, t: 150 };
    ui.slider({ label: 'Chiều cao nước h', min: 0.3, max: 2.5, step: 0.05, value: st.h, decimals: 2, unit: 'm', onInput: function (v) { st.h = v; draw(); } });
    ui.slider({ label: 'Hoạt tải người', min: 1, max: 5, step: 0.5, value: st.person, decimals: 1, unit: 'kN/m²', onInput: function (v) { st.person = v; draw(); } });
    ui.slider({ label: 'Hệ số Stiffness Modifier vách', min: 0.05, max: 1, step: 0.05, value: st.mod, decimals: 2, onInput: function (v) { st.mod = v; draw(); } });
    var out = ui.readout([['p', 'Áp lực nước đáy p = γw·h'], ['use', 'Hoạt tải lấy vào bộ tải'], ['R', 'Hợp lực lên 1 m vách γw·h²/2'], ['y', 'Điểm đặt từ đáy h/3'], ['m', 'Độ cứng vách còn lại']]);
    function calc() { var p = st.gw * st.h; return { p: p, use: Math.max(p, st.person), R: st.gw * st.h * st.h / 2, y: st.h / 3 }; }
    function draw() {
      var c = calc(), hp = st.h * 110, s = '', yb = 300;
      s += '<rect x="100" y="' + (yb - hp) + '" width="240" height="' + hp + '" fill="var(--accent,#2f6fdb)" fill-opacity="0.25"/>' +
        '<rect x="88" y="' + (yb - 2.6 * 110) + '" width="12" height="' + (2.6 * 110) + '" fill="var(--text)"/>' +
        '<rect x="340" y="' + (yb - 2.6 * 110) + '" width="12" height="' + (2.6 * 110) + '" fill="var(--text)"/>' +
        '<rect x="88" y="' + yb + '" width="264" height="12" fill="var(--text)"/>';
      var w = c.p / 20 * 100;
      s += '<polygon points="100,' + (yb - hp) + ' ' + (100 + w) + ',' + yb + ' 100,' + yb + '" fill="none" stroke="var(--text)" stroke-dasharray="4 3"/>' +
        '<text x="' + (110 + w) + '" y="' + (yb - 6) + '" fill="var(--text)">p = ' + f(c.p, 1) + ' kN/m²</text>' +
        '<text x="110" y="' + (yb - hp - 8) + '" fill="var(--text)">h = ' + f(st.h, 2) + ' m</text>' +
        '<text x="12" y="18" fill="var(--text)">Mặt cắt vách hồ bơi: áp lực nước dạng tam giác</text>';
      ui.stage.innerHTML = svg(420, 330, s);
      out('p', f(c.p, 2) + ' kN/m²'); out('use', f(c.use, 2) + ' kN/m² (' + (c.p >= st.person ? 'nước' : 'người') + ')');
      out('R', f(c.R, 2) + ' kN/m'); out('y', f(c.y, 2) + ' m'); out('m', f(st.mod * 100, 0) + ' % so với nguyên');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
