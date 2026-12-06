/* ch05_thau_kinh.js — Thấu kính mỏng (gần trục) và hệ hai thấu kính: 1/f = 1/d + 1/d′, k = −d′/d.
   Thấu kính 1 tại x = 0, vật ở x = −d, thấu kính 2 (tùy chọn) tại x = L; ánh sáng đi từ trái sang phải; đơn vị cm.
   Truy vết tia gần trục: sau thấu kính, độ dốc mới s′ = s − y/f. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch05_thau_kinh', function (ui, el) {
    var D0 = { t1: 'ht', F1: 10, d: 30, h: 4, two: false, t2: 'ht', F2: 10, L: 40 };
    var st = { t1: D0.t1, F1: D0.F1, d: D0.d, h: D0.h, two: D0.two, t2: D0.t2, F2: D0.F2, L: D0.L };
    var G = null, sF1, sd, sh, sF2, sL;
    function f1() { return st.t1 === 'ht' ? st.F1 : -st.F1; }
    function f2() { return st.t2 === 'ht' ? st.F2 : -st.F2; }
    function calc() {
      var fa = f1(), d = st.d, h = st.h, inf1 = Math.abs(d - fa) < 1e-6;
      var dp1 = inf1 ? null : d * fa / (d - fa), k1 = inf1 ? null : -dp1 / d;
      var two = st.two, L = st.L, fb = f2(), dp2 = null, k2 = null, inf2 = false, xImg = dp1, hImg = k1 === null ? null : k1 * h, k = k1;
      if (two && !inf1) {
        var d2 = L - dp1; inf2 = Math.abs(d2 - fb) < 1e-6;
        if (!inf2) { dp2 = d2 * fb / (d2 - fb); k2 = -dp2 / d2; k = k1 * k2; xImg = L + dp2; hImg = k * h; } else { xImg = null; hImg = null; k = null; }
      } else if (two) { xImg = null; hImg = null; k = null; }
      var slopes = [0, inf1 ? null : -h / (d - fa), -h / d], rays = [];
      slopes.forEach(function (s) {
        if (s === null) { rays.push(null); return; }
        var y1 = h + s * d, s1 = s - y1 / fa, o = { y1: y1, s1: s1 };
        if (two) { o.yL = y1 + s1 * L; o.s2 = s1 - o.yL / fb; }
        rays.push(o);
      });
      var near = Math.max(d, 2 * Math.abs(fa), two ? L + 2 * Math.abs(fb) : 0);
      var imgOn = xImg !== null && isFinite(xImg);
      var left = 1.1 * d + 0.08 * near + (imgOn && xImg < 0 ? Math.min(-xImg, 2 * near) : 0);
      var right = 1.1 * Math.max(imgOn && xImg > 0 ? Math.min(xImg, 3 * near) : 0, two ? L : 0, 2 * Math.abs(fa), 0.3 * d) + 0.08 * near;
      var Y = 1.3 * Math.max(h, hImg !== null ? Math.min(Math.abs(hImg), 3 * h) : h, 2);
      G = { f1: fa, f2: fb, d: d, h: h, two: two, L: L, inf1: inf1, dp1: dp1, k1: k1, inf2: inf2, dp2: dp2, k2: k2, k: k, xImg: xImg, hImg: hImg, rays: rays, left: left, right: right, Y: Y, imgOn: imgOn };
    }
    ui.select({ label: 'Thấu kính 1', value: st.t1, options: [['ht', 'Hội tụ (f > 0)'], ['pk', 'Phân kì (f < 0)']], onChange: function (v) { st.t1 = v; refresh(); } });
    sF1 = ui.slider({ label: 'Tiêu cự |f₁|', min: 5, max: 30, step: 1, value: st.F1, decimals: 0, unit: 'cm', onInput: function (v) { st.F1 = v; refresh(); } });
    sd = ui.slider({ label: 'Khoảng cách vật d', min: 2, max: 60, step: 1, value: st.d, decimals: 0, unit: 'cm', onInput: function (v) { st.d = v; refresh(); } });
    sh = ui.slider({ label: 'Chiều cao vật h', min: 1, max: 8, step: 0.5, value: st.h, decimals: 1, unit: 'cm', onInput: function (v) { st.h = v; refresh(); } });
    ui.checkbox('Thêm thấu kính thứ hai', false, function (v) { st.two = v; refresh(); });
    var sel2 = ui.select({ label: 'Thấu kính 2', value: st.t2, options: [['ht', 'Hội tụ'], ['pk', 'Phân kì']], onChange: function (v) { st.t2 = v; refresh(); } });
    sF2 = ui.slider({ label: 'Tiêu cự |f₂|', min: 5, max: 30, step: 1, value: st.F2, decimals: 0, unit: 'cm', onInput: function (v) { st.F2 = v; refresh(); } });
    sL = ui.slider({ label: 'Khoảng cách hai thấu kính L', min: 5, max: 80, step: 1, value: st.L, decimals: 0, unit: 'cm', onInput: function (v) { st.L = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st.t1 = D0.t1; st.F1 = D0.F1; st.d = D0.d; st.h = D0.h; st.two = D0.two; st.t2 = D0.t2; st.F2 = D0.F2; st.L = D0.L;
      sF1.set(D0.F1); sd.set(D0.d); sh.set(D0.h); sF2.set(D0.F2); sL.set(D0.L);
      ui.side.querySelectorAll('select').forEach(function (s) { s.value = 'ht'; });
      var cb = ui.side.querySelector('input[type=checkbox]'); if (cb) cb.checked = false;
      refresh();
    }, 'btn secondary');
    var out = ui.readout([['f', 'Tiêu cự f₁ ; độ tụ D₁'], ['d', 'Khoảng cách vật d'], ['dp', "Ảnh qua thấu kính 1: d′₁"], ['k1', 'Độ phóng đại k₁'], ['d2', 'Thấu kính 2: d₂ ; d′₂'], ['k', 'Độ phóng đại chung k'], ['hp', "Chiều cao ảnh cuối h′"], ['prop', 'Tính chất ảnh cuối']]);
    var B = GeoWidget.board2d(ui, { bbox: [-40, 8, 60, -8], axis: false, grid: false, keepAspect: false, aria: 'Ảnh tạo bởi thấu kính và hệ hai thấu kính: ba tia đặc biệt', hint: 'Đổi loại, f, d · bật thấu kính thứ hai để xem hệ hai thấu kính' });
    function propText() {
      if (G.xImg === null) return 'ảnh ở vô cực';
      var finalDp = G.two ? G.dp2 : G.dp1;
      return (finalDp > 0 ? 'ảnh thật' : 'ảnh ảo') + ', ' + (G.k < 0 ? 'ngược chiều' : 'cùng chiều') + ' so với vật, ' + (Math.abs(G.k) > 1.0005 ? 'lớn hơn vật' : Math.abs(G.k) < 0.9995 ? 'nhỏ hơn vật' : 'bằng vật');
    }
    function refresh() {
      calc();
      out('f', f(G.f1, 1) + ' cm ; D₁ = ' + f(100 / G.f1, 2) + ' dp'); out('d', f(G.d, 1) + ' cm');
      if (G.inf1) { out('dp', '∞'); out('k1', '∞'); } else { out('dp', f(G.dp1, 2) + ' cm'); out('k1', f(G.k1, 2)); }
      if (G.two && !G.inf1) out('d2', f(G.L - G.dp1, 2) + ' cm ; ' + (G.inf2 ? '∞' : f(G.dp2, 2) + ' cm')); else out('d2', G.two ? '–' : '(chưa dùng thấu kính 2)');
      out('k', G.k === null ? '∞' : f(G.k, 2)); out('hp', G.hImg === null ? '∞' : f(G.hImg, 2) + ' cm'); out('prop', propText());
      if (B && B.board) { B.board.setBoundingBox([-G.left, G.Y * 1.25, G.right, -G.Y * 1.15], false); B.board.update(); }
    }
    function draw(board, C) {
      calc();
      board.create('segment', [[function () { return -G.left; }, 0], [function () { return G.right; }, 0]], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      function lens(xf, ff, vis) {
        var sgn = function () { return ff() > 0 ? 1 : -1; };
        var a = function () { return 0.012 * (G.left + G.right); }, b = function () { return 0.1 * G.Y; };
        board.create('segment', [[xf, function () { return -G.Y; }], [xf, function () { return G.Y; }]], { strokeColor: C.text, strokeWidth: 4, fixed: true, highlight: false, visible: vis });
        [1, -1].forEach(function (e) {
          [-1, 1].forEach(function (w) {
            board.create('segment', [[xf, function () { return sgn() > 0 ? e * G.Y : e * (G.Y - b()); }], [function () { return xf() + w * a(); }, function () { return sgn() > 0 ? e * (G.Y - b()) : e * G.Y; }]], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false, visible: vis });
          });
        });
        board.create('point', [function () { return xf() - ff(); }, 0], { name: "F", size: 3, color: C.purple, fixed: true, visible: vis, label: { offset: [-4, -16], fontSize: 13 } });
        board.create('point', [function () { return xf() + ff(); }, 0], { name: "F′", size: 3, color: C.purple, fixed: true, visible: vis, label: { offset: [-4, -16], fontSize: 13 } });
      }
      lens(function () { return 0; }, function () { return G.f1; }, function () { return true; });
      lens(function () { return G.L; }, function () { return G.f2; }, function () { return G.two; });
      board.create('arrow', [[function () { return -G.d; }, 0], [function () { return -G.d; }, function () { return G.h; }]], { strokeColor: C.text, strokeWidth: 5, fixed: true, highlight: false });
      board.create('text', [function () { return -G.d; }, function () { return -G.Y * 0.12; }, 'vật'], { color: C.text, fontSize: 13, fixed: true });
      /* ảnh trung gian của thấu kính 1 khi có thấu kính 2 */
      var mid = function () { return G.two && !G.inf1 && Math.abs(G.dp1) < 6 * G.left; };
      board.create('arrow', [[function () { return mid() ? G.dp1 : 0; }, 0], [function () { return mid() ? G.dp1 : 0; }, function () { return mid() ? G.k1 * G.h : 0; }]], { strokeColor: C.muted, strokeWidth: 3, dash: 3, fixed: true, highlight: false, visible: mid });
      board.create('text', [function () { return mid() ? G.dp1 : 0; }, function () { return mid() ? (G.k1 * G.h > 0 ? G.k1 * G.h + G.Y * 0.06 : G.k1 * G.h - G.Y * 0.12) : 0; }, 'ảnh 1'], { color: C.muted, fontSize: 12, fixed: true, visible: mid });
      var imgOK = function () { return G.imgOn && G.xImg !== null && Math.abs(G.xImg) < 8 * (G.left + G.right); };
      var realF = function () { return G.two ? (G.dp2 !== null && G.dp2 > 0) : (G.dp1 !== null && G.dp1 > 0); };
      var ix = function () { return imgOK() ? G.xImg : 0; }, ih = function () { return imgOK() ? G.hImg : 0; };
      board.create('arrow', [[ix, 0], [ix, ih]], { strokeColor: C.purple, strokeWidth: 5, fixed: true, highlight: false, visible: function () { return imgOK() && realF(); } });
      board.create('arrow', [[ix, 0], [ix, ih]], { strokeColor: C.purple, strokeWidth: 5, dash: 2, fixed: true, highlight: false, visible: function () { return imgOK() && !realF(); } });
      board.create('text', [ix, function () { return imgOK() ? (G.hImg > 0 ? G.hImg + G.Y * 0.06 : G.hImg - G.Y * 0.12) : 0; }, 'ảnh'], { color: C.purple, fontSize: 13, fixed: true, visible: imgOK });
      var cols = [C.blue, C.orange, C.green];
      for (var i = 0; i < 3; i++) (function (i) {
        var R = function () { return G.rays[i]; }, ok = function () { return !!R(); };
        var y1 = function () { return ok() ? R().y1 : 0; };
        board.create('segment', [[function () { return -G.d; }, function () { return G.h; }], [0, y1]], { strokeColor: cols[i], strokeWidth: 2, fixed: true, highlight: false, visible: ok });
        /* sau thấu kính 1: đến thấu kính 2 hoặc đến mép phải */
        board.create('segment', [[0, y1], [function () { return G.two ? G.L : G.right; }, function () { return !ok() ? 0 : G.two ? R().yL : R().y1 + R().s1 * G.right; }]], { strokeColor: cols[i], strokeWidth: 2, fixed: true, highlight: false, visible: ok });
        /* sau thấu kính 2 */
        board.create('segment', [[function () { return G.L; }, function () { return ok() && G.two ? R().yL : 0; }], [function () { return G.right; }, function () { return ok() && G.two ? R().yL + R().s2 * (G.right - G.L) : 0; }]], { strokeColor: cols[i], strokeWidth: 2, fixed: true, highlight: false, visible: function () { return ok() && G.two; } });
        /* kéo dài ảo */
        var virt = function () { return ok() && imgOK() && !realF(); };
        board.create('segment', [[function () { return G.two ? G.L : 0; }, function () { return !ok() ? 0 : G.two ? R().yL : R().y1; }], [ix, ih]], { strokeColor: cols[i], strokeWidth: 1.5, dash: 2, fixed: true, highlight: false, visible: virt });
      })(i);
      var lx = function () { return -G.left * 0.98; };
      var ly = function (n) { return G.Y * (1.2 - 0.1 * n); };
      board.create('text', [lx, function () { return ly(0); }, '— tia song song trục → qua tiêu điểm ảnh F′'], { color: C.blue, fontSize: 12, fixed: true });
      board.create('text', [lx, function () { return ly(1); }, '— tia qua tiêu điểm vật F → song song trục'], { color: C.orange, fontSize: 12, fixed: true, visible: function () { return !G.inf1; } });
      board.create('text', [lx, function () { return ly(2); }, '— tia qua quang tâm → truyền thẳng'], { color: C.green, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { calc(); return { f1: G.f1, d: G.d, h: G.h, dp1: G.dp1, k1: G.k1, two: G.two, dp2: G.dp2, k: G.k, hImg: G.hImg }; };
  });
})();
