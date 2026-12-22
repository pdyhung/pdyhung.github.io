/* ch05_segment.js — Cung tròn chia thành n đoạn: độ lệch giữa đa giác và cung thật. */
(function () {
  'use strict';
  function mk(ui){ var b=document.createElement('div'); b.style.cssText='width:100%'; ui.stage.appendChild(b); ui.stage.style.minHeight='0'; return b; }
  function f(x,d){ return String(+(+x).toFixed(d==null?0:d)).replace('.',','); }
  function T(x,y,s,o){ o=o||{}; return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||23)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||'var(--text)')+'">'+s+'</text>'; }
  function P(a){ return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '); }
  GeoWidget.register('ch05_segment', function (ui, el) {
    var st = { kind: 'arc', c: 3600, h: 1800, n: 12 };
    var box = mk(ui);
    function geo() {
      var c = st.c, h = st.kind === 'arc' ? Math.min(st.h, st.c / 2) : st.c / 2;
      var R = (h * h + c * c / 4) / (2 * h), th = st.kind === 'arc' ? 4 * Math.atan(2 * h / c) : 2 * Math.PI;
      if (st.kind === 'circle') R = c / 2;
      return { R: R, th: th, h: h };
    }
    function draw() {
      var g = geo(), n = st.n, R = g.R, th = g.th, circ = st.kind === 'circle';
      var err = R * (1 - Math.cos(th / (2 * n))), side = 2 * R * Math.sin(th / (2 * n));
      var W = 640, H = 420, sc = circ ? 150 / R : Math.min(520 / st.c, 280 / g.h);
      var cx = 320, cy = circ ? 210 : 330 - g.h * sc + R * sc;
      function pt(a) { return [cx + R * sc * Math.sin(a), cy - R * sc * Math.cos(a)]; }
      var a0 = -th / 2, poly = [], tru = [];
      for (var i = 0; i <= n; i++) poly.push(pt(a0 + th * i / n));
      for (i = 0; i <= 200; i++) tru.push(pt(a0 + th * i / 200));
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Cung tròn chia thành các đoạn thẳng" style="display:block">';
      s += '<polyline points="' + P(tru) + '" fill="none" stroke="#e8590c" stroke-width="2" stroke-dasharray="6 5"/>';
      s += '<polyline points="' + P(poly) + '" fill="none" stroke="var(--text)" stroke-width="2.5" stroke-linejoin="round"/>';
      if (n <= 60) poly.forEach(function (p) { s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="#1f5fe0"/>'; });
      if (!circ) s += '<line x1="' + poly[0][0] + '" y1="' + poly[0][1] + '" x2="' + poly[n][0] + '" y2="' + poly[n][1] + '" stroke="var(--muted)" stroke-dasharray="3 4"/>' + T(320, poly[0][1] + 26, 'dây cung ' + f(st.c) + ' mm', { c: 'var(--muted)' });
      s += T(16, 26, 'Nét đứt cam: cung thật · Nét liền: ' + n + ' đoạn thẳng', { a: 'start', s: 22 });
      s += T(320, H - 14, 'Chỗ lệch lớn nhất: ' + f(err, 1) + ' mm', { s: 24, c: err > 10 ? '#e03131' : '#2f9e44' });
      box.innerHTML = s + '</svg>';
      out('r', f(R) + ' mm'); out('len', f(R * th) + ' mm'); out('side', f(side) + ' mm'); out('err', f(err, 1) + ' mm'); out('ang', f(th * 180 / Math.PI / n, 1) + '° mỗi đoạn');
      out('note', err > 10 ? 'Nhìn rõ gấp khúc: tăng Segments' : (side < 60 && n > 30 ? 'Mịn hơn cần thiết: nhiều cạnh, nặng tệp' : 'Đủ mịn cho kích thước này'));
    }
    ui.select({ label: 'Hình', value: st.kind, options: [['arc', 'Cung (2 Point Arc)'], ['circle', 'Đường tròn (Circle)']], onChange: function (v) { st.kind = v; sn.set(st.n = v === 'arc' ? 12 : 24); draw(); } });
    ui.slider({ label: 'Dây cung / đường kính (mm)', min: 200, max: 12000, step: 100, value: st.c, onInput: function (v) { st.c = v; draw(); } });
    ui.slider({ label: 'Độ phồng Bulge (mm)', min: 100, max: 6000, step: 50, value: st.h, onInput: function (v) { st.h = v; draw(); } });
    var sn = ui.slider({ label: 'Số đoạn (Segments)', min: 3, max: 96, step: 1, value: st.n, onInput: function (v) { st.n = v; draw(); } });
    var out = ui.readout([['r', 'Bán kính'], ['len', 'Dài cung'], ['side', 'Dài mỗi đoạn'], ['ang', 'Góc ở tâm'], ['err', 'Lệch so với cung thật'], ['note', 'Nhận xét']]);
    draw(); el.__debug = function () { return st; };
  });
})();
