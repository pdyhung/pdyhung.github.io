/* co.js — Thư viện tĩnh học dùng chung (trình duyệt: window.CO; Node: require('../../book/assets/widgets/co.js')).
   KHÔNG sửa khi viết chương; thiếu hàm nào thì viết trong widget của chương.
   Vectơ = mảng số thường [Fx, Fy] hoặc [Fx, Fy, Fz]. Góc tính bằng độ. Mômen dương ngược chiều kim đồng hồ.
   HÌNH DẠNG (CO.shape.*) trả về mảng các nét, mỗi nét là mảng điểm [[x,y],…]; dùng chung cho 3 nơi:
     - widget:    CO.draw(board, function () { return CO.shape.pin([0,0], 0.5); }, { color: C.text })
     - hoạt hình: CO.anim(S, CO.shape.pin([0,0], 0.5), { color: K.white })  → mảng đối tượng S.path
     - hình tĩnh: F.shape(CO.shape.pin([0,0], 0.5))  (tools/hinh.js; đã có sẵn F.pin, F.roller…) */
(function (root) {
  'use strict';
  var CO = {}, D = Math.PI / 180;
  CO.g = 9.81;
  /* ---------- Vectơ ---------- */
  CO.add = function () { var a = [].slice.call(arguments); return a[0].map(function (_, i) { return a.reduce(function (s, v) { return s + v[i]; }, 0); }); };
  CO.sub = function (a, b) { return a.map(function (x, i) { return x - b[i]; }); };
  CO.mul = function (k, a) { return a.map(function (x) { return k * x; }); };
  CO.dot = function (a, b) { return a.reduce(function (s, x, i) { return s + x * b[i]; }, 0); };
  CO.cross = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  CO.len = function (a) { return Math.sqrt(CO.dot(a, a)); };
  CO.unit = function (a) { var l = CO.len(a); return l ? CO.mul(1 / l, a) : a.slice(); };
  CO.polar = function (F, deg) { return [F * Math.cos(deg * D), F * Math.sin(deg * D)]; };       // lực F, góc tính từ trục +x ngược chiều kim đồng hồ
  CO.dir = function (v) { var a = Math.atan2(v[1], v[0]) / D; return a < 0 ? a + 360 : a; };      // 0..360
  CO.along = function (F, A, B) { return CO.mul(F, CO.unit(CO.sub(B, A))); };                     // lực độ lớn F hướng từ A tới B (2D/3D)
  CO.M2 = function (r, F) { return r[0] * F[1] - r[1] * F[0]; };                                  // mômen phẳng
  /* Giải hệ tuyến tính A x = b; trả null nếu suy biến */
  CO.solve = function (A, b) {
    var n = b.length, M = A.map(function (r, i) { return r.concat(b[i]); }), i, j, k;
    for (i = 0; i < n; i++) {
      var p = i; for (j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
      if (Math.abs(M[p][i]) < 1e-10) return null;
      var t = M[i]; M[i] = M[p]; M[p] = t;
      for (j = 0; j < n; j++) if (j !== i) { var f = M[j][i] / M[i][i]; for (k = i; k <= n; k++) M[j][k] -= f * M[i][k]; }
    }
    return M.map(function (r, i) { return r[n] / r[i]; });
  };
  /* Thu gọn hệ lực phẳng về điểm P: forces [{p:[x,y], F:[Fx,Fy]}], couples [M1, …] → {F:[..], M} */
  CO.reduce = function (forces, couples, P) {
    var F = [0, 0], M = (couples || []).reduce(function (s, m) { return s + m; }, 0);
    forces.forEach(function (f) { F = CO.add(F, f.F); M += CO.M2(CO.sub(f.p, P), f.F); });
    return { F: F, M: M };
  };
  /* Tải phân bố hình thang từ x1 (w1) tới x2 (w2): hợp lực R, vị trí x */
  CO.trap = function (x1, x2, w1, w2) { var l = x2 - x1, s = w1 + w2; return { R: s * l / 2, x: s ? x1 + l * (w1 + 2 * w2) / (3 * s) : (x1 + x2) / 2 }; };
  /* Dầm gối cố định tại a, gối di động (đứng) tại b. o: {a, b, P:[{x, F:[Fx,Fy]}], q:[{x1,x2,w1,w2}] (w > 0 hướng xuống), M:[…]} → {Ax, Ay, By} */
  CO.beam = function (o) {
    var fs = (o.P || []).map(function (p) { return { p: [p.x, 0], F: p.F }; });
    (o.q || []).forEach(function (q) { var t = CO.trap(q.x1, q.x2, q.w1, q.w2); fs.push({ p: [t.x, 0], F: [0, -t.R] }); });
    var r = CO.reduce(fs, o.M, [o.a, 0]), By = -r.M / (o.b - o.a);
    return { Ax: -r.F[0] || 0, Ay: -r.F[1] - By, By: By };
  };

  /* ---------- Định dạng số ---------- */
  function rnd(x, d) { var s = (+(+x).toFixed(d == null ? 2 : d)).toString(); return s === '-0' ? '0' : s; }
  CO.n = function (x, d) { return rnd(x, d).replace('.', '{,}'); };                               // LaTeX: 3{,}46
  CO.s = function (x, d) { return rnd(x, d).replace('.', ',').replace('-', '−'); };               // chữ thường: −3,46
  CO.p = function (x, d) { return x < 0 ? '(' + CO.n(x, d) + ')' : CO.n(x, d); };                 // có ngoặc khi âm
  CO.vec = function (v, d) {                                                                      // LaTeX: 30\,\vec i - 40\,\vec j
    var s = ''; v.forEach(function (x, i) {
      var t = rnd(Math.abs(x), d); if (+t === 0) return;
      s += (s ? (x < 0 ? ' - ' : ' + ') : (x < 0 ? '-' : '')) + (t === '1' ? '' : t.replace('.', '{,}') + '\\,') + '\\vec ' + 'ijk'[i];
    }); return s || '\\vec 0';
  };
  CO.det = function (r, F, d) {                                                                   // định thức r × F (LaTeX)
    var row = function (v) { return v.map(function (x) { return CO.n(x, d); }).join(' & '); };
    return '\\begin{vmatrix} \\vec i & \\vec j & \\vec k \\\\ ' + row(r) + ' \\\\ ' + row(F) + ' \\end{vmatrix}';
  };

  /* ---------- Hình dạng: mảng nét ---------- */
  function put(c, ang, L) { var a = (ang || 0) * D, C = Math.cos(a), S = Math.sin(a); return L.map(function (l) { return l.map(function (p) { return [c[0] + p[0] * C - p[1] * S, c[1] + p[0] * S + p[1] * C]; }); }); }
  function hatch(x0, x1, y, h, n) { var L = [[[x0, y], [x1, y]]], i, w = (x1 - x0) / n; for (i = 0; i < n; i++) L.push([[x0 + (i + 1) * w, y], [x0 + i * w + w * 0.15, y - h]]); return L; }
  function circ(c, r, n) { var p = []; n = n || 90; for (var i = 0; i <= n; i++) p.push([c[0] + r * Math.cos(2 * Math.PI * i / n), c[1] + r * Math.sin(2 * Math.PI * i / n)]); return p; }
  function arc(c, r, d0, d1) { var p = [], n = Math.max(6, Math.ceil(Math.abs(d1 - d0) / 6)); for (var i = 0; i <= n; i++) { var a = (d0 + (d1 - d0) * i / n) * D; p.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } return p; }
  function headAt(p, dir, s) { var u = CO.unit(dir), n = [-u[1], u[0]]; return [[p[0] - s * u[0] + 0.45 * s * n[0], p[1] - s * u[1] + 0.45 * s * n[1]], p, [p[0] - s * u[0] - 0.45 * s * n[0], p[1] - s * u[1] - 0.45 * s * n[1]]]; }
  CO.shape = {
    /* s: cỡ gối (đơn vị hình), ang: xoay thêm (độ). Mặc định gối nằm DƯỚI điểm c. */
    pin: function (c, s, ang) { return put(c, ang, [[[0, 0], [-0.55 * s, -0.9 * s], [0.55 * s, -0.9 * s], [0, 0]], circ([0, 0], 0.1 * s, 14)].concat(hatch(-0.85 * s, 0.85 * s, -0.9 * s, 0.25 * s, 7))); },
    roller: function (c, s, ang) { return put(c, ang, [[[0, 0], [-0.5 * s, -0.62 * s], [0.5 * s, -0.62 * s], [0, 0]], circ([0, 0], 0.1 * s, 14), circ([-0.28 * s, -0.76 * s], 0.14 * s, 16), circ([0.28 * s, -0.76 * s], 0.14 * s, 16)].concat(hatch(-0.85 * s, 0.85 * s, -0.9 * s, 0.25 * s, 7))); },
    /* ngàm: mặc định tường đứng ở bên TRÁI điểm c (vật nằm bên phải); ang = 90: ngàm dưới chân cột; 180: tường bên phải; 270: ngàm ở trần */
    fixed: function (c, s, ang) { return put(c, (ang || 0) - 90, hatch(-0.9 * s, 0.9 * s, 0, 0.28 * s, 8)); },
    ground: function (x0, x1, y, h) { return hatch(x0, x1, y, h || 0.2, Math.max(4, Math.round((x1 - x0) / ((h || 0.2) * 1.2)))); },
    circle: function (c, r) { return [circ(c, r)]; },
    pulley: function (c, r) { return [circ(c, r), circ(c, 0.12 * r, 14)]; },
    arc: function (c, r, d0, d1) { return [arc(c, r, d0, d1)]; },
    /* mũi tên cong của mômen; sign > 0: ngược chiều kim đồng hồ */
    moment: function (c, r, sign, d0, d1) {
      d0 = d0 == null ? -40 : d0; d1 = d1 == null ? 220 : d1; var a = arc(c, r, d0, d1); if (sign < 0) a.reverse();
      var e = a[a.length - 1], b = a[a.length - 3]; return [a, headAt(e, CO.sub(e, b), 0.38 * r)];
    },
    /* tải phân bố hướng xuống trên đoạn nằm ngang [x1,x2] cao độ y; w: hàm(x) hoặc [w1,w2]; k: đơn vị hình cho 1 đơn vị tải */
    dist: function (x1, x2, y, w, k, n) {
      var f = typeof w === 'function' ? w : function (x) { return w[0] + (w[1] - w[0]) * (x - x1) / (x2 - x1); }, top = [], L = [], i, h, x;
      for (i = 0; i <= 24; i++) { x = x1 + (x2 - x1) * i / 24; top.push([x, y + k * f(x)]); }
      L.push([[x1, y]].concat(top, [[x2, y]])); n = n || 7;
      for (i = 0; i <= n; i++) { x = x1 + (x2 - x1) * i / n; h = k * f(x); if (h > 0.12) { L.push([[x, y + h], [x, y]]); L.push(headAt([x, y], [0, -1], Math.min(0.2, h * 0.5))); } }
      return L;
    },
    /* đường kích thước từ p tới q, dời sang bên trái hướng p→q một đoạn off (âm: bên phải) */
    dim: function (p, q, off, s) {
      var u = CO.unit(CO.sub(q, p)), n = [-u[1], u[0]], a = CO.add(p, CO.mul(off, n)), b = CO.add(q, CO.mul(off, n)), e = CO.mul((off < 0 ? -1 : 1) * 0.12, n); s = s || 0.16;
      return [[a, b], headAt(a, CO.mul(-1, u), s), headAt(b, u, s), [CO.add(p, e), CO.add(a, e)], [CO.add(q, e), CO.add(b, e)]];
    },
    rect: function (c, w, h, ang) { return put(c, ang, [[[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2]]]); },
    /* thanh/dầm dày t từ p tới q */
    bar: function (p, q, t) { var u = CO.unit(CO.sub(q, p)), n = CO.mul(t / 2, [-u[1], u[0]]); return [[CO.add(p, n), CO.add(q, n), CO.sub(q, n), CO.sub(p, n), CO.add(p, n)]]; },
    spring: function (p, q, w, n) { var u = CO.unit(CO.sub(q, p)), v = [-u[1], u[0]], l = CO.len(CO.sub(q, p)), P = [p], i; n = n || 8; for (i = 0; i <= 2 * n; i++) { var t = 0.15 + 0.7 * i / (2 * n), s = i === 0 || i === 2 * n ? 0 : (i % 2 ? w : -w); P.push([p[0] + u[0] * l * t + v[0] * s, p[1] + u[1] * l * t + v[1] * s]); } P.push(q); return [P]; },
    head: function (p, dir, s) { return [headAt(p, dir, s || 0.25)]; }
  };
  CO.anim = function (S, polys, o) { return polys.map(function (l) { return S.path(l, Object.assign({ width: 2.5 }, o)); }); };

  /* ---------- Trình duyệt ---------- */
  if (typeof document !== 'undefined') {
    /* Vẽ các nét thành MỘT đường cong JSXGraph. src: mảng nét hoặc hàm trả mảng nét (cập nhật khi board.update()). o: {color, width, fill, opacity, dash} */
    CO.draw = function (board, src, o) {
      o = o || {}; var f = typeof src === 'function' ? src : function () { return src; };
      var c = board.create('curve', [[0], [0]], { strokeColor: o.color || JXG.Options.text.strokeColor, strokeWidth: o.width || 2, dash: o.dash || 0, fillColor: o.fill || 'none', fillOpacity: o.fill ? (o.opacity == null ? 0.3 : o.opacity) : 0, highlight: false, fixed: true, withLabel: false, layer: o.layer == null ? 5 : o.layer });
      c.updateDataArray = function () { var X = [], Y = []; f().forEach(function (l) { l.forEach(function (p) { X.push(p[0]); Y.push(p[1]); }); X.push(NaN); Y.push(NaN); }); this.dataX = X; this.dataY = Y; };
      c.fullUpdate(); return c;
    };
    /* Nới khung để hình không bị cắt mép khi tỉ lệ khung vẽ (tối thiểu 320 px cao) khác tỉ lệ bbox: bbox: CO.khung(ui, [...], ratio, maxH) */
    CO.khung = function (ui, b, ratio, maxH) {
      var w = ui.stage.clientWidth || 600, h = Math.max(320, Math.min(maxH || 520, Math.round(w * (ratio || 0.72)))), asp = w / h, bw = b[2] - b[0], bh = b[1] - b[3], d;
      if (bw / bh > asp) { d = (bw / asp - bh) / 2; return [b[0], b[1] + d, b[2], b[3] - d]; }
      d = (bh * asp - bw) / 2; return [b[0] - d, b[1], b[2] + d, b[3]];
    };
    /* Vạch chia tròn số cho đồ thị. k: 'x' | 'y'; W: chiều dài trục (đơn vị hình); max: hàm trả giá trị ứng với W; o: {n: số vạch mong muốn, luoi: chiều dài lưới, off, duoi: '%'} */
    CO.buoc = function (max, n) { var t = max / (n || 5), p = Math.pow(10, Math.floor(Math.log(t) / Math.LN10 + 1e-9)), b = p; [1, 2, 2.5, 5, 10].forEach(function (m) { if (Math.abs(Math.log(m * p / t)) < Math.abs(Math.log(b / t))) b = m * p; }); return b; };
    CO.vach = function (board, k, W, max, color, o) {
      o = Object.assign({ n: 5, off: k === 'x' ? 0.55 : 0.25, duoi: '' }, o); var x = k === 'x', i;
      var at = function (j) { var m = max(), v = CO.buoc(m, o.n) * j; return v <= m * 1.001 ? { v: v, p: W * v / m } : null; };
      CO.draw(board, function () { var L = [], j, a, d = o.luoi || -0.15; for (j = 1; j <= 10; j++) if ((a = at(j))) L.push(x ? [[a.p, 0], [a.p, d]] : [[0, a.p], [d, a.p]]); return L; }, { color: color, width: o.luoi ? 0.5 : 2, dash: o.luoi ? 2 : 0 });
      for (i = 1; i <= 10; i++) (function (j) { CO.text(board, function () { var a = at(j), p = a ? a.p : 0; return x ? [p, -o.off] : [-o.off, p]; }, function () { var a = at(j); return a ? CO.s(a.v, 4) + o.duoi : ''; }, color, { fontSize: 12, anchorX: x ? 'middle' : 'right' }); })(i);
    };
    var fn = function (p) { return typeof p === 'function' ? p : (p && p.X ? function () { return [p.X(), p.Y()]; } : function () { return p; }); };
    var hid = function (board, f) { return board.create('point', [function () { return f()[0]; }, function () { return f()[1]; }], { visible: false, withLabel: false }); };
    /* Mũi tên lực. at: điểm đặt (mảng/hàm/điểm JXG); F: [Fx,Fy] hoặc hàm; o: {scale: đơn vị hình cho 1 N, into: true (ngọn chạm điểm đặt), label: 'F' hoặc hàm, width, dash, off: 0.38} */
    CO.force = function (board, at, F, color, o) {
      o = Object.assign({ scale: 1, width: 3.5, off: 0.38 }, o); at = fn(at); F = fn(F);
      var a = function () { var p = at(), v = CO.mul(o.scale, F()); return o.into ? CO.sub(p, v) : p; }, b = function () { var p = at(), v = CO.mul(o.scale, F()); return o.into ? p : CO.add(p, v); };
      var vis = function () { return CO.len(F()) * o.scale > 0.03; };
      var ar = board.create('arrow', [hid(board, a), hid(board, b)], { strokeColor: color, highlightStrokeColor: color, strokeWidth: o.width, dash: o.dash || 0, fixed: true, highlight: false, lastArrow: { type: 2, size: 6 }, visible: vis });
      if (o.label) {
        var L = function () { var p = o.into ? a() : b(), u = CO.unit(F()); return CO.add(p, CO.mul(o.into ? -o.off : o.off, u)); };
        board.create('text', [function () { return L()[0]; }, function () { return L()[1]; }, o.label], { color: color, fixed: true, highlight: false, anchorX: 'middle', anchorY: 'middle', fontSize: o.size || 15, cssStyle: 'font-weight:600', visible: vis });
      }
      return ar;
    };
    /* Mũi tên cong mômen; M: số hoặc hàm (ẩn khi ≈ 0) */
    CO.couple = function (board, c, r, M, color, o) {
      c = fn(c); var m = typeof M === 'function' ? M : function () { return M; };
      return CO.draw(board, function () { return Math.abs(m()) < 1e-6 ? [] : CO.shape.moment(c(), r, m()); }, Object.assign({ color: color, width: 3 }, o));
    };
    CO.text = function (board, p, s, color, o) { p = fn(p); return board.create('text', [function () { return p()[0]; }, function () { return p()[1]; }, s], Object.assign({ color: color, fixed: true, highlight: false, anchorX: 'middle', anchorY: 'middle', fontSize: 14 }, o)); };
    /* Vẽ lại chữ có $…$, $$…$$ */
    CO.render = function (el, html) {
      if (el.__h === html) return; el.__h = html; el.innerHTML = html;
      function go() { if (window.renderMathInElement) window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); }
      if (window.renderMathInElement) go(); else window.addEventListener('load', go);
    };
    /* Bảng tính toán dưới hình: var P = CO.panel(ui); P('$$…$$') */
    /* Nhãn 'F_x', 'M_O' trong bảng điều khiển → chỉ số dưới thật */
    CO.nhan = function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), t, L = [];
      while ((t = w.nextNode())) if (/(^|[^A-Za-z0-9])[A-Za-zα-ωΔ]_[A-Za-z0-9]/.test(t.data) && !t.parentNode.closest('svg,.jxgbox,.katex,.co-panel,option,script,style')) L.push(t);
      L.forEach(function (t) { var s = document.createElement('span'); s.innerHTML = t.data.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/(^|[^A-Za-z0-9])([A-Za-zα-ωΔ])_([A-Za-z0-9]{1,2})/g, '$1$2<sub>$3</sub>'); t.parentNode.replaceChild(s, t); });
    };
    /* Khung đổi cỡ: canh lại vùng nhìn gốc (board2d lấy vùng đã bị cắt), trừ khi người đọc đã tự phóng to hay dời hình */
    if (GeoWidget.board2d && !GeoWidget.board2d.__co) {
      var goc2d = GeoWidget.board2d;
      GeoWidget.board2d = function (ui, opts) {
        setTimeout(function () { if (ui.el) CO.nhan(ui.el); }, 0); var api = goc2d(ui, opts), dung = false, rv = api.resetView, s = ui.stage;
        api.resetView = function () { dung = false; rv(); };
        s.addEventListener('wheel', function () { dung = true; }, { passive: true, capture: true });
        s.addEventListener('pointerdown', function (e) { if (e.shiftKey) dung = true; }, true);
        s.addEventListener('touchstart', function (e) { if (e.touches.length > 1) dung = true; }, { passive: true, capture: true });
        new ResizeObserver(function () { if (api.board && !dung) { rv(); api.board.fullUpdate(); } }).observe(s);
        return api;
      };
      GeoWidget.board2d.__co = true;
    }
    CO.panel = function (ui) { setTimeout(function () { CO.nhan(ui.el); }, 0); var d = document.createElement('div'); d.className = 'co-panel'; d.setAttribute('aria-live', 'polite'); d.style.cssText = 'padding:8px 14px;overflow-x:auto;border-top:1px solid var(--border)'; ui.el.appendChild(d); return function (h) { CO.render(d, h); }; };

    /* ---------- 3D (tọa độ cơ học: x về phía người xem, y sang phải, z lên). LUÔN đổi bằng CO.p3 ---------- */
    CO.p3 = function (v) { return [v[1], v[2], v[0]]; };
    var cyl = function (S, p, q, r, color, g, op) {
      var T = S.T, a = new T.Vector3().fromArray(CO.p3(p)), b = new T.Vector3().fromArray(CO.p3(q)), d = b.clone().sub(a), l = d.length(); if (l < 1e-6) return null;
      var m = new T.Mesh(new T.CylinderGeometry(r, r, l, 16), S.mat(color, op == null ? 1 : op)); m.position.copy(a.add(b).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); g.add(m); return m;
    };
    CO.rod3 = function (S, p, q, color, g, r, op) { return cyl(S, p, q, (r || 0.04) * S.K, color, g, op); };
    /* mũi tên p → q; o: {r, label, two: true (hai đầu nhọn, dùng cho vectơ mômen)} */
    CO.arrow3 = function (S, p, q, color, g, o) {
      o = o || {}; var r = (o.r || 0.028) * S.K, d = CO.sub(q, p), l = CO.len(d); if (l < 1e-4) return;
      var u = CO.unit(d), h = Math.min(0.24 * S.K, l * 0.45), T = S.T;
      function cone(tip) { var c = new T.Mesh(new T.ConeGeometry(r * 2.8, h, 18), S.mat(color, 1)); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3().fromArray(CO.p3(u))); c.position.fromArray(CO.p3(CO.sub(tip, CO.mul(h / 2, u)))); g.add(c); }
      cyl(S, p, CO.sub(q, CO.mul(h * 0.9, u)), r, color, g); cone(q); if (o.two) cone(CO.sub(q, CO.mul(h * 0.75, u)));
      if (o.label) g.add(S.label(o.label, CO.p3(CO.add(q, CO.mul(0.2 * S.K, u))), o.size || 0.2));
    };
    CO.axes3 = function (S, len, g) { [[len, 0, 0], [0, len, 0], [0, 0, len]].forEach(function (v, i) { g.add(S.line(CO.p3([0, 0, 0]), CO.p3(v), { color: 0x8899aa })); g.add(S.label('xyz'[i], CO.p3(CO.mul(1.06, v)), 0.17)); }); };
    /* tấm phẳng qua các đỉnh (đa giác lồi) */
    CO.plate3 = function (S, pts, color, g, op) {
      var T = S.T, v = [], i; for (i = 1; i < pts.length - 1; i++) [pts[0], pts[i], pts[i + 1]].forEach(function (p) { v.push.apply(v, CO.p3(p)); });
      var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(v, 3)); geo.computeVertexNormals(); var m = new T.Mesh(geo, S.mat(color, op == null ? 0.35 : op)); g.add(m);
      pts.forEach(function (p, k) { g.add(S.line(CO.p3(p), CO.p3(pts[(k + 1) % pts.length]), { color: color, depthTest: true })); }); return m;
    };
    CO.dot3 = function (S, p, color, g, r, label) { g.add(S.dot(CO.p3(p), color, r)); if (label) g.add(S.label(label, CO.p3(CO.add(p, [0, 0, 0.18 * S.K])), 0.18)); };
    /* Khuôn dựng lại nhóm: var R = CO.group3(S, function (g) {…}); R() */
    CO.group3 = function (S, build) { var g = null; function go() { if (!S) return; if (g) S.dispose(g); g = new S.T.Group(); S.scene.add(g); build(g); } if (S) S.onTheme(go); return go; };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = CO; else root.CO = CO;
})(typeof window !== 'undefined' ? window : this);
