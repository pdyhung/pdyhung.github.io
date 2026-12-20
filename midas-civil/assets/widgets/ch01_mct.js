/* ch01_mct.js — Sinh tệp MCT cho dầm giản đơn và kết quả mong đợi để đối chiếu */
(function () {
  'use strict';
  GeoWidget.register('ch01_mct', function (ui, el) {
    var st = { L: 10, n: 10, q: 10, b: 0.3, h: 0.5, E: 29440, g: 25 };
    var g = ui.group('Dầm giản đơn');
    [['L', 'Nhịp L (m)', 2, 60, 0.5], ['n', 'Số phần tử n', 1, 40, 1], ['q', 'Tải rải đều q (kN/m)', 0, 200, 1], ['b', 'Bề rộng b (m)', 0.1, 2, 0.05], ['h', 'Chiều cao h (m)', 0.1, 3, 0.05], ['E', 'Mô đun E (MPa)', 1000, 300000, 100], ['g', 'Trọng lượng riêng γ (kN/m³)', 0, 80, 0.5]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(1, Math.round(v)) : v; draw(); } }, g);
    });
    var row = ui.row();
    ui.button(row, '⬇ Tải tệp .mct', function () {
      var blob = new Blob([st.text.replace(/\n/g, '\r\n')], { type: 'text/plain' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'dam_gian_don_L' + st.L + '.mct'; document.body.appendChild(a); a.click(); a.remove();
    }, 'btn');
    var out = ui.readout([['nn', 'Số nút / phần tử'], ['sw', 'Tải bản thân g = γ·b·h'], ['R', 'Phản lực mỗi gối do q: qL/2'], ['M', 'M giữa nhịp do q: qL²/8'], ['f', 'Độ võng giữa nhịp do q: 5qL⁴/(384EI)']]);
    var K = MK.svg(ui, 820, 170, draw);
    var pre = document.createElement('textarea'); pre.readOnly = true; pre.rows = 12; pre.style.cssText = 'width:100%;box-sizing:border-box;font:12px ui-monospace,monospace;margin-top:6px;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:6px';
    ui.stage.appendChild(pre);
    function draw() {
      var C = K.C(); K.clear();
      var x0 = 60, w = 700, y = 100;
      K.line(x0, y, x0 + w, y, { stroke: C.blue, 'stroke-width': 5 });
      for (var k = 0; k <= st.n; k++) { var x = x0 + w * k / st.n; K.circle(x, y, 4, { fill: C.text }); if (st.n <= 20 || k % 2 === 0) K.text(x, y + 44, String(k + 1), { 'text-anchor': 'middle', 'font-size': 13, fill: C.muted }); }
      K.poly([[x0, y + 3], [x0 - 11, y + 24], [x0 + 11, y + 24]], { fill: 'none', stroke: C.text }); K.poly([[x0 + w, y + 3], [x0 + w - 11, y + 24], [x0 + w + 11, y + 24]], { fill: 'none', stroke: C.text }); K.circle(x0 + w, y + 28, 4, { fill: 'none', stroke: C.text });
      if (st.q > 0) { K.line(x0, y - 42, x0 + w, y - 42, { stroke: C.red }); for (k = 0; k <= 14; k++) K.arrow(x0 + w * k / 14, y - 42, x0 + w * k / 14, y - 7, C.red, 1.5); K.text(x0 + w / 2, y - 50, 'q = ' + MK.f(st.q, 1) + ' kN/m', { 'text-anchor': 'middle', fill: C.red, 'font-size': 17 }); }
      K.dim(x0, x0 + w, y + 62, 'L = ' + MK.f(st.L, 2) + ' m', C.muted);
      var I = st.b * Math.pow(st.h, 3) / 12;
      out('nn', (st.n + 1) + ' nút, ' + st.n + ' phần tử');
      out('sw', MK.f(st.g * st.b * st.h, 3) + ' kN/m');
      out('R', MK.f(st.q * st.L / 2, 2) + ' kN');
      out('M', MK.f(st.q * st.L * st.L / 8, 2) + ' kN·m');
      out('f', MK.f(5 * st.q * Math.pow(st.L, 4) / (384 * st.E * 1000 * I) * 1000, 2) + ' mm');
      st.text = MK.mct.build(MK.mct.beam({ L: st.L, n: st.n, q: st.q, E: st.E * 1000, b: st.b, h: st.h, g: st.g, matName: 'BT' }));
      pre.value = st.text;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
