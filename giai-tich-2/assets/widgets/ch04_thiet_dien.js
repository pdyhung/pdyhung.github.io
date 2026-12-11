/* ch04_thiet_dien — thể tích vật thể có thiết diện đã biết (3D).
   data-mode="vuong": hình vuông, hình chữ nhật (chiều cao h hoặc k·s).  data-mode="tamgiac": tam giác đều, vuông cân, nửa hình tròn, tam giác cân cao h.
   Đáy là miền phẳng g(x) ≤ y ≤ f(x), a ≤ x ≤ b; thiết diện vuông góc với Ox, có một cạnh (đường kính) s = f − g nằm trên đáy. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs, swap) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 160, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } if (swap) { this.dataX = Y; this.dataY = X; } else { this.dataX = X; this.dataY = Y; } }; return c; }

  var BASE = {
    tron: { t: 'Hình tròn x² + y² ≤ 4', f: function (x) { return Math.sqrt(Math.max(0, 4 - x * x)); }, g: function (x) { return -Math.sqrt(Math.max(0, 4 - x * x)); }, a: -2, b: 2 },
    parab: { t: 'Miền 0 ≤ y ≤ 4 − x²', f: function (x) { return Math.max(0, 4 - x * x); }, g: function () { return 0; }, a: -2, b: 2 },
    can: { t: 'Miền 0 ≤ y ≤ √x, 0 ≤ x ≤ 4', f: function (x) { return Math.sqrt(Math.max(0, x)); }, g: function () { return 0; }, a: 0, b: 4 },
    tg: { t: 'Tam giác 0 ≤ y ≤ 3 − x, 0 ≤ x ≤ 3', f: function (x) { return Math.max(0, 3 - x); }, g: function () { return 0; }, a: 0, b: 3 },
    hai: { t: 'Miền x² ≤ y ≤ 2x, 0 ≤ x ≤ 2', f: function (x) { return 2 * x; }, g: function (x) { return x * x; }, a: 0, b: 2 }
  };
  var SQ3 = Math.sqrt(3);
  var SECS = {
    vuong: {
      vuong: { t: 'Hình vuông cạnh s', A: function (s) { return s * s; }, k: 's²', poly: function (g, f) { var s = f - g; return [[g, 0], [f, 0], [f, s], [g, s]]; } },
      cn_h: { t: 'Hình chữ nhật đáy s, cao h (nhập h)', A: function (s, h) { return s * h; }, k: 's·h', poly: function (g, f, h) { return [[g, 0], [f, 0], [f, h], [g, h]]; } },
      cn_k: { t: 'Hình chữ nhật đáy s, cao h·s (nhập h)', A: function (s, h) { return h * s * s; }, k: 'h·s²', poly: function (g, f, h) { var s = f - g; return [[g, 0], [f, 0], [f, h * s], [g, h * s]]; } }
    },
    tamgiac: {
      deu: { t: 'Tam giác đều cạnh s', A: function (s) { return SQ3 / 4 * s * s; }, k: '(√3/4)·s²', poly: function (g, f) { var s = f - g; return [[g, 0], [f, 0], [(f + g) / 2, s * SQ3 / 2]]; } },
      vc: { t: 'Tam giác vuông cân, cạnh góc vuông s', A: function (s) { return s * s / 2; }, k: 's²/2', poly: function (g, f) { var s = f - g; return [[g, 0], [f, 0], [g, s]]; } },
      vch: { t: 'Tam giác vuông cân, cạnh huyền s', A: function (s) { return s * s / 4; }, k: 's²/4', poly: function (g, f) { var s = f - g; return [[g, 0], [f, 0], [(f + g) / 2, s / 2]]; } },
      nua: { t: 'Nửa hình tròn đường kính s', A: function (s) { return PI * s * s / 8; }, k: 'πs²/8', poly: function (g, f) { var c = (f + g) / 2, r = (f - g) / 2, p = []; for (var i = 0; i <= 32; i++) { var t = PI * i / 32; p.push([c + r * Math.cos(t), r * Math.sin(t)]); } return p; } },
      can: { t: 'Tam giác cân đáy s, cao h (nhập h)', A: function (s, h) { return s * h / 2; }, k: 's·h/2', poly: function (g, f, h) { return [[g, 0], [f, 0], [(f + g) / 2, h]]; } }
    }
  };
  GeoWidget.register('ch04_thiet_dien', function (ui, el) {
    var mode = el.getAttribute('data-mode') === 'tamgiac' ? 'tamgiac' : 'vuong', SEC = SECS[mode];
    var b0 = el.getAttribute('data-base') || 'tron', s0 = Object.keys(SEC)[0];
    var st = { base: b0, sec: s0, h: 1, n: 10, x: (BASE[b0].a + BASE[b0].b) / 2 + 0.3 };
    var bs = function () { return BASE[st.base]; }, sc = function () { return SEC[st.sec]; };
    function s(x) { return Math.max(0, bs().f(x) - bs().g(x)); }
    function Ax(x) { return sc().A(s(x), st.h); }
    function V() { return simpson(Ax, bs().a, bs().b, 800); }
    function Vn() { var o = bs(), dx = (o.b - o.a) / st.n, t = 0; for (var i = 0; i < st.n; i++) t += Ax(o.a + (i + 0.5) * dx) * dx; return t; }
    var selB = ui.select({ label: 'Đáy của vật thể', value: st.base, options: Object.keys(BASE).map(function (k) { return [k, BASE[k].t]; }), onChange: function (x) { st.base = x; st.x = (BASE[x].a + BASE[x].b) / 2 + 0.3; build(true); } });
    var selS = ui.select({ label: 'Thiết diện vuông góc với Ox', value: st.sec, options: Object.keys(SEC).map(function (k) { return [k, SEC[k].t]; }), onChange: function (x) { st.sec = x; build(false); } });
    var grp = ui.group('Tham số (nhập số)');
    var nh = ui.number({ label: 'h (cho thiết diện có h)', value: st.h, min: 0.1, max: 5, step: 0.1, onChange: function (x) { st.h = Math.max(0.1, Math.min(5, x)); nh.value = st.h; build(false); } }, grp);
    var sX = ui.slider({ label: 'Vị trí lát cắt x', min: -2, max: 4, step: 0.01, value: st.x, decimals: 2, onInput: function (x) { st.x = Math.max(bs().a, Math.min(bs().b, x)); if (x !== st.x) sX.set(st.x); slice(); } });
    var sN = ui.slider({ label: 'Số lát mỏng n', min: 1, max: 80, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = x; build(false); } });
    var row = ui.row();
    ui.button(row, 'n = 80', function () { st.n = 80; sN.set(80); build(false); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.base = b0; st.sec = s0; st.h = 1; st.n = 10; st.x = (BASE[b0].a + BASE[b0].b) / 2 + 0.3; selB.value = b0; selS.value = s0; nh.value = 1; sN.set(10); build(true); }, 'btn secondary');
    var out = ui.readout([['x', 'Lát cắt tại x'], ['s', 'Cạnh đáy s(x) = f − g'], ['k', 'Diện tích thiết diện S'], ['A', 'S(x) tại lát cắt'], ['Vn', 'Tổng n lát Σ S·Δx'], ['V', 'Thể tích V = ∫ S(x) dx']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.4, 3.0, 5.0], aria: 'Vật thể dựng trên một miền phẳng, các thiết diện vuông góc với trục Ox' });
    var world = null, cut = null;
    function shapeMesh(poly, depth, color, opacity) {
      var sh = new THREE.Shape(poly.map(function (q) { return new THREE.Vector2(q[0], q[1]); }));
      var m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: depth, bevelEnabled: false }), S.mat(color, opacity));
      m.rotation.y = PI / 2;   // (u, v, z cục bộ) ↦ (X = z, Y = v, Z = −u): y toán ↦ −Z, độ cao ↦ Y
      return m;
    }
    function readouts() {
      var x = st.x;
      out('x', F(x, 2)); out('s', F(s(x), 3)); out('k', 'S = ' + sc().k + (/h/.test(sc().k) ? ' (h = ' + F(st.h, 2) + ')' : ''));
      out('A', F(Ax(x), 4)); out('Vn', F(Vn(), 4) + ' (n = ' + st.n + ')'); out('V', F(V(), 4));
    }
    function slice() {
      readouts();
      if (!S || !world) return;
      if (cut) { world.remove(cut); S.dispose(cut); }
      cut = new THREE.Group();
      var x = st.x, o = bs();
      if (s(x) > 1e-6) { var m = shapeMesh(sc().poly(o.g(x), o.f(x), st.h), 0.03 * S.K, 0xff7a1a, 1); m.position.x = x - 0.015 * S.K; cut.add(m); }
      cut.add(S.label('x = ' + F(x, 2), [x, -0.3 * S.K, -o.g(x) + 0.35 * S.K]));
      world.add(cut);
    }
    function build(reset) {
      st.x = Math.max(bs().a, Math.min(bs().b, st.x)); sX.set(st.x);
      readouts();
      if (!S) return;
      S.dispose(world);
      world = new THREE.Group(); S.scene.add(world); cut = null;
      var o = bs(), dx = (o.b - o.a) / st.n, i, x, ymax = 0, hmax = 0;
      for (i = 0; i <= 100; i++) { x = o.a + (o.b - o.a) * i / 100; ymax = Math.max(ymax, Math.abs(o.f(x)), Math.abs(o.g(x))); var pp = sc().poly(o.g(x), o.f(x), st.h); pp.forEach(function (q) { hmax = Math.max(hmax, q[1]); }); }
      var ext = Math.hypot((o.b - o.a) / 2, ymax, hmax) * 1.05;
      S.setView(ext, 0, { reset: reset, targetY: hmax / 3 });
      world.position.x = -(o.a + o.b) / 2;
      var bp = []; for (i = 0; i <= 80; i++) { x = o.a + (o.b - o.a) * i / 80; bp.push(new THREE.Vector2(x, o.f(x))); }
      for (i = 80; i >= 0; i--) { x = o.a + (o.b - o.a) * i / 80; bp.push(new THREE.Vector2(x, o.g(x))); }
      var base = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(bp)), new THREE.MeshBasicMaterial({ color: 0x2da44e, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
      base.rotation.x = -PI / 2; world.add(base);
      world.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(bp.map(function (p) { return new THREE.Vector3(p.x, 0.002, -p.y); })), new THREE.LineBasicMaterial({ color: 0x1a7f37 })));
      world.add(S.line([o.a - 0.6 * S.K, 0, 0], [o.b + 0.6 * S.K, 0, 0], { color: 0xcf222e }));
      world.add(S.label('x', [o.b + 0.75 * S.K, 0, 0]));
      for (i = 0; i < st.n; i++) {
        var xm = o.a + (i + 0.5) * dx;
        if (s(xm) < 1e-6) continue;
        var m = shapeMesh(sc().poly(o.g(xm), o.f(xm), st.h), dx * 0.96, 0x4f8cff, 0.55);
        m.position.x = o.a + i * dx + dx * 0.02; world.add(m);
      }
      slice();
    }
    el.__debug = function () { return { st: st, V: V(), Vn: Vn(), A: Ax(st.x) }; };
    if (S) S.onTheme(function () { build(false); });
    build(true);
  });
})();
