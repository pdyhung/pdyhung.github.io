/* ch09_khung_giay.js — Bản vẽ assembly cột SC-1 trên khổ A3: tỷ lệ, hệ trục view (Model/Local), có vừa khung không. SVG thuần. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function f(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }
  var SCALES = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100];
  var SW = 420, SH = 297, M = 10, TBW = 175, TBH = 50, GAP = 15;
  /* Tính kích thước các view trên giấy (mm) và kết luận vừa/không vừa */
  function calc(st) {
    var s = st.s, r = { s: s };
    if (st.cs === 'model') {
      r.fw = st.W / s; r.fh = st.L / s; r.tw = st.W / s; r.th = st.D / s;
      r.width = r.fw + GAP + r.tw; r.height = Math.max(r.fh, r.th + TBH);
      r.fit = r.fh <= SH - 2 * M && r.th <= SH - 2 * M - TBH && r.width <= SW - 2 * M;
    } else {
      r.fw = st.L / s; r.fh = st.W / s; r.tw = st.L / s; r.th = st.D / s;
      r.width = r.fw; r.height = r.fh + GAP + r.th + TBH;
      r.fit = r.width <= SW - 2 * M && r.height <= SH - 2 * M;
    }
    return r;
  }
  function minScale(st) {
    for (var i = 0; i < SCALES.length; i++) { var c = calc({ L: st.L, W: st.W, D: st.D, cs: st.cs, s: SCALES[i] }); if (c.fit) return SCALES[i]; }
    return null;
  }
  window.CH09_KHUNG = { calc: calc, minScale: minScale };
  GeoWidget.register('ch09_khung_giay', function (ui, el) {
    var st = { L: +(el.getAttribute('data-l') || 6000), W: 360, D: 180, s: 25, cs: 'model' };
    var g = ui.group('Cột SC-1 và tỷ lệ bản vẽ');
    ui.number({ label: 'Chiều dài cột L (mm)', value: st.L, min: 500, max: 20000, step: 100, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Bề rộng bao ngoài W (mm) — bản đế 360', value: st.W, min: 100, max: 1000, step: 10, onChange: function (v) { st.W = v; draw(); } }, g);
    ui.number({ label: 'Bề sâu D (mm) — bản đế 180', value: st.D, min: 50, max: 1000, step: 10, onChange: function (v) { st.D = v; draw(); } }, g);
    var selS = ui.select({ label: 'Tỷ lệ 1:n', value: String(st.s), options: SCALES.map(function (n) { return [String(n), '1:' + n]; }), onChange: function (v) { st.s = +v; draw(); } });
    var selC = ui.select({ label: 'View coordinate system', value: st.cs, options: [['model', 'Model (cột đứng như trong 3D)'], ['local', 'Local (cột nằm ngang theo trục part)']], onChange: function (v) { st.cs = v; draw(); } });
    var row = ui.row('Chọn nhanh');
    ui.button(row, 'Tỷ lệ nhỏ nhất vừa khung', function () { var m = minScale(st); if (m) { st.s = m; selS.value = String(m); draw(); } }, 'chip');
    ui.button(row, '↺ BT-01 (6000, 1:25)', function () { st.L = 6000; st.W = 360; st.D = 180; st.s = 25; st.cs = 'model'; var ins = g.querySelectorAll('input'); ins[0].value = 6000; ins[1].value = 360; ins[2].value = 180; selS.value = '25'; selC.value = 'model'; draw(); }, 'btn secondary');
    var out = ui.readout([['ks', 'Khổ giấy / vùng vẽ'], ['pl', 'Chiều dài cột trên giấy'], ['fv', 'Front view (rộng × cao)'], ['tv', 'Top view (rộng × cao)'], ['kt', 'Kết luận'], ['ms', 'Tỷ lệ nhỏ nhất vừa khung']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:8px;min-width:0';
    ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function rect(p, x, y, w, h, a) { var e = document.createElementNS(NS, 'rect'); e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('width', Math.max(w, 0.3)); e.setAttribute('height', Math.max(h, 0.3)); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
    function txt(p, x, y, s, a) { var e = document.createElementNS(NS, 'text'); e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('font-size', 7); e.setAttribute('fill', 'var(--text)'); for (var k in a || {}) e.setAttribute(k, a[k]); e.textContent = s; p.appendChild(e); return e; }
    function draw() {
      var c = calc(st), svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '-4 -4 ' + (SW + 8) + ' ' + (SH + 8)); svg.setAttribute('style', 'width:100%;height:auto;display:block;max-height:460px');
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Khổ giấy A3 và các view của bản vẽ assembly cột');
      rect(svg, 0, 0, SW, SH, { fill: 'var(--surface)', stroke: 'var(--muted)', 'stroke-width': 0.6 });
      rect(svg, M, M, SW - 2 * M, SH - 2 * M, { fill: 'none', stroke: 'var(--text)', 'stroke-width': 0.8 });
      rect(svg, SW - M - TBW, SH - M - TBH, TBW, TBH, { fill: 'none', stroke: 'var(--muted)', 'stroke-width': 0.5 });
      txt(svg, SW - M - TBW + 4, SH - M - TBH + 10, 'Khung tên A3 (175 × 50)', { fill: 'var(--muted)' });
      var col = c.fit ? '#2f9e44' : '#e03131', x0 = M + 8, y0 = M + 6;
      var fillc = c.fit ? 'rgba(47,158,68,.22)' : 'rgba(224,49,49,.22)';
      var fx = x0, fy = y0, tx, ty;
      if (st.cs === 'model') { tx = fx + c.fw + GAP; ty = y0; } else { tx = x0; ty = fy + c.fh + GAP; }
      rect(svg, fx, fy, c.fw, c.fh, { fill: fillc, stroke: col, 'stroke-width': 0.8 });
      txt(svg, fx + c.fw / 2, fy - 2.5, 'Front view', { 'font-size': 6, 'text-anchor': 'middle' });
      rect(svg, tx, ty, c.tw, c.th, { fill: fillc, stroke: col, 'stroke-width': 0.8, 'stroke-dasharray': '3 2' });
      if (st.cs === 'model') txt(svg, tx + c.tw / 2, ty + c.th + 8, 'Top view', { 'font-size': 6, 'text-anchor': 'middle' }); else txt(svg, tx + c.tw / 2, ty - 2.5, 'Top view', { 'font-size': 6, 'text-anchor': 'middle' });
      var clip = document.createElementNS(NS, 'text');
      box.innerHTML = ''; box.appendChild(svg);
      out('ks', 'A3 420 × 297; vẽ trong ' + (SW - 2 * M) + ' × ' + (SH - 2 * M) + ' (lề ' + M + ', khung tên ' + TBW + ' × ' + TBH + ')');
      out('pl', f(st.L) + ' / ' + st.s + ' = ' + f(st.L / st.s) + ' mm');
      out('fv', f(c.fw) + ' × ' + f(c.fh) + ' mm');
      out('tv', f(c.tw) + ' × ' + f(c.th) + ' mm');
      out('kt', c.fit ? '✔ Vừa khung (chiều cao nhóm view ' + f(c.height) + ' mm)' : '✘ Không vừa: giảm tỷ lệ (tăng n) hoặc đổi hệ trục view');
      var m = minScale(st); out('ms', m ? '1:' + m + ' (trong dãy 5–100)' : 'không có trong dãy chuẩn');
    }
    draw();
    el.__debug = function () { return { st: st, calc: calc(st) }; };
  });
})();
