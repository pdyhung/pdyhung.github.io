/* ch04_duong_net.js — Bài 5: Line Weight, Line Pattern (nét đứt, nét trục) và Object Styles trên mặt bằng. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function box(ui) { var d = document.createElement('div'); d.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(d); return d; }

  GeoWidget.register('ch04_duong_net', function (ui, el) {
    var st = { wCut: 0.5, wProj: 0.25, wHid: 0.13, wGrid: 0.13, dash: 3, space: 1.5, dot: 0.5, sc: 100, L: 4.2 };
    var g = ui.group('Line Weight (mm trên giấy)');
    [['wCut', 'Nét cắt (Cut)'], ['wProj', 'Nét hình chiếu (Projection)'], ['wHid', 'Hidden Line của dầm'], ['wGrid', 'Lưới trục']].forEach(function (p) { ui.number({ label: p[1], value: st[p[0]], min: 0.05, max: 1.5, step: 0.01, onChange: function (v) { st[p[0]] = v; draw(); } }, g); });
    var g2 = ui.group('Line Pattern (mm trên giấy)');
    [['dash', 'Dash (nét)'], ['space', 'Space (hở)'], ['dot', 'Dot (chấm của nét trục)']].forEach(function (p) { ui.number({ label: p[1], value: st[p[0]], min: 0.2, max: 12, step: 0.1, onChange: function (v) { st[p[0]] = v; draw(); } }, g2); });
    var g3 = ui.group('Bản vẽ');
    ui.number({ label: 'Tỉ lệ 1 : n', value: st.sc, min: 50, max: 500, step: 10, onChange: function (v) { st.sc = v; draw(); } }, g3);
    ui.number({ label: 'Dầm dài L (m)', value: st.L, min: 1, max: 9, step: 0.1, onChange: function (v) { st.L = v; draw(); } }, g3);
    var out = ui.readout([['len', 'Dầm trên giấy (mm)'], ['cyc', 'Chu kỳ nét đứt (mm)'], ['n', 'Số nét đứt đủ chu kỳ trên dầm'], ['cyc2', 'Chu kỳ nét trục (mm)'], ['r', 'Nét cắt dày gấp nét hình chiếu']]);
    var root = box(ui);
    function draw() {
      var lenmm = st.L * 1000 / st.sc, W = 560, pm = Math.min(7, 400 / lenmm), x0 = 90, s = '';
      var Lp = lenmm * pm, y = 50, cyc = st.dash + st.space, cyc2 = st.dash + st.space + st.dot + st.space;
      var D = function (a) { return a.map(function (v) { return fm(v * pm, 2).replace(',', '.'); }).join(' '); };
      /* cột bị cắt (2 đầu) */
      [x0, x0 + Lp].forEach(function (x) {
        var w = Math.max(26, 220 / st.sc * pm);
        s += '<rect x="' + (x - w / 2) + '" y="' + (y - w / 2) + '" width="' + w + '" height="' + w + '" style="fill:var(--surface);stroke:var(--text)" stroke-width="' + st.wCut * pm + '"/>';
      });
      /* dầm: hai cạnh hidden line */
      var bw = 20;
      [-1, 1].forEach(function (sg) {
        s += '<line x1="' + (x0 + 10) + '" y1="' + (y + sg * bw / 2) + '" x2="' + (x0 + Lp - 10) + '" y2="' + (y + sg * bw / 2) + '" style="stroke:var(--text)" stroke-width="' + st.wHid * pm + '" stroke-dasharray="' + D([st.dash, st.space]) + '"/>';
      });
      s += '<text x="' + (x0 + Lp / 2) + '" y="' + (y + 34) + '" text-anchor="middle" font-size="12" style="fill:var(--muted)">Structural Framing ▸ Hidden Line</text>';
      /* lưới trục: nét trục */
      s += '<line x1="' + (x0 - 40) + '" y1="' + (y + 74) + '" x2="' + (x0 + Lp + 40) + '" y2="' + (y + 74) + '" style="stroke:#1c7ed6" stroke-width="' + st.wGrid * pm + '" stroke-dasharray="' + D([st.dash, st.space, st.dot, st.space]) + '"/>';
      s += '<text x="' + (x0 + Lp / 2) + '" y="' + (y + 94) + '" text-anchor="middle" font-size="12" style="fill:var(--muted)">Grid ▸ nét trục (dash – space – dot – space)</text>';
      /* mẫu độ dày */
      var ys = y + 124;
      [['Cut', st.wCut], ['Projection', st.wProj], ['Hidden', st.wHid]].forEach(function (p, i) {
        s += '<line x1="' + (x0 - 40) + '" y1="' + (ys + i * 22) + '" x2="' + (x0 + 80) + '" y2="' + (ys + i * 22) + '" style="stroke:var(--text)" stroke-width="' + p[1] * pm + '"/><text x="' + (x0 + 92) + '" y="' + (ys + i * 22 + 4) + '" font-size="12" style="fill:var(--text)">' + p[0] + ' ' + fm(p[1], 2) + ' mm</text>';
      });
      root.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + (ys + 66) + '" style="width:100%;max-width:' + W + 'px;height:auto;display:block;margin:auto" role="img" aria-label="Mẫu độ dày nét và mẫu nét đứt, nét trục">' + s + '</svg>';
      out('len', fm(lenmm, 1)); out('cyc', fm(cyc, 2)); out('n', Math.floor(lenmm / cyc)); out('cyc2', fm(cyc2, 2)); out('r', fm(st.wCut / st.wProj, 2) + ' lần');
      st.res = { lenmm: lenmm, cyc: cyc, n: Math.floor(lenmm / cyc), cyc2: cyc2, r: st.wCut / st.wProj };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
