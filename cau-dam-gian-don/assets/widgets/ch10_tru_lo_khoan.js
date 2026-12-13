/* ch10_tru_lo_khoan.js */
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
  function shaftQ(o) {
    var A = Math.PI * o.D * o.D / 4, P = Math.PI * o.D, z = g0 - o.capBot, rows = [], Qs = 0, phQs = 0, L = 0, pa = 0.101;
    o.layers.forEach(function (x) { L += x.h; });
    var tipClay = o.layers[o.layers.length - 1].t === 'c', zs = 0;
    o.layers.forEach(function (x) {
      var za = zs, zb = zs + x.h, zm = z + x.h / 2, sv = sigv(zm) / 1000, N60 = o.ER / 60 * x.N, qs, hh = x.h, al = 0, be = 0, Su = 0, a0 = za, b0 = zb;
      if (x.t === 'c') {
        Su = 0.006 * x.N; var rr = Su / pa; al = rr <= 1.5 ? 0.55 : Math.max(0.35, 0.55 - 0.1 * (rr - 1.5));
        a0 = Math.max(za, o.top); b0 = Math.min(zb, tipClay ? L - o.D : L); hh = Math.max(0, b0 - a0); qs = al * Su;
      } else {
        be = 1.5 - 0.245 * Math.sqrt(zm); be = Math.max(0.25, Math.min(1.2, be)); if (N60 < 15) be *= N60 / 15;
        qs = Math.min(be * sv, 0.19);
      }
      var q = qs * P * hh * 1000, ph = (x.t === 'c' ? o.phi.sc : o.phi.ss);
      rows.push({ t: x.t, h: x.h, hh: hh, N: x.N, zm: zm, sv: sv, Su: Su, al: al, be: be, qs: qs, Qs: q, ph: ph, a0: a0, b0: b0 });
      Qs += q; phQs += ph * q; z += x.h; zs = zb;
    });
    var last = o.layers[o.layers.length - 1], Zt = g0 - o.capBot + L, tip;
    if (tipClay) { var Su2 = 0.006 * last.N, Nc = Math.min(9, 6 * (1 + 0.2 * Zt / o.D)), qp = Nc * Su2; tip = { t: 'c', Su: Su2, Nc: Nc, qp: qp, Qp: qp * A * 1000, ph: o.phi.tc }; }
    else { var qp2 = Math.min(0.057 * o.ER / 60 * last.N, 4.3); tip = { t: 's', qp: qp2, Qp: qp2 * A * 1000, ph: o.phi.ts }; }
    return { rows: rows, tip: tip, Qs: Qs, phQs: phQs, Rn: tip.ph * tip.Qp + phQs, A: A, P: P, L: L };
  }

  GeoWidget.register('ch10_tru_lo_khoan', function (ui, el) {
    var st = { D: 1.0, ER: 60, top: 1.5, Pu: 2412.5,
      layers: [{ t: 'c', h: 0.535, N: 7 }, { t: 'c', h: 1.7, N: 8 }, { t: 's', h: 6, N: 11 }, { t: 'c', h: 9, N: 8 }, { t: 'c', h: 7, N: 15 }, { t: 's', h: 8.765, N: 30 }] };
    var g = ui.group('Cọc khoan nhồi');
    ui.number({ label: 'Đường kính D (m)', value: st.D, min: 0.6, max: 2.5, step: 0.1, onChange: function (v) { st.D = v; draw(); } }, g);
    ui.number({ label: 'Hiệu suất búa SPT ER (%)', value: st.ER, min: 40, max: 90, step: 5, onChange: function (v) { st.ER = v; draw(); } }, g);
    ui.number({ label: 'Đoạn đầu cọc bỏ qua ma sát trong sét (m)', value: st.top, min: 0, max: 3, step: 0.1, onChange: function (v) { st.top = v; draw(); } }, g);
    ui.number({ label: 'Tải tính toán lớn nhất 1 cọc Pu (kN)', value: st.Pu, min: 100, max: 20000, step: 50, onChange: function (v) { st.Pu = v; draw(); } }, g);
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
    var ed = edLayer(g2, draw, false);
    var out = ui.readout([['L1', 'Lớp 1: α hoặc β ; qs (MPa) ; Qs (kN)'], ['L2', 'Lớp 2: hệ số ; qs ; Qs'], ['L3', 'Lớp 3: hệ số ; qs ; Qs'], ['L4', 'Lớp 4: hệ số ; qs ; Qs'], ['L5', 'Lớp 5: hệ số ; qs ; Qs'], ['L6', 'Lớp 6: hệ số ; qs ; Qs'], ['Qs', 'Σ Qs (chưa nhân φ)'], ['phQs', 'Σ φqs·Qs'], ['qp', 'Mũi cọc: qp'], ['Qp', 'Qp = qp·Ap'], ['phQp', 'φqp·Qp'], ['QR', 'QR = φqpQp + φqsQs'], ['chk', 'Kiểm tra QR ≥ Pu']]);
    var K = svgKit(ui, 820, 420, draw);
    function draw() {
      var C = K.C(); K.clear();
      var r = shaftQ({ D: st.D, capBot: 0.755, layers: st.layers, ER: st.ER, top: st.top, phi: { sc: 0.65, tc: 0.55, ss: 0.55, ts: 0.5 } });
      var y0 = 50, hh = 320, sc = hh / r.L, z = 0, mx = 1;
      r.rows.forEach(function (q) { mx = Math.max(mx, q.ph * q.Qs); }); mx = Math.max(mx, r.tip.ph * r.tip.Qp);
      K.text(40, 28, 'Địa tầng và hình trụ lỗ khoan', { fill: C.muted, 'font-size': 20 }); K.text(300, 28, 'Sức kháng sau khi nhân φ (kN)', { fill: C.muted, 'font-size': 20 });
      r.rows.forEach(function (q, i) {
        var ya = y0 + z * sc, h = q.h * sc;
        K.el('rect', { x: 30, y: ya, width: 190, height: h, fill: q.t === 's' ? C.yellow : C.soil, 'fill-opacity': q.t === 's' ? 0.35 : 1, stroke: C.muted });
        K.text(36, ya + Math.min(h - 4, 22), 'L' + (i + 1) + ' ' + (q.t === 's' ? 'cát' : 'sét') + ' N=' + q.N, { fill: C.text, 'font-size': 18 });
        var w = 380 * q.ph * q.Qs / mx;
        K.el('rect', { x: 300, y: ya + 2, width: Math.max(w, 1), height: Math.max(h - 4, 3), fill: C.blue, 'fill-opacity': 0.75 });
        K.text(306 + w, ya + Math.min(h / 2 + 7, h), f(q.ph * q.Qs, 0), { fill: C.text, 'font-size': 18 });
        z += q.h;
      });
      var wsh = Math.max(30, Math.min(90, st.D * 40));
      K.el('rect', { x: 120 - wsh / 2, y: y0, width: wsh, height: hh + 2, fill: C.concrete2, stroke: C.text, 'stroke-width': 2, 'fill-opacity': 0.9 });
      if (st.top > 0) K.el('rect', { x: 120 - wsh / 2, y: y0, width: wsh, height: Math.min(st.top, r.L) * sc, fill: 'none', stroke: C.red, 'stroke-dasharray': '5 4' });
      K.text(40, y0 + hh + 24, 'bỏ qua ma sát ' + f(st.top, 1) + ' m đầu (sét)', { fill: C.red, 'font-size': 17 });
      var wt = 380 * r.tip.ph * r.tip.Qp / mx;
      K.el('rect', { x: 300, y: y0 + hh + 6, width: Math.max(wt, 1), height: 22, fill: C.orange, 'fill-opacity': 0.85 });
      K.text(306 + wt, y0 + hh + 24, 'mũi: ' + f(r.tip.ph * r.tip.Qp, 0), { fill: C.text, 'font-size': 18 });
      K.text(30, y0 + hh + 50, 'L = ' + f(r.L, 2) + ' m, D = ' + f(st.D, 2) + ' m, chu vi ' + f(r.P, 2) + ' m, Ap = ' + f(r.A, 4) + ' m²', { fill: C.muted, 'font-size': 18 });
      r.rows.forEach(function (q, i) {
        out('L' + (i + 1), (q.t === 's' ? 'β ' + f(q.be, 3) : 'α ' + f(q.al, 2)) + ' ; ' + f(q.qs, 4) + ' ; ' + f(q.Qs, 1));
      });
      out('Qs', f(r.Qs, 1) + ' kN'); out('phQs', f(r.phQs, 1) + ' kN');
      out('qp', f(r.tip.qp, 3) + ' MPa' + (r.tip.t === 'c' ? ' (Nc = ' + f(r.tip.Nc, 2) + ')' : ' (0,057·N60)'));
      out('Qp', f(r.tip.Qp, 1) + ' kN'); out('phQp', f(r.tip.ph * r.tip.Qp, 1) + ' kN'); out('QR', f(r.Rn, 1) + ' kN');
      out('chk', r.Rn >= st.Pu ? 'Đạt (' + f(r.Rn / st.Pu, 2) + ' lần)' : 'Không đạt: tăng chiều dài hoặc đường kính');
      st.r = r; st.QR = r.Rn;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
