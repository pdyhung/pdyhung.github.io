/* ch10_ap_luc_nuoc.js — Áp lực nước đẩy nổi lên sàn hầm, tổ hợp 1.2DL+1.2LL và 0.9DL+1.2P(nước), hệ số an toàn chống nổi */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto;max-height:360px;font:12px sans-serif" role="img" aria-label="Sàn hầm chịu áp lực nước đẩy lên">' + inner + '</svg>'; }
  GeoWidget.register('ch10_ap_luc_nuoc', function (ui, el) {
    var st = { hw: 2.5, gw: 10, h: 150, sdl: 2, ll: 5, gt: 0, kdl: 0.9, kw: 1.2, car: false, fin: false };
    var g1 = ui.group('Nước và sàn');
    [['hw', 'Cột nước hw trên đáy sàn (m)', 0, 8, 0.1], ['gw', 'γw (kN/m³)', 9.5, 10.5, 0.1], ['h', 'Dày sàn h (mm)', 100, 400, 10]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g1);
    });
    var g2 = ui.group('Tải đè lên sàn');
    [['sdl', 'Hoàn thiện SDL (kN/m²)', 0, 6, 0.1], ['ll', 'Hoạt tải xe LL (kN/m²)', 0, 10, 0.5], ['gt', 'Tải thường xuyên của công trình phía trên (kN/m²)', 0, 200, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g2);
    });
    var g3 = ui.group('Hệ số tổ hợp nguy hiểm (kỹ sư tự chọn)');
    ui.number({ label: 'Hệ số tĩnh tải (0,9 hoặc 1,1)', value: st.kdl, min: 0.8, max: 1.2, step: 0.1, onChange: function (v) { st.kdl = v; draw(); } }, g3);
    ui.number({ label: 'Hệ số áp lực nước', value: st.kw, min: 1, max: 1.5, step: 0.1, onChange: function (v) { st.kw = v; draw(); } }, g3);
    ui.checkbox('Có xe đậu (kể hoạt tải) khi xét nổi', st.car, function (v) { st.car = v; draw(); }, g3);
    ui.checkbox('Đã hoàn thiện mặt sàn (kể SDL) khi xét nổi', st.fin, function (v) { st.fin = v; draw(); }, g3);
    var out = ui.readout([['pn', 'Áp lực nước p = γw·hw'], ['sw', 'Trọng lượng bản thân sàn'], ['c1', 'Tổ hợp 1: 1,2DL + 1,2LL'], ['c2', 'Tổ hợp 2: kDL·g + kw·p (âm = hướng lên)'], ['K', 'Hệ số chống nổi K = tải đè / p'], ['hmin', 'Chiều dày BT tự chống nổi (chỉ sàn)'], ['st', 'Kết luận']]);
    function calc() {
      var pn = st.gw * st.hw, sw = 25 * st.h / 1000;
      var c1 = 1.2 * (sw + st.sdl) + 1.2 * st.ll;
      var c2 = st.kdl * sw - st.kw * pn;
      var G = sw + (st.fin ? st.sdl : 0) + (st.car ? st.ll : 0) + st.gt;
      return { pn: pn, sw: sw, c1: c1, c2: c2, G: G, K: pn > 0 ? G / pn : Infinity, hmin: pn / 25 * 1000 };
    }
    function arrow(x, y1, y2, col) {
      var d = y2 > y1 ? 1 : -1;
      return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - 6 * d) + '" stroke="' + col + '" stroke-width="2"/><polygon points="' + (x - 4) + ',' + (y2 - 7 * d) + ' ' + (x + 4) + ',' + (y2 - 7 * d) + ' ' + x + ',' + y2 + '" fill="' + col + '"/>';
    }
    function draw() {
      var c = calc(), s = '', sy = 150, hpx = 14, wl = Math.min(140, st.hw * 28);
      s += '<rect x="30" y="' + (sy + hpx) + '" width="540" height="70" fill="#8a6d3b" fill-opacity="0.18"/>';
      s += '<rect x="30" y="' + (sy + hpx - 0) + '" width="540" height="' + Math.min(70, 0) + '" fill="none"/>';
      s += '<rect x="60" y="' + sy + '" width="480" height="' + hpx + '" fill="var(--muted)" stroke="var(--text)" stroke-width="1.5"/>';
      [120, 300, 480].forEach(function (x) { s += '<rect x="' + (x - 7) + '" y="40" width="14" height="' + (sy - 40) + '" fill="var(--muted)" stroke="var(--text)"/>'; });
      s += '<line x1="30" y1="' + (sy + hpx - wl) + '" x2="60" y2="' + (sy + hpx - wl) + '" stroke="#2f6fdb" stroke-width="2" stroke-dasharray="5 3"/>';
      s += '<text x="32" y="' + (sy + hpx - wl - 4) + '" fill="#2f6fdb">MNN</text>';
      var upL = Math.min(70, 8 + c.pn * 2), dnL = Math.min(70, 6 + (c.G) * 1.2);
      for (var i = 0; i < 9; i++) { var x = 80 + i * 55; s += arrow(x, sy + hpx + upL + 8, sy + hpx + 8, '#2f6fdb'); if (c.G > 0) s += arrow(x + 27, sy - dnL, sy - 2, 'var(--text)'); }
      s += '<text x="70" y="' + (sy + hpx + upL + 24) + '" fill="#2f6fdb">p = ' + f(c.pn, 1) + ' kN/m² (đẩy lên)</text>';
      s += '<text x="70" y="22" fill="var(--text)">Tải đè (xét nổi) = ' + f(c.G, 2) + ' kN/m²</text>';
      s += '<text x="400" y="' + (sy + hpx + upL + 24) + '" fill="var(--muted)">cột là gối</text>';
      ui.stage.innerHTML = svg(600, 290, s);
      out('pn', f(c.pn, 2) + ' kN/m²'); out('sw', f(c.sw, 2) + ' kN/m²');
      out('c1', f(c.c1, 2) + ' kN/m² (xuống)');
      out('c2', f(c.c2, 2) + ' kN/m² (' + (c.c2 < 0 ? 'hướng lên' : 'hướng xuống') + ')');
      out('K', f(c.K, 2)); out('hmin', f(c.hmin, 0) + ' mm (so với h = ' + st.h + ')');
      out('st', c.K < 1 ? 'K < 1: nước đẩy nổi, sàn phải neo vào cột/móng' : (c.K < 1.05 ? 'K gần 1: thiếu dự trữ (thường cần K ≥ 1,05–1,1)' : 'Đạt chống nổi'));
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
