/* ch05_guong_cau.js — Gương cầu lõm/lồi (gần trục): 1/f = 1/d + 1/d′, k = −d′/d = h′/h.
   Gương tại x = 0, vật ở x = −d, tia tới đi sang phải, tia phản xạ đi sang trái; đơn vị cm. f > 0: lõm, f < 0: lồi. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch05_guong_cau', function (ui, el) {
    var D0 = { type: 'lom', F: 10, d: 30, h: 4 };
    var st = { type: D0.type, F: D0.F, d: D0.d, h: D0.h };
    var G = null, sF, sd, sh, selT;
    function fs() { return st.type === 'lom' ? st.F : -st.F; }
    function calc() {
      var fv = fs(), d = st.d, h = st.h, inf = Math.abs(d - fv) < 1e-6;
      var dp = inf ? null : d * fv / (d - fv), k = inf ? null : -dp / d, hp = inf ? null : k * h;
      var slopes = [0, inf ? null : -h / (d - fv), -h / d], rays = [];
      slopes.forEach(function (s) {
        if (s === null) { rays.push(null); return; }
        var y = h + s * d, u = s - y / fv;
        rays.push({ y: y, u: u });
      });
      var near = Math.max(d, 2 * Math.abs(fv));
      var left = 1.15 * Math.max(near, dp !== null && dp > 0 ? Math.min(dp, 3 * near) : 0);
      var right = 1.15 * Math.max(dp !== null && dp < 0 ? Math.min(-dp, 2 * near) : 0, fv < 0 ? 2 * Math.abs(fv) : 0, 0.22 * left);
      var Y = 1.3 * Math.max(h, hp !== null ? Math.min(Math.abs(hp), 3 * h) : h, 2);
      G = { f: fv, d: d, h: h, inf: inf, dp: dp, k: k, hp: hp, rays: rays, left: left, right: right, Y: Y, real: dp !== null && dp > 0 };
    }
    selT = ui.select({ label: 'Loại gương', value: st.type, options: [['lom', 'Gương cầu lõm (f > 0)'], ['loi', 'Gương cầu lồi (f < 0)']], onChange: function (v) { st.type = v; refresh(); } });
    sF = ui.slider({ label: 'Tiêu cự |f|', min: 5, max: 30, step: 1, value: st.F, decimals: 0, unit: 'cm', onInput: function (v) { st.F = v; refresh(); } });
    sd = ui.slider({ label: 'Khoảng cách vật d', min: 2, max: 60, step: 1, value: st.d, decimals: 0, unit: 'cm', onInput: function (v) { st.d = v; refresh(); } });
    sh = ui.slider({ label: 'Chiều cao vật h', min: 1, max: 8, step: 0.5, value: st.h, decimals: 1, unit: 'cm', onInput: function (v) { st.h = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.type = D0.type; st.F = D0.F; st.d = D0.d; st.h = D0.h; sF.set(D0.F); sd.set(D0.d); sh.set(D0.h); var s = ui.side.querySelector('select'); if (s) s.value = D0.type; refresh(); }, 'btn secondary');
    var out = ui.readout([['f', 'Tiêu cự f (R = 2f)'], ['d', 'Khoảng cách vật d'], ['dp', "Khoảng cách ảnh d′"], ['k', 'Độ phóng đại k = −d′/d'], ['hp', "Chiều cao ảnh h′"], ['prop', 'Tính chất ảnh']]);
    var B = GeoWidget.board2d(ui, { bbox: [-40, 8, 20, -8], axis: false, grid: false, keepAspect: false, aria: 'Ảnh tạo bởi gương cầu: ba tia đặc biệt, vật và ảnh', hint: 'Đổi loại gương, f, d · tia xanh lam song song trục, cam qua tiêu điểm, xanh lục tới đỉnh' });
    function propText() {
      if (G.inf) return 'ảnh ở vô cực (chùm phản xạ song song)';
      var s = (G.real ? 'ảnh thật' : 'ảnh ảo') + ', ' + (G.k < 0 ? 'ngược chiều' : 'cùng chiều') + ', ' + (Math.abs(G.k) > 1.0005 ? 'lớn hơn vật' : Math.abs(G.k) < 0.9995 ? 'nhỏ hơn vật' : 'bằng vật');
      return s;
    }
    function refresh() {
      calc();
      out('f', f(G.f, 1) + ' cm (R = ' + f(2 * G.f, 1) + ' cm)'); out('d', f(G.d, 1) + ' cm');
      if (G.inf) { out('dp', '∞'); out('k', '∞'); out('hp', '∞'); }
      else { out('dp', f(G.dp, 2) + ' cm'); out('k', f(G.k, 2)); out('hp', f(G.hp, 2) + ' cm'); }
      out('prop', propText());
      if (B && B.board) { B.board.setBoundingBox([-G.left, G.Y * 1.25, G.right, -G.Y * 1.15], false); B.board.update(); }
    }
    function draw(board, C) {
      calc();
      board.create('segment', [[function () { return -G.left; }, 0], [function () { return G.right; }, 0]], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('curve', [function (t) { return -t * t / (4 * G.f); }, function (t) { return t; }, function () { return -G.Y; }, function () { return G.Y; }], { strokeColor: C.text, strokeWidth: 4, highlight: false });
      board.create('point', [function () { return -G.f; }, 0], { name: 'F', size: 3, color: C.purple, fixed: true, label: { offset: [-4, -16], fontSize: 13 } });
      board.create('point', [function () { return -2 * G.f; }, 0], { name: 'C', size: 3, color: C.muted, fixed: true, label: { offset: [-4, -16], fontSize: 13 } });
      board.create('arrow', [[function () { return -G.d; }, 0], [function () { return -G.d; }, function () { return G.h; }]], { strokeColor: C.text, strokeWidth: 5, fixed: true, highlight: false });
      board.create('text', [function () { return -G.d; }, function () { return -G.Y * 0.12; }, 'vật'], { color: C.text, fontSize: 13, fixed: true });
      var imgOK = function () { return !G.inf && Math.abs(G.dp) < 6 * Math.max(G.d, 2 * Math.abs(G.f)); };
      board.create('arrow', [[function () { return G.inf ? 0 : -G.dp; }, 0], [function () { return G.inf ? 0 : -G.dp; }, function () { return G.inf ? 0 : G.hp; }]], { strokeColor: C.purple, strokeWidth: 5, fixed: true, highlight: false, visible: function () { return imgOK() && G.real; } });
      board.create('arrow', [[function () { return G.inf ? 0 : -G.dp; }, 0], [function () { return G.inf ? 0 : -G.dp; }, function () { return G.inf ? 0 : G.hp; }]], { strokeColor: C.purple, strokeWidth: 5, dash: 2, fixed: true, highlight: false, visible: function () { return imgOK() && !G.real; } });
      board.create('text', [function () { return G.inf ? 0 : -G.dp; }, function () { return G.inf ? 0 : (G.hp > 0 ? G.hp + G.Y * 0.06 : G.hp - G.Y * 0.12); }, 'ảnh'], { color: C.purple, fontSize: 13, fixed: true, visible: imgOK });
      var cols = [C.blue, C.orange, C.green];
      for (var i = 0; i < 3; i++) (function (i) {
        var R = function () { return G.rays[i]; };
        var ok = function () { return !!R(); };
        board.create('segment', [[function () { return -G.d; }, function () { return G.h; }], [0, function () { return ok() ? R().y : 0; }]], { strokeColor: cols[i], strokeWidth: 2, fixed: true, highlight: false, visible: ok });
        board.create('segment', [[0, function () { return ok() ? R().y : 0; }], [function () { return -G.left; }, function () { return ok() ? R().y + R().u * G.left : 0; }]], { strokeColor: cols[i], strokeWidth: 2, fixed: true, highlight: false, visible: ok });
        board.create('segment', [[0, function () { return ok() ? R().y : 0; }], [function () { return G.inf ? 0 : -G.dp; }, function () { return G.inf ? 0 : G.hp; }]], { strokeColor: cols[i], strokeWidth: 1.5, dash: 2, fixed: true, highlight: false, visible: function () { return ok() && !G.inf && !G.real && imgOK(); } });
      })(i);
      var lx = function () { return -G.left * 0.98; };
      var ly = function (n) { return G.Y * (1.2 - 0.1 * n); };
      board.create('text', [lx, function () { return ly(0); }, '— tia song song trục → qua tiêu điểm'], { color: C.blue, fontSize: 12, fixed: true });
      board.create('text', [lx, function () { return ly(1); }, '— tia qua tiêu điểm → song song trục'], { color: C.orange, fontSize: 12, fixed: true, visible: function () { return !G.inf; } });
      board.create('text', [lx, function () { return ly(2); }, '— tia tới đỉnh gương → phản xạ đối xứng'], { color: C.green, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { calc(); return { type: st.type, f: G.f, d: G.d, h: G.h, dp: G.dp, k: G.k, hp: G.hp }; };
  });
})();
