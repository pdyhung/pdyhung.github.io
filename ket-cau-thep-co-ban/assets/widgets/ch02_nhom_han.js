/* ch02 bài 5: nhóm đường hàn góc chịu lực cắt V đặt lệch tâm e (M = V·e_G) trong mặt phẳng nhóm hàn.
   Phương pháp cộng ứng suất: τ_V = V/A_w (đều), τ_M = M·r/J_w (vuông góc bán kính r tính từ trọng tâm G), cộng vectơ.
   Tiết diện tính theo (β f_w)_min: a = β h_f với β, f_w của tiết diện quyết định. l_w = l − 10 mm cho mỗi đường hàn hở đầu. */
(function () {
  'use strict';
  GeoWidget.register('ch02_nhom_han', function (ui, el) {
    var L = GeoWidget.ch02, fmt = GeoWidget.fmt;
    var D = { cfg: 'doi', grade: 'CCT38', el: 'N42', h: 310, b: 120, hf: 8, V: 120, e: 150 };
    var st = Object.assign({}, D), ctl = {};
    var CF = [['doi', 'Hai đường đứng sát nhau (bản hàn vào cánh cột)'], ['hai', 'Hai đường đứng cách nhau b'], ['U', 'Chữ U: một đường đứng, hai đường ngang']];
    var sC = ui.select({ label: 'Nhóm đường hàn', value: st.cfg, options: CF, onChange: function (v) { st.cfg = v; redraw(); } });
    var sG = ui.select({ label: 'Mác thép', value: st.grade, options: L.GRADES, onChange: function (v) { st.grade = v; redraw(); } });
    var sE = ui.select({ label: 'Que hàn', value: st.el, options: L.ELS, onChange: function (v) { st.el = v; redraw(); } });
    ctl.h = ui.slider({ label: 'Chiều dài thực đường đứng h', min: 80, max: 600, step: 10, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    ctl.b = ui.slider({ label: 'Khoảng cách / chiều dài ngang b', min: 40, max: 400, step: 10, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    ctl.hf = ui.slider({ label: 'Chiều cao đường hàn h_f', min: 4, max: 16, step: 1, value: st.hf, unit: 'mm', onInput: function (v) { st.hf = v; redraw(); } });
    ctl.V = ui.slider({ label: 'Lực V (hướng xuống)', min: 0, max: 500, step: 5, value: st.V, unit: 'kN', onInput: function (v) { st.V = v; redraw(); } });
    ctl.e = ui.slider({ label: 'Độ lệch tâm e (tính từ đường đứng trái)', min: 0, max: 500, step: 5, value: st.e, unit: 'mm', onInput: function (v) { st.e = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { var c = st.cfg; st = Object.assign({}, D, { cfg: c }); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sG.value = st.grade; sE.value = st.el; redraw(); }, 'btn secondary');
    var out = ui.readout([['sec', 'Tiết diện tính, a = β h_f'], ['geo', 'A_w ; J_w ; trọng tâm x_G'], ['M', 'M = V (e − x_G)'], ['tv', 'τ_V = V/A_w'], ['tm', 'τ_M = M r_max / J_w'], ['t', 'τ tổng tại điểm bất lợi'], ['u', 'τ / (f_w γ_c)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-200, 300, 600, -300], axis: false, grid: false, ratio: 0.66, maxH: 460,
      hint: 'Cam: đường hàn · G: trọng tâm nhóm hàn · tại điểm bất lợi: xanh τ_M, xanh lá τ_V, đỏ τ tổng', aria: 'Nhóm đường hàn góc chịu mômen và lực cắt' });
    var r = {};
    function segs() {
      var h = st.h, b = st.b, lw = h - 10, s = [];
      if (st.cfg === 'doi') { s.push([0, -lw / 2, 0, lw / 2], [0, -lw / 2, 0, lw / 2]); }
      else if (st.cfg === 'hai') { s.push([0, -lw / 2, 0, lw / 2], [b, -lw / 2, b, lw / 2]); }
      else { s.push([0, -h / 2, 0, h / 2], [0, h / 2, b - 10, h / 2], [0, -h / 2, b - 10, -h / 2]); }   // U: đường liên tục, trừ 10 mm ở hai đầu tự do
      return s;
    }
    function calc() {
      var w = L.weldMin(st.grade, st.el), a = w.beta * st.hf, S = segs(), Ltot = 0, xg = 0, yg = 0, J = 0;
      S.forEach(function (q) { var l = Math.hypot(q[2] - q[0], q[3] - q[1]); q.l = l; Ltot += l; xg += l * (q[0] + q[2]) / 2; yg += l * (q[1] + q[3]) / 2; });
      xg /= Ltot; yg /= Ltot;
      S.forEach(function (q) { var mx = (q[0] + q[2]) / 2 - xg, my = (q[1] + q[3]) / 2 - yg; J += a * q.l * (q.l * q.l / 12 + mx * mx + my * my); });
      var A = a * Ltot, V = st.V * 1e3, M = V * (st.e - xg);
      var best = null;
      S.forEach(function (q) {
        for (var i = 0; i <= 20; i++) {
          var x = q[0] + (q[2] - q[0]) * i / 20, y = q[1] + (q[3] - q[1]) * i / 20, dx = x - xg, dy = y - yg;
          var tmx = M * dy / J, tmy = -M * dx / J, tx = tmx, ty = tmy - V / A, t = Math.hypot(tx, ty);
          if (!best || t > best.t + 1e-9) best = { x: x, y: y, tmx: tmx, tmy: tmy, tv: V / A, tx: tx, ty: ty, t: t, tm: Math.hypot(tmx, tmy), rr: Math.hypot(dx, dy) };
        }
      });
      r = { w: w, a: a, S: S, Ltot: Ltot, A: A, J: J, xg: xg, yg: yg, M: M, best: best, u: best.t / w.fw };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), b = r.best, h = st.h, xr = Math.max(st.e, st.cfg === 'doi' ? 60 : st.b) + 40;
      Mh.poly([[st.cfg === 'doi' ? -6 : 0, -h / 2 - 15], [xr, -h / 2 - 15], [xr, h / 2 + 15], [st.cfg === 'doi' ? -6 : 0, h / 2 + 15]], { fill: C.bg, color: C.muted, width: 1 });
      if (st.cfg === 'doi') Mh.hatch([-6, -h / 2 - 60], [-6, h / 2 + 60], [-1, 0], 18, 14);
      r.S.forEach(function (q, i) { var o = st.cfg === 'doi' ? (i ? 4 : -4) : 0; Mh.line([q[0] + o, q[1]], [q[2] + o, q[3]], { color: C.orange, width: 6 }); });
      Mh.dot([r.xg, r.yg], { color: C.purple, size: 4 }); Mh.text([r.xg + 14, r.yg + 14], 'G', { color: C.purple, size: 14 });
      Mh.force([st.e, h / 2 + 110], [st.e, h / 2 + 18], 'V = ' + fmt(st.V, 0) + ' kN', { color: C.red, labelAt: [st.e + 12, h / 2 + 95], anchorX: 'left' });
      Mh.dim([0, h / 2 + 15], [st.e, h / 2 + 15], 'e = ' + st.e, [0, 45], { size: 12 });
      var k = 160 / Math.max(b.t, 1), P = [b.x, b.y];
      function lb(dx) { return dx >= 0 ? { o: 12, a: 'left' } : { o: -12, a: 'right' }; }
      var q1 = lb(b.tmx), q3 = lb(b.tx);
      Mh.force(P, [P[0] + k * b.tmx, P[1] + k * b.tmy], 'τ_M = ' + fmt(b.tm, 1), { color: C.blue, labelAt: [P[0] + k * b.tmx + q1.o, P[1] + k * b.tmy + 14], anchorX: q1.a });
      Mh.force(P, [P[0], P[1] - k * b.tv], 'τ_V = ' + fmt(b.tv, 1), { color: C.green, labelAt: [P[0] + 12, P[1] - k * b.tv - 6], anchorX: 'left' });
      Mh.force(P, [P[0] + k * b.tx, P[1] + k * b.ty], 'τ = ' + fmt(b.t, 1), { color: C.red, labelAt: [P[0] + k * b.tx + q3.o, P[1] + k * b.ty - 14], anchorX: q3.a });
      Mh.dot(P, { color: C.red, size: 4 });
    }
    function redraw() {
      calc();
      L.show(ctl.b, st.cfg !== 'doi');
      out('sec', (r.w.gov === 'kim loại đường hàn' ? 'kim loại hàn, β_f = ' : 'biên nóng chảy, β_s = ') + fmt(r.w.beta, 1) + ' → a = ' + fmt(r.a, 2) + ' mm, f_w = ' + fmt(r.w.fw, 1) + ' MPa');
      out('geo', fmt(r.A, 0) + ' mm² ; ' + GeoWidget.sig(r.J, 4) + ' mm⁴ ; ' + fmt(r.xg, 1) + ' mm');
      out('M', fmt(r.M / 1e6, 2) + ' kN·m');
      out('tv', fmt(r.best.tv, 1) + ' MPa');
      out('tm', fmt(r.best.tm, 1) + ' MPa (r = ' + fmt(r.best.rr, 1) + ' mm)');
      out('t', fmt(r.best.t, 1) + ' MPa tại (' + fmt(r.best.x, 0) + ' ; ' + fmt(r.best.y, 0) + ')');
      out('u', L.ok(r.u));
      var xr = Math.max(st.e, st.cfg === 'doi' ? 60 : st.b) + 60;
      L.view(ui, B, [-120, st.h / 2 + 140, xr + 120, -st.h / 2 - 90], 0.66, 460, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
