/* ch09_fredo.js — Radial Bending uốn dãy bậc; Stretch so với Scale trên khung phào. */
(function () {
  'use strict';
  GeoWidget.register('ch09_fredo', function (ui, el) {
    var f = SK.f, st = { mode: 'uon', goc: 90, w: 900, k: 2.5, tool: 'stretch' };
    var S = GeoWidget.scene3d(ui, { cam: [0.4, 4.6, 4.2], aria: 'Uốn thang và kéo giãn khung phào' }), g = null;
    ui.select({ label: 'Công cụ', value: st.mode, options: [['uon', 'Radial Bending: uốn dãy bậc'], ['gian', 'Kéo dài khung phào']], onChange: function (v) { st.mode = v; vis(); draw(true); } });
    var gU = ui.group('Uốn');
    ui.number({ label: 'Góc uốn gõ vào (độ, âm = chiều ngược)', value: st.goc, min: -180, max: 180, step: 5, onChange: function (v) { st.goc = v; draw(false); } }, gU);
    ui.number({ label: 'Rộng vế thang (mm)', value: st.w, min: 600, max: 1400, step: 50, onChange: function (v) { st.w = v; draw(false); } }, gU);
    var gS = ui.group('Kéo dài khung');
    ui.select({ label: 'Cách làm', value: st.tool, options: [['stretch', 'FredoScale Stretch'], ['scale', 'Scale mặt–mặt (cách hay sai)']], onChange: function (v) { st.tool = v; draw(false); } });
    gS.appendChild(ui.side.lastChild);
    ui.number({ label: 'Rộng mới gấp mấy lần', value: st.k, min: 1, max: 4, step: 0.1, onChange: function (v) { st.k = v; draw(true); } }, gS);
    function vis() { gU.style.display = st.mode === 'uon' ? '' : 'none'; gS.style.display = st.mode === 'gian' ? '' : 'none'; }
    var out = ui.readout([['a', 'Thông số'], ['b', 'Số đo'], ['nx', 'Nhận xét']]);
    function draw(reset) {
      if (g) { S.dispose(g); g = null; }
      var G = null;
      if (S) { g = new THREE.Group(); S.scene.add(g); G = new THREE.Group(); g.add(G); }
      var i;
      if (st.mode === 'uon') {
        var n = 14, b = 0.27, h = 0.17, w = st.w / 1000, len = n * b, A = st.goc * Math.PI / 180;
        var R = Math.abs(A) > 0.01 ? len / Math.abs(A) : 0, sg = A >= 0 ? 1 : -1;
        out('a', 'gõ ' + f(st.goc, 0) + (st.goc > 0 ? ' (uốn sang trái)' : st.goc < 0 ? ' (uốn sang phải)' : ''));
        out('b', Math.abs(A) > 0.01 ? 'bán kính tim ' + f(R * 1000, 0) + ' mm; mặt bậc trong/ngoài ' + f(Math.max(0, R - w / 2) * Math.abs(A) / n * 1000, 0) + ' / ' + f((R + w / 2) * Math.abs(A) / n * 1000, 0) + ' mm' : 'thang thẳng, mặt bậc 270 mm');
        out('nx', Math.abs(A) > 0.01 && R < w / 2 ? 'Bán kính nhỏ hơn nửa bề rộng: mép trong tự cắt nhau.' : st.goc === 0 ? 'Chưa uốn.' : 'Nếu hướng uốn ngược ý muốn, gõ lại số đối: ' + f(-st.goc, 0) + '.');
        if (!S) return;
        var pts = [], xs = [], ys = [];
        function P(u, v) { // u dọc thang, v ngang (tim = 0)
          if (!R) return [u, v];
          var t = u / R; return [(R - sg * v) * Math.sin(t), sg * (R - (R - sg * v) * Math.cos(t))];
        }
        for (i = 0; i < n; i++) {
          var quad = [P(i * b, -w / 2), P((i + 0.5) * b, -w / 2), P((i + 1) * b, -w / 2), P((i + 1) * b, w / 2), P((i + 0.5) * b, w / 2), P(i * b, w / 2)];
          quad.forEach(function (q) { xs.push(q[0]); ys.push(q[1]); });
          SK.push(S, G, quad, h, { z: i * h, color: i % 2 ? 0xdbe6ff : SK.COL.front });
        }
        var mx = Math.min.apply(null, xs), Mx = Math.max.apply(null, xs), my = Math.min.apply(null, ys), My = Math.max.apply(null, ys), H = n * h;
        S.setView(Math.hypot(Mx - mx, My - my, H) / 2 * 1.1, -H / 2, { reset: reset });
        G.position.set(-(mx + Mx) / 2, -H / 2, (my + My) / 2);
      } else {
        var W0 = 0.6, H0 = 1.2, p = 0.08, k = st.k, Wn = W0 * k;
        var side = st.tool === 'scale' ? p * k : p;
        out('a', (st.tool === 'scale' ? 'Scale' : 'Stretch') + ' theo phương ngang, hệ số ' + f(k));
        out('b', 'khung rộng ' + f(Wn * 1000, 0) + ' mm; bản phào đứng ' + f(side * 1000, 0) + ' mm; phào ngang ' + f(p * 1000, 0) + ' mm');
        out('nx', st.tool === 'scale' && k > 1.001 ? 'Phào đứng bị bè ra gấp ' + f(k) + ' lần, không còn đúng biên dạng.' : 'Biên dạng phào giữ nguyên, chỉ đoạn giữa dài ra.');
        if (!S) return;
        function frame(x, wd, s, color) {
          SK.push(S, G, [[x, 0], [x + wd, 0], [x + wd, H0], [x, H0]], 0.05, { wall: true, color: color, holes: [[[x + s, p], [x + wd - s, p], [x + wd - s, H0 - p], [x + s, H0 - p]]] });
        }
        frame(0, W0, p, SK.COL.front); frame(W0 + 0.35, Wn, side, st.tool === 'scale' ? 0xffc9c9 : 0xdbe6ff);
        var tot = W0 + 0.35 + Wn;
        G.add(S.label('gốc', SK.P(W0 / 2, 0, H0 + 0.2), 0.16)); G.add(S.label(st.tool === 'scale' ? 'Scale' : 'Stretch', SK.P(W0 + 0.35 + Wn / 2, 0, H0 + 0.2), 0.16));
        S.setView(Math.max(1.2, tot * 0.56), -H0 / 2, { reset: reset });
        if (reset) S.camera.position.set(0, S.camera.position.length() * 0.2, S.camera.position.length() * 0.98);
        G.position.set(-tot / 2, -H0 / 2, 0);
      }
    }
    vis(); draw(true);
    el.__debug = function () { return st; };
  });
})();
