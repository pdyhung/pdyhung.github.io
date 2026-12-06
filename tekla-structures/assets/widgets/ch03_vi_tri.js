/* ch03_vi_tri.js — Position của cột H: Rotation (Front/Top/Back/Below + góc), On plane, At depth, Bottom/Top → hình MẶT BẰNG tiết diện so với điểm đặt.
   Quy ước hình: trục địa phương u = phương bề rộng cánh b, v = phương chiều cao h; Rotation 0 (Front): h theo Y; 90 (Top): h theo X (như cột BT-01). HTML/SVG thuần. */
(function () {
  'use strict';
  var PROF = { h300: [300, 150, 6.5, 9, 'H-300X150X6.5X9'], h350: [350, 175, 7, 11, 'H-350X175X7X11'], h250: [250, 125, 6, 9, 'H-250X125X6X9'] };
  var CSS = '.c3v{padding:10px;color:var(--text)}.c3v svg{width:100%;height:auto;display:block;max-height:430px}.c3v .cap{font-size:12.5px;color:var(--muted);margin-top:4px;text-align:center}';
  function fm(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }
  GeoWidget.register('ch03_vi_tri', function (ui, el) {
    if (!document.getElementById('c3v-css')) { var s0 = document.createElement('style'); s0.id = 'c3v-css'; s0.textContent = CSS; document.head.appendChild(s0); }
    var st = { prof: el.getAttribute('data-prof') || 'h300', rotKey: +(el.getAttribute('data-rot') || 90), extra: 0, plane: 'mid', pOff: 0, depth: 'mid', dOff: 0, bot: 0, top: 6000 };
    TKsel('Tiết diện', 'prof', [['h300', 'H300 (300×150)'], ['h350', 'H350 (350×175)'], ['h250', 'H250 (250×125)']]);
    function TKsel(label, key, opts) {
      var s = ui.select({ label: label, value: st[key], options: opts, onChange: function (v) { st[key] = (key === 'rotKey') ? +v : v; draw(); } });
      var p = s.parentNode; return s;
    }
    TKsel('Rotation', 'rotKey', [[0, 'Front (0°)'], [90, 'Top (90°)'], [180, 'Back (180°)'], [270, 'Below (270°)']]);
    var gp = ui.group('Position');
    ui.number({ label: 'Góc xoay thêm (độ)', value: 0, min: -180, max: 180, step: 1, onChange: function (v) { st.extra = v; draw(); } }, gp);
    var sp = ui.select({ label: 'On plane', value: 'mid', options: [['mid', 'Middle (giữa)'], ['left', 'Left (mép trái tại điểm đặt)'], ['right', 'Right (mép phải tại điểm đặt)']], onChange: function (v) { st.plane = v; draw(); } });
    gp.appendChild(sp.parentNode);
    ui.number({ label: 'Dịch On plane (mm)', value: 0, min: -1000, max: 1000, step: 5, onChange: function (v) { st.pOff = v; draw(); } }, gp);
    var sd = ui.select({ label: 'At depth', value: 'mid', options: [['mid', 'Middle (giữa)'], ['front', 'Front (về phía +v)'], ['behind', 'Behind (về phía −v)']], onChange: function (v) { st.depth = v; draw(); } });
    gp.appendChild(sd.parentNode);
    ui.number({ label: 'Dịch At depth (mm)', value: 0, min: -1000, max: 1000, step: 5, onChange: function (v) { st.dOff = v; draw(); } }, gp);
    var gl = ui.group('Levels (cao độ, mm)');
    var nb = ui.number({ label: 'Bottom', value: st.bot, min: -2000, max: 20000, step: 100, onChange: function (v) { st.bot = v; draw(); } }, gl);
    var nt = ui.number({ label: 'Top', value: st.top, min: -1000, max: 30000, step: 100, onChange: function (v) { st.top = v; draw(); } }, gl);
    var out = ui.readout([['rot', 'Góc xoay tổng'], ['axis', 'Chiều cao h hướng theo'], ['c', 'Tâm tiết diện so với điểm đặt'], ['edge', 'Mép ngoài xa nhất so với điểm đặt'], ['len', 'Chiều cao cột (Top − Bottom)'], ['kg', 'Khối lượng cột']]);
    var box = document.createElement('div'); box.className = 'c3v'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function geom() {
      var p = PROF[st.prof], h = p[0], b = p[1], tw = p[2], tf = p[3];
      var th = (st.rotKey + st.extra) * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
      var u = [c, s], v = [-s, c];
      var cu = (st.plane === 'left' ? b / 2 : st.plane === 'right' ? -b / 2 : 0) + st.pOff;
      var cv = (st.depth === 'front' ? h / 2 : st.depth === 'behind' ? -h / 2 : 0) + st.dOff;
      var C = [cu * u[0] + cv * v[0], cu * u[1] + cv * v[1]];
      var loc = [[-b/2,-h/2],[b/2,-h/2],[b/2,-h/2+tf],[tw/2,-h/2+tf],[tw/2,h/2-tf],[b/2,h/2-tf],[b/2,h/2],[-b/2,h/2],[-b/2,h/2-tf],[-tw/2,h/2-tf],[-tw/2,-h/2+tf],[-b/2,-h/2+tf]];
      var pts = loc.map(function (q) { return [C[0] + q[0] * u[0] + q[1] * v[0], C[1] + q[0] * u[1] + q[1] * v[1]]; });
      return { h: h, b: b, th: th, u: u, v: v, C: C, pts: pts, name: p[4] };
    }
    function draw() {
      var G = geom(), W = 400, sc = 0.6, X = function (x) { return W / 2 + x * sc; }, Y = function (y) { return W / 2 - y * sc; };
      var pts = G.pts.map(function (q) { return X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1); }).join(' ');
      var arrow = function (d, col, lab) { var L = 90; return '<line x1="' + X(G.C[0]) + '" y1="' + Y(G.C[1]) + '" x2="' + (X(G.C[0]) + d[0] * L) + '" y2="' + (Y(G.C[1]) - d[1] * L) + '" stroke="' + col + '" stroke-width="2"/><text x="' + (X(G.C[0]) + d[0] * (L + 10)) + '" y="' + (Y(G.C[1]) - d[1] * (L + 10) + 4) + '" font-size="12" fill="' + col + '" text-anchor="middle">' + lab + '</text>'; };
      box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + W + '" role="img" aria-label="Mặt bằng tiết diện cột so với điểm đặt">' +
        '<line x1="0" y1="' + Y(0) + '" x2="' + W + '" y2="' + Y(0) + '" stroke="var(--accent)" stroke-dasharray="6 4"/><line x1="' + X(0) + '" y1="0" x2="' + X(0) + '" y2="' + W + '" stroke="var(--accent)" stroke-dasharray="6 4"/>' +
        '<text x="' + (W - 6) + '" y="' + (Y(0) - 5) + '" text-anchor="end" font-size="12" fill="var(--muted)">trục X</text><text x="' + (X(0) + 5) + '" y="12" font-size="12" fill="var(--muted)">trục Y</text>' +
        '<polygon points="' + pts + '" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.5"/>' +
        arrow(G.u, '#d9822b', 'u (b)') + arrow(G.v, '#2f9e44', 'v (h)') +
        '<circle cx="' + X(0) + '" cy="' + Y(0) + '" r="5" fill="#e03131"/><text x="' + (X(0) + 8) + '" y="' + (Y(0) + 16) + '" font-size="12" fill="#e03131">điểm đặt</text></svg>' +
        '<div class="cap">Mặt bằng: ' + G.name + ' · vạch đứt = đường lưới qua điểm đặt · chấm đỏ = điểm bạn nhấp khi dựng cột</div>';
      var deg = ((st.rotKey + st.extra) % 360 + 360) % 360;
      var hx = Math.abs(G.v[0]) > Math.abs(G.v[1]);
      out('rot', fm(st.rotKey + st.extra, 0) + '° (' + fm(deg, 0) + '° trong [0; 360))');
      out('axis', Math.abs(Math.abs(G.v[0]) - Math.abs(G.v[1])) < 1e-6 ? 'đường chéo 45°' : hx ? 'phương X (bụng vuông góc X)' : 'phương Y (bụng vuông góc Y)');
      out('c', '(' + fm(G.C[0]) + '; ' + fm(G.C[1]) + ') mm');
      var ex = 0; G.pts.forEach(function (q) { ex = Math.max(ex, Math.hypot(q[0], q[1])); });
      out('edge', fm(ex) + ' mm');
      var L = st.top - st.bot, p = PROF[st.prof], A = 2 * p[1] * p[3] + (p[0] - 2 * p[3]) * p[2];
      out('len', L > 0 ? fm(L, 0) + ' mm' : 'Top phải lớn hơn Bottom');
      out('kg', L > 0 ? fm(A * 7850e-6 * L / 1000, 2) + ' kg' : '—');
      st.G = G;
    }
    draw();
    el.__debug = function () { return { st: st, C: st.G.C }; };
  });
})();
