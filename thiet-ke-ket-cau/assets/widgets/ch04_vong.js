/* ch04_vong.js - Kiem tra do vong san: fu = L/n (TCVN 5574:2018 PL M, bang M.1), long term, chuyen vi dinh H/500 */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); };
  var PT = [[1, 120], [3, 150], [6, 200], [24, 250], [36, 300]];
  function denom(L) {
    if (L <= PT[0][0]) return PT[0][1]; if (L >= PT[4][0]) return PT[4][1];
    for (var i = 0; i < 4; i++) if (L <= PT[i + 1][0]) return PT[i][1] + (PT[i + 1][1] - PT[i][1]) * (L - PT[i][0]) / (PT[i + 1][0] - PT[i][0]);
  }
  GeoWidget.register('ch04_vong', function (ui, el) {
    var st = { a: 4, b: 5.5, dead: 6.0, sdl: 2.0, live: 2.0, f1: 9.0, kd: 3, kl: 1.5, H: 14.8, d: 7.2, mode: 'san' };
    ui.select({ label: 'Loại cấu kiện', value: st.mode, options: [['san', 'Ô sàn / dầm (nhịp = cạnh, đường chéo)'], ['xon', 'Công xôn (L = 2 × chiều dài vươn)']], onChange: function (v) { st.mode = v; draw(); } });
    var g1 = ui.group('Ô sàn');
    ui.number({ label: 'Cạnh ngắn a (m)', value: st.a, min: 0.5, max: 12, step: 0.1, onChange: function (v) { st.a = v; draw(); } }, g1);
    ui.number({ label: 'Cạnh dài b / vươn (m)', value: st.b, min: 0.5, max: 12, step: 0.1, onChange: function (v) { st.b = v; draw(); } }, g1);
    var g2 = ui.group('Độ võng ngắn hạn và dài hạn');
    ui.number({ label: 'f ngắn hạn SLS1 (mm)', value: st.f1, min: 0, max: 100, step: 0.1, onChange: function (v) { st.f1 = v; draw(); } }, g2);
    ui.number({ label: 'Tỷ lệ tĩnh tải trong SLS1 (%)', value: 75, min: 0, max: 100, step: 1, onChange: function (v) { st.pd = v; draw(); } }, g2);
    ui.number({ label: 'Hệ số dài hạn tĩnh tải', value: st.kd, min: 1, max: 5, step: 0.1, onChange: function (v) { st.kd = v; draw(); } }, g2);
    ui.number({ label: 'Hệ số dài hạn hoạt tải', value: st.kl, min: 0, max: 5, step: 0.1, onChange: function (v) { st.kl = v; draw(); } }, g2);
    var g3 = ui.group('Chuyển vị đỉnh');
    ui.number({ label: 'H từ mặt đất (m)', value: st.H, min: 3, max: 60, step: 0.1, onChange: function (v) { st.H = v; draw(); } }, g3);
    ui.number({ label: 'Δ max từ ETABS (mm)', value: st.d, min: 0, max: 200, step: 0.1, onChange: function (v) { st.d = v; draw(); } }, g3);
    st.pd = 75;
    var out = ui.readout([['L', 'Nhịp tính L'], ['lim', 'fu theo L/250'], ['lim2', 'fu theo bảng M.1'], ['s', 'Đạt L/250 (ngắn hạn)?'], ['fl', 'f dài hạn ước tính'], ['l', 'Đạt (dài hạn)?'], ['dl', 'Giới hạn H/500'], ['dok', 'Chuyển vị đỉnh']]);
    function calc() {
      var L = st.mode === 'xon' ? 2 * st.b : Math.sqrt(st.a * st.a + st.b * st.b);
      var Ls = st.mode === 'xon' ? 2 * st.b : st.a;
      var lim250 = L * 1000 / 250, limM1 = L * 1000 / denom(L), limShort = Ls * 1000 / 250;
      var fd = st.f1 * st.pd / 100, fl = st.f1 - fd;
      var long = fd * st.kd + fl * st.kl * 1;
      return { L: L, Ls: Ls, lim250: lim250, limM1: limM1, limShort: limShort, long: long, dn: denom(L), Hlim: st.H * 1000 / 500 };
    }
    function draw() {
      var c = calc();
      var mx = Math.max(c.lim250, c.limM1, c.limShort, c.long, st.f1, 1) * 1.15, sc = 300 / mx;
      var bars = [['f ngắn hạn', st.f1, 'var(--accent,#2f6fdb)'], ['f dài hạn', c.long, 'var(--accent,#2f6fdb)'], ['L/250 (cạnh ngắn)', c.limShort, 'var(--muted)'], ['L/250 (đường chéo)', c.lim250, 'var(--muted)'], ['Bảng M.1 (nội suy)', c.limM1, 'var(--muted)']];
      var s = '<svg viewBox="0 0 440 240" style="width:100%;height:auto;max-height:320px;font:12px sans-serif" role="img">';
      bars.forEach(function (b, i) {
        var y = 14 + i * 42; s += '<text x="6" y="' + (y + 12) + '" fill="var(--text)">' + b[0] + '</text><rect x="130" y="' + y + '" width="' + (b[1] * sc) + '" height="22" fill="' + b[2] + '" fill-opacity="0.5" stroke="' + b[2] + '"/><text x="' + (136 + b[1] * sc) + '" y="' + (y + 16) + '" fill="var(--text)">' + f(b[1], 1) + ' mm</text>';
      });
      ui.stage.innerHTML = s + '</svg>';
      out('L', f(c.L, 2) + ' m'); out('lim', f(c.lim250, 1) + ' mm (cạnh ngắn: ' + f(c.limShort, 1) + ' mm)');
      out('lim2', f(c.limM1, 1) + ' mm (L/' + f(c.dn, 0) + ')'); out('s', st.f1 <= c.limShort ? 'Đạt (cạnh ngắn)' : (st.f1 <= c.lim250 ? 'Đạt theo đường chéo' : 'Không đạt'));
      out('fl', f(c.long, 1) + ' mm'); out('l', c.long <= c.lim250 ? 'Đạt theo đường chéo' : 'Không đạt');
      out('dl', f(c.Hlim, 1) + ' mm'); out('dok', st.d <= c.Hlim ? 'Đạt (' + f(st.d / c.Hlim * 100, 0) + '% giới hạn)' : 'Không đạt');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
