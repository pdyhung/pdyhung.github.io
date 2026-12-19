(function () {
  'use strict';
  /* Mặt cắt ghép từ hình chữ nhật: trọng tâm, mômen tĩnh, mômen quán tính (cfg.mode = 'centroid' | 'inertia') */
  GeoWidget.register('ch12_hinh_ghep', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var mode = cfg.mode || 'centroid';
    var D = { shape: cfg.shape || 'T', bf: 200, tf: 20, hw: 180, tw: 20 };
    var st = Object.assign({}, D);
    var sel = ui.select({ label: 'Hình dạng', value: st.shape, options: [['T', 'Chữ T'], ['I', 'Chữ I (hai cánh bằng nhau)'], ['box', 'Hộp rỗng (lấy hình ngoài trừ hình trong)']], onChange: function (v) { st.shape = v; redraw(); } });
    var mk = function (k, lab) { return ui.slider({ label: lab, min: 5, max: k === 'bf' || k === 'hw' ? 300 : 40, step: 1, value: st[k], decimals: 0, unit: 'mm', onInput: function (v) { st[k] = v; redraw(); } }); };
    var sl = { bf: mk('bf', 'Bề rộng cánh b_f'), tf: mk('tf', 'Chiều dày cánh t_f'), hw: mk('hw', 'Chiều cao bụng h_w'), tw: mk('tw', 'Chiều dày bụng t_w') };
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sel.value = st.shape; Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var keys = mode === 'centroid' ? [['a', 'Diện tích A'], ['y', 'Trọng tâm ȳ (tính từ đáy)'], ['q', 'Mômen tĩnh Q của phần trên trục trọng tâm'], ['c', 'Kiểm tra: Q phần dưới']]
      : [['p', 'Từng phần: I riêng + A·d²'], ['i', 'I_x qua trọng tâm'], ['s', 'S_x thớ dưới; thớ trên'], ['r', 'Bán kính quán tính r_x']];
    var out = ui.readout(keys);
    var B = GeoWidget.board2d(ui, { bbox: [-1.6, 1.25, 1.6, -1.25], axis: false, grid: false, keepAspect: true, ratio: 0.72, maxH: 380,
      hint: 'Mỗi hình chữ nhật một màu; đường đỏ là trục qua trọng tâm' + (mode === 'centroid' ? '; phần tô cam là phần trên trục' : ''), aria: 'Mặt cắt ghép' });
    /* parts: [b, h, xc, yc, dấu] với gốc y ở đáy, x ở giữa */
    function parts() {
      var s = st;
      if (s.shape === 'T') return [[s.bf, s.tf, 0, s.hw + s.tf / 2, 1, 'cánh'], [s.tw, s.hw, 0, s.hw / 2, 1, 'bụng']];
      if (s.shape === 'I') return [[s.bf, s.tf, 0, s.hw + 1.5 * s.tf, 1, 'cánh trên'], [s.tw, s.hw, 0, s.tf + s.hw / 2, 1, 'bụng'], [s.bf, s.tf, 0, s.tf / 2, 1, 'cánh dưới']];
      var H = s.hw + 2 * s.tf, bi = Math.max(s.bf - 2 * s.tw, 0);
      return [[s.bf, H, 0, H / 2, 1, 'hình ngoài'], [bi, s.hw, 0, H / 2, -1, 'hình trong']];
    }
    function props() {
      var P = parts(), A = 0, Ay = 0, H = 0;
      P.forEach(function (p) { A += p[4] * p[0] * p[1]; Ay += p[4] * p[0] * p[1] * p[3]; H = Math.max(H, p[3] + p[1] / 2); });
      var yb = Ay / A, I = 0, rows = [];
      P.forEach(function (p) { var Ic = p[0] * Math.pow(p[1], 3) / 12, d = p[3] - yb, Ad = p[0] * p[1] * d * d; I += p[4] * (Ic + Ad); rows.push([p[5], p[4], Ic, Ad]); });
      /* Q của phần trên trục: cắt từng hình tại ȳ */
      var Q = 0, Qd = 0;
      P.forEach(function (p) {
        var y1 = p[3] - p[1] / 2, y2 = p[3] + p[1] / 2;
        var t1 = Math.max(y1, yb), a1 = Math.max(y2 - t1, 0) * p[0]; Q += p[4] * a1 * ((t1 + y2) / 2 - yb);
        var t2 = Math.min(y2, yb), a2 = Math.max(t2 - y1, 0) * p[0]; Qd += p[4] * a2 * ((y1 + t2) / 2 - yb);
      });
      return { P: P, A: A, yb: yb, H: H, I: I, rows: rows, Q: Q, Qd: Qd };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = props(), W = Math.max(st.bf, st.tw), s = 2.1 / Math.max(W, r.H), oy = -r.H * s / 2;
      var cols = [C.fillBlue, C.purple, C.green];
      r.P.forEach(function (p, i) {
        var x1 = (p[2] - p[0] / 2) * s, x2 = (p[2] + p[0] / 2) * s, y1 = (p[3] - p[1] / 2) * s + oy, y2 = (p[3] + p[1] / 2) * s + oy;
        M.poly([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], { fill: p[4] < 0 ? C.bg : cols[i % 3], opacity: p[4] < 0 ? 1 : 0.55, color: C.text, width: 1.2 });
        if (mode === 'centroid' && p[4] > 0) {
          var t1 = Math.max(p[3] - p[1] / 2, r.yb);
          if (t1 < p[3] + p[1] / 2) M.poly([[x1, t1 * s + oy], [x2, t1 * s + oy], [x2, y2], [x1, y2]], { fill: C.orange, opacity: 0.35, color: C.orange, width: 0.5 });
        }
      });
      if (st.shape === 'box') { var q = r.P[1]; var x1 = -q[0] / 2 * s, x2 = q[0] / 2 * s, y1 = (q[3] - q[1] / 2) * s + oy, y2 = (q[3] + q[1] / 2) * s + oy; M.poly([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], { fill: C.bg, opacity: 1, color: C.text, width: 1.2 }); }
      var yc = r.yb * s + oy;
      M.line([-1.5, yc], [1.5, yc], { color: C.red, width: 1.6, dash: 2 });
      M.dot([0, yc], { color: C.red, size: 4 });
      M.text([1.45, yc + 0.09], 'x', { color: C.red, size: 13, ax: 'right' });
      M.dim([-W * s / 2 - 0.12, oy], [-W * s / 2 - 0.12, yc], 'ȳ', [-0.18, 0], { tx: -0.12, ty: 0 });
    }
    function redraw() {
      var r = props(), f = GeoWidget.fmt, g = GeoWidget.sig;
      if (r.A <= 0) { (mode === 'centroid' ? ['a', 'y', 'q', 'c'] : ['p', 'i', 's', 'r']).forEach(function (k) { out(k, '—'); }); return; }
      if (mode === 'centroid') {
        out('a', f(r.A, 0) + ' mm²'); out('y', f(r.yb, 2) + ' mm');
        out('q', f(r.Q / 1000, 2) + '·10³ mm³'); out('c', f(r.Qd / 1000, 2) + '·10³ mm³ (trái dấu, cùng độ lớn)');
      } else {
        out('p', r.rows.map(function (w) { return w[0] + ': ' + (w[1] < 0 ? '−(' : '') + g(w[2] / 1e6, 3) + ' + ' + g(w[3] / 1e6, 3) + (w[1] < 0 ? ')' : ''); }).join('; ') + ' (·10⁶ mm⁴)');
        out('i', f(r.I / 1e6, 2) + '·10⁶ mm⁴');
        out('s', f(r.I / r.yb / 1000, 1) + '; ' + f(r.I / (r.H - r.yb) / 1000, 1) + ' (·10³ mm³)');
        out('r', f(Math.sqrt(r.I / r.A), 1) + ' mm');
      }
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return props(); };
  });
})();
