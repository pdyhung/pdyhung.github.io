/* ch11_tron_xoay — thể tích vật tròn xoay: phương pháp đĩa (data-mode="disk") và vòng đệm (data-mode="washer").
   Miền phẳng giữa y = f(x) và y = g(x), a ≤ x ≤ b, quay quanh đường thẳng y = k (song song Ox). */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } this.dataX = X; this.dataY = Y; }; return c; }

  var SETS = {
    disk: {
      d1: { t: 'y = √x, 0 ≤ x ≤ 4', f: function (x) { return Math.sqrt(Math.max(0, x)); }, a: 0, b: 4 },
      d2: { t: 'y = x/2, 0 ≤ x ≤ 4 (hình nón)', f: function (x) { return x / 2; }, a: 0, b: 4 },
      d3: { t: 'y = sin x, 0 ≤ x ≤ π', f: function (x) { return Math.sin(x); }, a: 0, b: PI },
      d4: { t: 'y = √(4 − x²), −2 ≤ x ≤ 2 (hình cầu)', f: function (x) { return Math.sqrt(Math.max(0, 4 - x * x)); }, a: -2, b: 2 },
      d5: { t: 'y = x², 0 ≤ x ≤ 1,5', f: function (x) { return x * x; }, a: 0, b: 1.5 }
    },
    washer: {
      w1: { t: 'giữa y = x và y = x², 0 ≤ x ≤ 1', f: function (x) { return x; }, g: function (x) { return x * x; }, a: 0, b: 1 },
      w2: { t: 'giữa y = √x và y = x/2, 0 ≤ x ≤ 4', f: function (x) { return Math.sqrt(Math.max(0, x)); }, g: function (x) { return x / 2; }, a: 0, b: 4 },
      w3: { t: 'giữa y = 3 và y = x² + 1, −√2 ≤ x ≤ √2', f: function () { return 3; }, g: function (x) { return x * x + 1; }, a: -Math.SQRT2, b: Math.SQRT2 },
      w4: { t: 'giữa y = 2 + sin x và y = 1, 0 ≤ x ≤ 2π', f: function (x) { return 2 + Math.sin(x); }, g: function () { return 1; }, a: 0, b: 2 * PI }
    }
  };
  GeoWidget.register('ch11_tron_xoay', function (ui, el) {
    var mode = el.getAttribute('data-mode') === 'washer' ? 'washer' : 'disk', L = SETS[mode], k0 = Object.keys(L)[0];
    var st = { k: k0, a: L[k0].a, b: L[k0].b, ax: 0, x: (L[k0].a + L[k0].b) / 2 + 0.3, phi: 2 * PI, playing: false };
    var cur = function () { return L[st.k]; };
    var f = function (x) { return cur().f(x); };
    var g = function (x) { return mode === 'disk' ? st.ax : cur().g(x); };
    function R(x) { return Math.max(Math.abs(f(x) - st.ax), Math.abs(g(x) - st.ax)); }
    function r(x) { var p = f(x) - st.ax, q = g(x) - st.ax; return p * q <= 0 ? 0 : Math.min(Math.abs(p), Math.abs(q)); }
    function A(x) { return PI * (R(x) * R(x) - r(x) * r(x)); }
    function V() { return simpson(A, st.a, st.b, 800); }
    function crosses() { if (mode === 'disk') return false; for (var i = 0; i <= 200; i++) { var x = st.a + (st.b - st.a) * i / 200; if ((f(x) - st.ax) * (g(x) - st.ax) < -1e-9) return true; } return false; }
    var sel = ui.select({ label: mode === 'disk' ? 'Đường cong (miền giữa đường cong và trục quay)' : 'Miền phẳng', value: st.k, options: Object.keys(L).map(function (k) { return [k, L[k].t]; }), onChange: function (x) { st.k = x; st.a = L[x].a; st.b = L[x].b; st.x = (st.a + st.b) / 2 + 0.2; sync(); build(true); } });
    var grp = ui.group('Cận và trục quay (nhập số)');
    var na = ui.number({ label: 'a', value: +st.a.toFixed(4), min: -10, max: 10, step: 0.1, onChange: function (x) { st.a = x; if (st.b <= st.a + 0.05) st.b = st.a + 0.05; sync(); build(false); } }, grp);
    var nb = ui.number({ label: 'b', value: +st.b.toFixed(4), min: -10, max: 10, step: 0.1, onChange: function (x) { st.b = Math.max(x, st.a + 0.05); sync(); build(false); } }, grp);
    var nk = ui.number({ label: 'Trục quay y = k', value: st.ax, min: -5, max: 5, step: 0.5, onChange: function (x) { st.ax = x; build(false); } }, grp);
    var sX = ui.slider({ label: 'Vị trí lát cắt x', min: -3, max: 7, step: 0.01, value: st.x, decimals: 2, onInput: function (x) { st.x = Math.max(st.a, Math.min(st.b, x)); slice(); } });
    var sPhi = ui.slider({ label: 'Góc đã quay', min: 0, max: 360, step: 1, value: 360, decimals: 0, unit: '°', onInput: function (x) { st.phi = x * PI / 180; st.playing = false; sweep(); } });
    var row = ui.row();
    var playBtn = ui.button(row, '▶ Quay từ 0°', function () { if (st.playing) { st.playing = false; playBtn.textContent = '▶ Quay từ 0°'; } else { st.playing = true; st.phi = 0; st.t0 = performance.now(); playBtn.textContent = '⏸ Tạm dừng'; } });
    ui.button(row, '↺ Đặt lại', function () { st.k = k0; sel.value = k0; st.a = L[k0].a; st.b = L[k0].b; st.ax = 0; st.x = (st.a + st.b) / 2 + 0.3; st.phi = 2 * PI; sPhi.set(360); sync(); build(true); }, 'btn secondary');
    var out = ui.readout(mode === 'disk'
      ? [['x', 'Lát cắt tại x'], ['R', 'Bán kính R = |f − k|'], ['A', 'Diện tích đĩa πR²'], ['V', 'Thể tích V = π∫R² dx'], ['Vp', 'V : π'], ['part', 'Thể tích đã quét']]
      : [['x', 'Lát cắt tại x'], ['R', 'Bán kính ngoài R'], ['r', 'Bán kính trong r'], ['A', 'Diện tích π(R² − r²)'], ['V', 'V = π∫(R² − r²) dx'], ['Vp', 'V : π'], ['part', 'Thể tích đã quét']]);
    var note = document.createElement('div'); note.className = 'ctl-note'; ui.side.appendChild(note);
    var S = GeoWidget.scene3d(ui, { cam: [2.6, 2.2, 5.6], aria: 'Miền phẳng quay quanh trục tạo thành vật tròn xoay, có lát cắt ' + (mode === 'disk' ? 'hình đĩa' : 'hình vòng đệm') });
    var world = null, lathe = null, blade = null, cut = null;
    function sync() { na.value = +st.a.toFixed(4); nb.value = +st.b.toFixed(4); nk.value = st.ax; st.x = Math.max(st.a, Math.min(st.b, st.x)); sX.set(st.x); }
    function readouts() {
      var x = st.x, v = V();
      out('x', F(x, 2)); out('R', F(R(x), 3)); if (mode !== 'disk') out('r', F(r(x), 3));
      out('A', F(A(x), 4)); out('V', F(v, 4)); out('Vp', F(v / PI, 4));
      out('part', F(v * st.phi / (2 * PI), 3) + ' (' + Math.round(st.phi * 180 / PI) + '°)');
      note.textContent = crosses() ? 'Chú ý: trục quay cắt miền phẳng, công thức vòng đệm phải chia miền ra (bảng số đo vẫn tính đúng phần quét được ngoài cùng).' : (mode === 'disk' ? 'Lát cắt vuông góc với trục quay là một hình tròn (đĩa).' : 'Lát cắt vuông góc với trục quay là một vòng đệm: đĩa lớn trừ đĩa nhỏ.');
    }
    function prof() {   // mặt cắt (bán kính, x) dùng cho LatheGeometry: ngoài từ a → b, trong từ b → a
      var n = 80, p = [], i, x;
      for (i = 0; i <= n; i++) { x = st.a + (st.b - st.a) * i / n; p.push(new THREE.Vector2(Math.max(R(x), 1e-6), x)); }
      for (i = n; i >= 0; i--) { x = st.a + (st.b - st.a) * i / n; p.push(new THREE.Vector2(Math.max(r(x), 1e-6), x)); }
      p.push(p[0].clone()); return p;
    }
    function sweep() {
      readouts();
      if (!S || !world) return;
      if (lathe) { world.remove(lathe); lathe.geometry.dispose(); }
      var phi = Math.max(1e-3, st.phi);
      lathe = new THREE.Mesh(new THREE.LatheGeometry(prof(), Math.max(3, Math.round(96 * phi / (2 * PI))), -PI / 2, phi), S.mat(0x4f8cff, 0.4));
      world.add(lathe);
      blade.rotation.y = phi;
    }
    function slice() {
      readouts();
      if (!S || !world) return;
      if (cut) S.dispose(cut);
      cut = new THREE.Group();
      var x = st.x, Ro = R(x), ri = r(x);
      if (Ro > 1e-4) {
        var ring = new THREE.Mesh(new THREE.RingGeometry(Math.max(ri, 1e-4), Ro, 64, 1), new THREE.MeshBasicMaterial({ color: 0xff7a1a, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false }));
        ring.rotation.x = -PI / 2; ring.position.y = x; cut.add(ring);
        [Ro, ri].forEach(function (rad, j) { if (rad < 1e-4) return; var pts = []; for (var i = 0; i <= 64; i++) { var t = 2 * PI * i / 64; pts.push(new THREE.Vector3(rad * Math.cos(t), x, rad * Math.sin(t))); } cut.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: j ? 0xbf8700 : 0xc2410c }))); });
      }
      world.add(cut);
    }
    function build(reset) {
      readouts();
      if (!S) return;
      S.dispose(world);
      world = new THREE.Group(); S.scene.add(world); lathe = null; cut = null;
      world.rotation.z = -PI / 2;            // trục Y cục bộ ↦ trục X (trục quay nằm ngang)
      world.position.x = -(st.a + st.b) / 2;  // đặt giữa khung
      var rmax = 0, i, x; for (i = 0; i <= 100; i++) { x = st.a + (st.b - st.a) * i / 100; rmax = Math.max(rmax, R(x)); }
      var ext = Math.hypot((st.b - st.a) / 2, rmax) * 1.05;
      S.setView(ext, -rmax, { reset: reset });
      var pad = 0.5 * S.K;
      world.add(S.line([0, st.a - pad, 0], [0, st.b + pad, 0], { dashed: true, color: 0xcf222e }));
      world.add(S.label('trục y = ' + F(st.ax, 2), [-0.25 * S.K, st.b + pad + 0.35 * S.K, 0]));
      // miền phẳng ban đầu (có dấu: phía trên trục quay vẽ phía trên)
      var bp = [];
      for (i = 0; i <= 80; i++) { x = st.a + (st.b - st.a) * i / 80; bp.push(new THREE.Vector2(-(f(x) - st.ax), x)); }
      for (i = 80; i >= 0; i--) { x = st.a + (st.b - st.a) * i / 80; bp.push(new THREE.Vector2(-(g(x) - st.ax), x)); }
      var sg = new THREE.ShapeGeometry(new THREE.Shape(bp));
      var start = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: 0x2da44e, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
      world.add(start);
      blade = new THREE.Group();
      blade.add(new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: 0x2da44e, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 })));
      blade.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(bp.map(function (p) { return new THREE.Vector3(p.x, p.y, 0); })), new THREE.LineBasicMaterial({ color: 0x1a7f37 })));
      world.add(blade);
      sweep(); slice();
    }
    if (S) {
      S.onTheme(function () { build(false); });
      S.frame.push(function (t) {
        if (!st.playing) return;
        st.phi = Math.min(2 * PI, (t - st.t0) / 4000 * 2 * PI); sPhi.set(st.phi * 180 / PI); sweep();
        if (st.phi >= 2 * PI) { st.playing = false; playBtn.textContent = '▶ Quay từ 0°'; }
      });
    }
    el.__debug = function () { return { st: st, V: V(), A: A(st.x) }; };
    sync(); build(true);
  });
})();
