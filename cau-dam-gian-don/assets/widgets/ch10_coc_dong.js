/* ch10_coc_dong.js */
(function () {
  'use strict';
  var f = function (x, d) { var s = (+x).toFixed(d === undefined ? 2 : d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return s.join(','); };

  /* svgKit: vẽ SVG trong ui.stage, tự vẽ lại khi đổi giao diện sáng/tối */
  function svgKit(ui, W, H, redraw) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');
    svg.style.cssText = 'width:100%;height:auto;display:block;max-height:520px';
    ui.stage.appendChild(svg);
    ui.stage.style.height = 'auto'; ui.stage.style.minHeight = '0'; ui.stage.style.padding = '6px';
    function cv(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
    function C() {
      var dk = document.documentElement.getAttribute('data-theme') === 'dark';
      return { dark: dk, text: cv('--text', '#1f2328'), muted: cv('--muted', '#5d6670'),
        blue: dk ? '#5b9dff' : '#1f6feb', orange: dk ? '#ff9b4a' : '#e8590c', green: dk ? '#3fb950' : '#1a7f37',
        red: dk ? '#ff6b6b' : '#cf222e', purple: dk ? '#b392f0' : '#8250df', yellow: dk ? '#e3b341' : '#bf8700',
        concrete: dk ? '#59606b' : '#d6d1c4', concrete2: dk ? '#6e7683' : '#bdb6a6', soil: dk ? '#5a4a33' : '#e9dcc0',
        asphalt: dk ? '#2b2f36' : '#555b63', water: dk ? 'rgba(91,157,255,.25)' : 'rgba(31,111,235,.15)' };
    }
    function el(tag, a, txt) {
      var e = document.createElementNS(NS, tag);
      for (var k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]);
      if (txt !== undefined) e.textContent = txt;
      svg.appendChild(e); return e;
    }
    function poly(pts, a) { a = a || {}; a.points = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); return el('polygon', a); }
    function line(x1, y1, x2, y2, a) { a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2; return el('line', a); }
    function text(x, y, s, a) { a = a || {}; a.x = x; a.y = y; if (!a['font-size']) a['font-size'] = 22; return el('text', a, s); }
    function dim(x1, x2, y, s, col) { line(x1, y, x2, y, { stroke: col, 'stroke-width': 1 }); line(x1, y - 5, x1, y + 5, { stroke: col }); line(x2, y - 5, x2, y + 5, { stroke: col }); text((x1 + x2) / 2, y - 6, s, { fill: col, 'text-anchor': 'middle', 'font-size': 20 }); }
    new MutationObserver(function () { redraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return { svg: svg, el: el, poly: poly, line: line, text: text, dim: dim, C: C, clear: function () { while (svg.firstChild) svg.removeChild(svg.firstChild); } };
  }



  var g0 = 2.2, gwt = 1.92, gam = 18, gamw = 9.81;
  function sigv(z) { return gam * z - Math.max(0, z - (g0 - gwt)) * gamw; }
  function drivenQ(o) {
    var P = 4 * o.D, A = o.D * o.D, z = g0 - o.capBot, rows = [], Qs = 0, phQs = 0, Lc = 0;
    o.layers.forEach(function (L) {
      var zm = z + L.h / 2, sv = sigv(zm) / 1000, N60 = o.ER / 60 * L.N, qs, CN = 0, N1 = 0, Su = 0;
      if (L.t === 's') { CN = Math.min(2, 0.77 * Math.log10(1.92 / sv)); N1 = CN * N60; qs = 0.0019 * N1; }
      else { Su = 0.006 * L.N; qs = L.al * Su; }
      var q = qs * P * L.h * 1000, ph = (L.t === 's' ? o.phi.ss : o.phi.cs);
      rows.push({ t: L.t, h: L.h, N: L.N, zm: zm, sv: sv, CN: CN, N1: N1, Su: Su, al: L.al, qs: qs, Qs: q, ph: ph });
      Qs += q; phQs += ph * q; z += L.h; Lc += L.h;
    });
    var last = o.layers[o.layers.length - 1], tip = {}, zt = z + 0.5, svt = sigv(zt) / 1000, N60t = o.ER / 60 * last.N;
    if (last.t === 's') {
      var CNt = Math.min(2, 0.77 * Math.log10(1.92 / svt)), N1t = CNt * N60t, Db = last.h, ql = 0.4 * N1t, qp0 = 0.038 * N1t * Db / o.D, qp = Math.min(qp0, ql);
      tip = { t: 's', sv: svt, CN: CNt, N1: N1t, Db: Db, ql: ql, qp0: qp0, qp: qp, Qp: qp * A * 1000, ph: o.phi.sp };
    } else { var Su2 = 0.006 * last.N, qp2 = 9 * Su2; tip = { t: 'c', Su: Su2, qp: qp2, Qp: qp2 * A * 1000, ph: o.phi.cp }; }
    var W = A * Lc * (24.5 - gamw), eta = 1, sd = o.s / o.D;
    if (o.group) eta = sd >= 6 ? 1 : (sd <= 2.5 ? 0.65 : 0.65 + 0.35 * (sd - 2.5) / 3.5);
    var Rn = tip.ph * tip.Qp + phQs;
    return { rows: rows, tip: tip, Qs: Qs, phQs: phQs, W: W, eta: eta, Rn: Rn, QR: eta * (Rn - W), Lc: Lc, A: A, P: P };
  }

  GeoWidget.register('ch10_coc_dong', function (ui, el) {
    var st = { D: 0.35, ER: 60, s: 1.6, fc: 30, group: true, Nmax: 300,
      layers: [{ t: 'c', h: 0.535, N: 7, al: 0.983 }, { t: 'c', h: 1.7, N: 8, al: 0.977 }, { t: 's', h: 6, N: 11 }, { t: 'c', h: 9, N: 8, al: 0.977 }, { t: 'c', h: 7, N: 15, al: 0.5 }, { t: 's', h: 8.765, N: 30 }] };
    var g = ui.group('Cọc đóng BTCT tiết diện vuông');
    ui.number({ label: 'Cạnh cọc D (m)', value: st.D, min: 0.25, max: 0.6, step: 0.05, onChange: function (v) { st.D = v; draw(); } }, g);
    ui.number({ label: 'Hiệu suất búa SPT ER (%)', value: st.ER, min: 40, max: 90, step: 5, onChange: function (v) { st.ER = v; draw(); } }, g);
    ui.number({ label: 'Khoảng cách tim cọc s (m)', value: st.s, min: 0.8, max: 3, step: 0.1, onChange: function (v) { st.s = v; draw(); } }, g);
    ui.number({ label: "f'c bê tông cọc (MPa)", value: st.fc, min: 25, max: 50, step: 5, onChange: function (v) { st.fc = v; draw(); } }, g);
    ui.number({ label: 'Tải dọc trục lớn nhất 1 cọc Nmax (kN)', value: st.Nmax, min: 50, max: 5000, step: 10, onChange: function (v) { st.Nmax = v; draw(); } }, g);
    ui.checkbox('Xét hệ số nhóm cọc trong đất dính', st.group, function (v) { st.group = v; draw(); }, g);
    var g2 = ui.group('Địa tầng (tính từ đáy bệ xuống)');
    
      var names = ['Lớp 1', 'Lớp 2', 'Lớp 3', 'Lớp 4', 'Lớp 5', 'Lớp 6'];
      function edLayer(parent, cb, withAlpha) {
        var cur = 0, ctl = {};
        ctl.sel = ui.select({ label: 'Chọn lớp đất để sửa', value: '0', options: names.map(function (n, i) { return [String(i), n + ' (' + (st.layers[i].t === 's' ? 'cát' : 'sét') + ')']; }), onChange: function (v) { cur = +v; sync(); } });
        ctl.type = ui.select({ label: 'Loại đất của lớp', value: st.layers[0].t, options: [['c', 'Sét (đất dính)'], ['s', 'Cát (đất rời)']], onChange: function (v) { st.layers[cur].t = v; if (v === 'c' && !st.layers[cur].al) st.layers[cur].al = 0.5; refreshSel(); sync(); cb(); } });
        ctl.h = ui.number({ label: 'Chiều dày lớp (m)', value: st.layers[0].h, min: 0.3, max: 40, step: 0.1, onChange: function (v) { st.layers[cur].h = v; cb(); } }, parent);
        ctl.N = ui.number({ label: 'SPT N (nhát/300 mm)', value: st.layers[0].N, min: 1, max: 60, step: 1, onChange: function (v) { st.layers[cur].N = v; cb(); } }, parent);
        if (withAlpha) ctl.al = ui.number({ label: 'Hệ số α (lớp sét)', value: st.layers[0].al || 0.5, min: 0.2, max: 1, step: 0.01, onChange: function (v) { st.layers[cur].al = v; cb(); } }, parent);
        function refreshSel() { for (var i = 0; i < 6; i++) ctl.sel.options[i].textContent = names[i] + ' (' + (st.layers[i].t === 's' ? 'cát' : 'sét') + ')'; }
        function sync() { var L = st.layers[cur]; ctl.type.value = L.t; ctl.h.value = L.h; ctl.N.value = L.N; if (ctl.al) ctl.al.value = L.al || 0.5; }
        return ctl;
      }
    var ed = edLayer(g2, draw, true);
    var out = ui.readout([['L1', 'Lớp 1: qs (MPa) ; Qs (kN)'], ['L2', 'Lớp 2: qs ; Qs'], ['L3', 'Lớp 3: qs ; Qs'], ['L4', 'Lớp 4: qs ; Qs'], ['L5', 'Lớp 5: qs ; Qs'], ['L6', 'Lớp 6: qs ; Qs'], ['Qs', 'Σ Qs (chưa nhân φ)'], ['phQs', 'Σ φqs·Qs'], ['qp', 'Mũi cọc: qp'], ['Qp', 'Qp = qp·Ap'], ['phQp', 'φqp·Qp'], ['W', 'W (cọc, trừ đẩy nổi)'], ['eta', 'Hệ số nhóm η'], ['QR', 'QR = η(φqpQp + φqsQs − W)'], ['QRvl', 'Theo vật liệu φ·0,85·(0,85·f’c·Ap), φ = 0,75'], ['chk', 'Kiểm tra QR ≥ Nmax']]);
    var K = svgKit(ui, 820, 420, draw);
    function draw() {
      var C = K.C(); K.clear();
      var r = drivenQ({ D: st.D, capBot: 0.755, layers: st.layers, ER: st.ER, phi: { cs: 0.35, cp: 0.35, ss: 0.5, sp: 0.5 }, s: st.s, group: st.group });
      var y0 = 50, hh = 320, sc = hh / r.Lc, z = 0, mx = 1;
      r.rows.forEach(function (q) { mx = Math.max(mx, q.ph * q.Qs); }); mx = Math.max(mx, r.tip.ph * r.tip.Qp);
      K.text(40, 28, 'Địa tầng và cọc', { fill: C.muted, 'font-size': 20 }); K.text(300, 28, 'Sức kháng sau khi nhân φ (kN)', { fill: C.muted, 'font-size': 20 });
      r.rows.forEach(function (q, i) {
        var ya = y0 + z * sc, h = q.h * sc;
        K.el('rect', { x: 30, y: ya, width: 190, height: h, fill: q.t === 's' ? C.yellow : C.soil, 'fill-opacity': q.t === 's' ? 0.35 : 1, stroke: C.muted });
        K.text(36, ya + Math.min(h - 4, 22), 'L' + (i + 1) + ' ' + (q.t === 's' ? 'cát' : 'sét') + ' N=' + q.N, { fill: C.text, 'font-size': 18 });
        var w = 380 * q.ph * q.Qs / mx;
        K.el('rect', { x: 300, y: ya + 2, width: Math.max(w, 1), height: Math.max(h - 4, 3), fill: C.blue, 'fill-opacity': 0.75 });
        K.text(306 + w, ya + Math.min(h / 2 + 7, h), f(q.ph * q.Qs, 0), { fill: C.text, 'font-size': 18 });
        z += q.h;
      });
      K.el('rect', { x: 100, y: y0, width: 40, height: hh + 2, fill: C.concrete2, stroke: C.text, 'stroke-width': 2, 'fill-opacity': 0.9 });
      var wt = 380 * r.tip.ph * r.tip.Qp / mx;
      K.poly([[120, y0 + hh + 2], [100, y0 + hh + 24], [140, y0 + hh + 24]], { fill: C.orange });
      K.el('rect', { x: 300, y: y0 + hh + 6, width: Math.max(wt, 1), height: 22, fill: C.orange, 'fill-opacity': 0.85 });
      K.text(306 + wt, y0 + hh + 24, 'mũi: ' + f(r.tip.ph * r.tip.Qp, 0), { fill: C.text, 'font-size': 18 });
      K.text(30, y0 + hh + 48, 'Lc = ' + f(r.Lc, 2) + ' m, chu vi ' + f(r.P, 2) + ' m, Ap = ' + f(r.A, 4) + ' m²', { fill: C.muted, 'font-size': 18 });
      var QRvl = 0.75 * 0.85 * 0.85 * st.fc * r.A * 1000;
      r.rows.forEach(function (q, i) { out('L' + (i + 1), f(q.qs, 4) + ' ; ' + f(q.Qs, 1)); });
      out('Qs', f(r.Qs, 1) + ' kN'); out('phQs', f(r.phQs, 1) + ' kN');
      out('qp', f(r.tip.qp, 3) + ' MPa' + (r.tip.t === 's' ? (r.tip.qp < r.tip.qp0 - 1e-9 ? ' (bị giới hạn bởi ql = ' + f(r.tip.ql, 2) + ')' : ' (< ql = ' + f(r.tip.ql, 2) + ')') : ' (9Su)'));
      out('Qp', f(r.tip.Qp, 1) + ' kN'); out('phQp', f(r.tip.ph * r.tip.Qp, 1) + ' kN'); out('W', f(r.W, 2) + ' kN'); out('eta', f(r.eta, 4));
      out('QR', f(r.QR, 1) + ' kN'); out('QRvl', f(QRvl, 0) + ' kN'); out('chk', Math.min(r.QR, QRvl) >= st.Nmax ? 'Đạt (' + f(Math.min(r.QR, QRvl) / st.Nmax, 2) + ' lần)' : 'Không đạt');
      st.r = r; st.QR = r.QR; st.QRvl = QRvl;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
