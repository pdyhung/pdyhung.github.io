/* ch04_tron_xoay — vật tròn xoay: phương pháp đĩa (data-mode="disk") và vòng đệm (data-mode="washer"),
   trục quay nằm ngang y = k hoặc thẳng đứng x = k. Mỗi miền mô tả theo biến u dọc trục quay: u = x (trục ngang) hoặc u = y (trục đứng),
   giữa hai "đường biên" f(u), g(u) (với phương pháp đĩa, g chính là trục quay). */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs, swap) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 160, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } if (swap) { this.dataX = Y; this.dataY = X; } else { this.dataX = X; this.dataY = Y; } }; return c; }

  var SETS = {
    disk: {
      d1: { ax: 'x', t: 'y = x², 0 ≤ x ≤ 2, quanh trục y = k', f: function (x) { return x * x; }, a: 0, b: 2, k: 0 },
      d2: { ax: 'x', t: 'y = √(9 − x²) (nửa hình tròn), quanh y = k', f: function (x) { return Math.sqrt(Math.max(0, 9 - x * x)); }, a: -3, b: 3, k: 0 },
      d3: { ax: 'y', t: 'x = √y (từ y = x²), 0 ≤ y ≤ 4, quanh x = k', f: function (y) { return Math.sqrt(Math.max(0, y)); }, a: 0, b: 4, k: 0 },
      d4: { ax: 'x', t: 'Miền x² ≤ y ≤ 1 quanh y = 1', f: function (x) { return x * x; }, a: -1, b: 1, k: 1 },
      d5: { ax: 'y', t: 'x = eʸ (từ y = ln x), 0 ≤ y ≤ 1, quanh x = k', f: function (y) { return Math.exp(y); }, a: 0, b: 1, k: 0 }
    },
    washer: {
      w1: { ax: 'x', t: 'Giữa y = x và y = x²/2, quanh y = k', f: function (x) { return x; }, g: function (x) { return x * x / 2; }, a: 0, b: 2, k: 0 },
      w2: { ax: 'y', t: 'Giữa x = √y và x = y/2, quanh x = k', f: function (y) { return Math.sqrt(Math.max(0, y)); }, g: function (y) { return y / 2; }, a: 0, b: 4, k: 0 },
      w3: { ax: 'x', t: 'Giữa y = 1 và y = x², quanh y = k', f: function () { return 1; }, g: function (x) { return x * x; }, a: -1, b: 1, k: -1 },
      w4: { ax: 'y', t: 'Giữa x = √y và x = y, quanh x = k', f: function (y) { return Math.sqrt(Math.max(0, y)); }, g: function (y) { return y; }, a: 0, b: 1, k: -1 },
      w5: { ax: 'y', t: 'Giữa x = 2 và x = √y (0 ≤ y ≤ 4), quanh x = k', f: function () { return 2; }, g: function (y) { return Math.sqrt(Math.max(0, y)); }, a: 0, b: 4, k: 3 }
    }
  };
  GeoWidget.register('ch04_tron_xoay', function (ui, el) {
    var mode = el.getAttribute('data-mode') === 'washer' ? 'washer' : 'disk', L = SETS[mode];
    var k0 = el.getAttribute('data-set') || Object.keys(L)[0];
    var st = { s: k0, a: L[k0].a, b: L[k0].b, k: L[k0].k, u: (L[k0].a + L[k0].b) / 2 + 0.15, phi: 2 * PI, playing: false };
    var cur = function () { return L[st.s]; };
    var hz = function () { return cur().ax === 'x'; };
    var f = function (u) { return cur().f(u); };
    var g = function (u) { return mode === 'disk' ? st.k : cur().g(u); };
    function R(u) { return Math.max(Math.abs(f(u) - st.k), Math.abs(g(u) - st.k)); }
    function r(u) { var p = f(u) - st.k, q = g(u) - st.k; return p * q <= 0 ? 0 : Math.min(Math.abs(p), Math.abs(q)); }
    function A(u) { return PI * (R(u) * R(u) - r(u) * r(u)); }
    function V() { return simpson(A, st.a, st.b, 800); }
    function crosses() { for (var i = 1; i < 200; i++) { var u = st.a + (st.b - st.a) * i / 200; if ((f(u) - st.k) * (g(u) - st.k) < -1e-9) return true; } return false; }
    var sel = ui.select({ label: 'Miền phẳng và trục quay', value: st.s, options: Object.keys(L).map(function (k) { return [k, L[k].t]; }), onChange: function (x) { st.s = x; st.a = L[x].a; st.b = L[x].b; st.k = L[x].k; st.u = (st.a + st.b) / 2 + 0.15; sync(); build(true); } });
    var grp = ui.group('Cận và trục quay (nhập số)');
    var na = ui.number({ label: 'Cận dưới', value: st.a, min: -10, max: 10, step: 0.1, onChange: function (x) { st.a = Math.min(x, st.b - 0.05); sync(); build(false); } }, grp);
    var nb = ui.number({ label: 'Cận trên', value: st.b, min: -10, max: 10, step: 0.1, onChange: function (x) { st.b = Math.max(x, st.a + 0.05); sync(); build(false); } }, grp);
    var nk = ui.number({ label: 'k (trục quay)', value: st.k, min: -5, max: 5, step: 0.5, onChange: function (x) { st.k = x; build(false); } }, grp);
    var sU = ui.slider({ label: 'Vị trí lát cắt', min: -3, max: 4, step: 0.01, value: st.u, decimals: 2, onInput: function (x) { st.u = Math.max(st.a, Math.min(st.b, x)); slice(); } });
    var sPhi = ui.slider({ label: 'Góc đã quay', min: 0, max: 360, step: 1, value: 360, decimals: 0, unit: '°', onInput: function (x) { st.phi = x * PI / 180; st.playing = false; playBtn.textContent = '▶ Quay từ 0°'; sweep(); } });
    var row = ui.row();
    var playBtn = ui.button(row, '▶ Quay từ 0°', function () { if (st.playing) { st.playing = false; playBtn.textContent = '▶ Quay từ 0°'; } else { st.playing = true; st.phi = 0; st.t0 = performance.now(); playBtn.textContent = '⏸ Tạm dừng'; } });
    ui.button(row, '↺ Đặt lại', function () { st.s = k0; sel.value = k0; st.a = L[k0].a; st.b = L[k0].b; st.k = L[k0].k; st.u = (st.a + st.b) / 2 + 0.15; st.phi = 2 * PI; sPhi.set(360); sync(); build(true); }, 'btn secondary');
    var out = ui.readout(mode === 'disk'
      ? [['ax', 'Trục quay'], ['u', 'Lát cắt tại'], ['R', 'Bán kính R'], ['A', 'Diện tích đĩa πR²'], ['V', 'Thể tích V'], ['Vp', 'V : π'], ['part', 'Thể tích đã quét']]
      : [['ax', 'Trục quay'], ['u', 'Lát cắt tại'], ['R', 'Bán kính ngoài R'], ['r', 'Bán kính trong r'], ['A', 'Diện tích π(R² − r²)'], ['V', 'Thể tích V'], ['Vp', 'V : π'], ['part', 'Thể tích đã quét']]);
    var note = document.createElement('div'); note.className = 'ctl-note'; ui.side.appendChild(note);
    var S = GeoWidget.scene3d(ui, { cam: [2.6, 2.2, 5.6], aria: 'Miền phẳng quay quanh một trục tạo thành vật tròn xoay, có lát cắt ' + (mode === 'disk' ? 'hình đĩa' : 'hình vòng đệm') });
    var world = null, lathe = null, blade = null, cut = null;
    function sync() { na.value = +st.a.toFixed(4); nb.value = +st.b.toFixed(4); nk.value = st.k; st.u = Math.max(st.a, Math.min(st.b, st.u)); sU.set(st.u); }
    function readouts() {
      var u = st.u, v = V(), w = hz() ? 'x' : 'y';
      out('ax', (hz() ? 'y = ' : 'x = ') + F(st.k, 2) + (hz() ? ' (nằm ngang, lấy tích phân theo x)' : ' (thẳng đứng, lấy tích phân theo y)'));
      out('u', w + ' = ' + F(u, 2)); out('R', F(R(u), 3)); if (mode !== 'disk') out('r', F(r(u), 3));
      out('A', F(A(u), 4)); out('V', F(v, 4)); out('Vp', F(v / PI, 4));
      out('part', F(v * st.phi / (2 * PI), 3) + ' (' + Math.round(st.phi * 180 / PI) + '°)');
      note.textContent = crosses() ? 'Chú ý: trục quay đang cắt qua miền phẳng; khi đó phải chia miền, bảng số đo chỉ tính phần quét ngoài cùng.' : (mode === 'disk' ? 'Lát cắt vuông góc với trục quay là một hình tròn (đĩa).' : 'Lát cắt vuông góc với trục quay là một vòng đệm: đĩa lớn bỏ đi đĩa nhỏ.');
    }
    function prof() { var n = 80, p = [], i, u; for (i = 0; i <= n; i++) { u = st.a + (st.b - st.a) * i / n; p.push(new THREE.Vector2(Math.max(R(u), 1e-6), u)); } for (i = n; i >= 0; i--) { u = st.a + (st.b - st.a) * i / n; p.push(new THREE.Vector2(Math.max(r(u), 1e-6), u)); } p.push(p[0].clone()); return p; }
    function sweep() {
      readouts();
      if (!S || !world) return;
      if (lathe) { world.remove(lathe); lathe.geometry.dispose(); }
      var phi = Math.max(1e-3, st.phi), sg = hz() ? -1 : 1;
      lathe = new THREE.Mesh(new THREE.LatheGeometry(prof(), Math.max(3, Math.round(96 * phi / (2 * PI))), sg * PI / 2, phi), S.mat(0x4f8cff, 0.4));
      world.add(lathe);
      blade.rotation.y = phi;
    }
    function slice() {
      readouts();
      if (!S || !world) return;
      if (cut) S.dispose(cut);
      cut = new THREE.Group();
      var u = st.u, Ro = R(u), ri = r(u);
      if (Ro > 1e-4) {
        var ring = new THREE.Mesh(new THREE.RingGeometry(Math.max(ri, 1e-4), Ro, 64, 1), new THREE.MeshBasicMaterial({ color: 0xff7a1a, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false }));
        ring.rotation.x = -PI / 2; ring.position.y = u; cut.add(ring);
        [Ro, ri].forEach(function (rad, j) { if (rad < 1e-4) return; var pts = []; for (var i = 0; i <= 64; i++) { var t = 2 * PI * i / 64; pts.push(new THREE.Vector3(rad * Math.cos(t), u, rad * Math.sin(t))); } cut.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: j ? 0xbf8700 : 0xc2410c }))); });
      }
      world.add(cut);
    }
    function build(reset) {
      readouts();
      if (!S) return;
      S.dispose(world);
      world = new THREE.Group(); S.scene.add(world); lathe = null; cut = null;
      var sg = hz() ? -1 : 1, i, u, rmax = 0;
      for (i = 0; i <= 100; i++) { u = st.a + (st.b - st.a) * i / 100; rmax = Math.max(rmax, R(u)); }
      var ext = Math.hypot((st.b - st.a) / 2, rmax) * 1.05;
      if (hz()) { world.rotation.z = -PI / 2; world.position.x = -(st.a + st.b) / 2; S.setView(ext, -rmax, { reset: reset }); }
      else { world.position.y = -st.a; S.setView(ext, 0, { reset: reset, targetY: (st.b - st.a) / 2 }); }
      var pad = 0.5 * S.K;
      world.add(S.line([0, st.a - pad, 0], [0, st.b + pad, 0], { dashed: true, color: 0xcf222e }));
      world.add(S.label((hz() ? 'trục y = ' : 'trục x = ') + F(st.k, 2), [hz() ? -0.3 * S.K : 0.3 * S.K, st.b + pad + 0.35 * S.K, 0]));
      var bp = [];
      for (i = 0; i <= 80; i++) { u = st.a + (st.b - st.a) * i / 80; bp.push(new THREE.Vector2(sg * (f(u) - st.k), u)); }
      for (i = 80; i >= 0; i--) { u = st.a + (st.b - st.a) * i / 80; bp.push(new THREE.Vector2(sg * (g(u) - st.k), u)); }
      var shg = new THREE.ShapeGeometry(new THREE.Shape(bp));
      world.add(new THREE.Mesh(shg, new THREE.MeshBasicMaterial({ color: 0x2da44e, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })));
      blade = new THREE.Group();
      blade.add(new THREE.Mesh(shg, new THREE.MeshBasicMaterial({ color: 0x2da44e, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 })));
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
    el.__debug = function () { return { st: st, V: V(), A: A(st.u) }; };
    sync(); build(true);
  });
})();
