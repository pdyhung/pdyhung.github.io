/* la.js — Thư viện đại số tuyến tính dùng chung (trình duyệt: window.LA; Node: require('../../book/assets/widgets/la.js')).
   Mọi số là PHÂN SỐ chính xác {n, d}; hàm nhận số thường (2, -0.5, '3/4') hoặc phân số, trả về phân số.
   Đổi ra số thường: LA.num(x) (nhận phân số, vectơ hoặc ma trận). Ma trận = mảng các dòng; vectơ = mảng 1 chiều.
   KHÔNG sửa tệp này khi viết chương; thiếu hàm nào thì viết trong widget của chương. */
(function (root) {
  'use strict';
  var LA = {};
  /* ---------- Phân số ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function mk(n, d) { if (d === 0) throw new Error('Chia cho 0'); if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g || 0, d: d / g }; }
  function fr(x) {
    if (x && typeof x === 'object' && 'n' in x) return x;
    if (typeof x === 'string') { var p = x.replace(',', '.').split('/'); return p.length > 1 ? div(fr(+p[0]), fr(+p[1])) : fr(+p[0]); }
    if (!isFinite(x)) throw new Error('Số không hợp lệ: ' + x);
    if (Number.isInteger(x)) return { n: x || 0, d: 1 };
    var s = x < 0 ? -1 : 1, v = Math.abs(x), h0 = 0, h1 = 1, k0 = 1, k1 = 0, y = v;   // liên phân số
    for (var i = 0; i < 24; i++) {
      var a = Math.floor(y), h = a * h1 + h0, k = a * k1 + k0;
      if (k > 1e6) break;
      h0 = h1; h1 = h; k0 = k1; k1 = k;
      if (Math.abs(v - h / k) < 1e-10) break;
      y = 1 / (y - a);
    }
    return mk(s * h1, k1);
  }
  function add(a, b) { a = fr(a); b = fr(b); return mk(a.n * b.d + b.n * a.d, a.d * b.d); }
  function neg(a) { a = fr(a); return { n: -a.n || 0, d: a.d }; }
  function sub(a, b) { return add(a, neg(b)); }
  function mul(a, b) { a = fr(a); b = fr(b); return mk(a.n * b.n, a.d * b.d); }
  function div(a, b) { a = fr(a); b = fr(b); return mk(a.n * b.d, a.d * b.n); }
  function isZero(a) { return fr(a).n === 0; }
  LA.fr = fr; LA.add = add; LA.sub = sub; LA.mul = mul; LA.div = div; LA.neg = neg; LA.isZero = isZero;
  LA.num = function (x) { if (typeof x === 'string') x = fr(x); return Array.isArray(x) ? x.map(LA.num) : (x && typeof x === 'object' ? x.n / x.d : +x); };

  /* ---------- Vectơ ---------- */
  LA.vadd = function (u, v) { return u.map(function (x, i) { return add(x, v[i]); }); };
  LA.vsub = function (u, v) { return u.map(function (x, i) { return sub(x, v[i]); }); };
  LA.vscale = function (c, u) { return u.map(function (x) { return mul(c, x); }); };
  LA.dot = function (u, v) { return u.reduce(function (s, x, i) { return add(s, mul(x, v[i])); }, fr(0)); };
  LA.norm = function (u) { return Math.sqrt(LA.num(LA.dot(u, u))); };           // số thường
  LA.cross = function (a, b) { return [sub(mul(a[1], b[2]), mul(a[2], b[1])), sub(mul(a[2], b[0]), mul(a[0], b[2])), sub(mul(a[0], b[1]), mul(a[1], b[0]))]; };
  LA.angle = function (u, v) { var c = LA.num(LA.dot(u, v)) / (LA.norm(u) * LA.norm(v)); return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI; }; // độ

  /* ---------- Ma trận ---------- */
  LA.mat = function (A) { return A.map(function (r) { return r.map(fr); }); };
  LA.I = function (n) { var M = []; for (var i = 0; i < n; i++) { M.push([]); for (var j = 0; j < n; j++) M[i].push(fr(i === j ? 1 : 0)); } return M; };
  LA.T = function (A) { return A[0].map(function (_, j) { return A.map(function (r) { return fr(r[j]); }); }); };
  LA.madd = function (A, B) { return A.map(function (r, i) { return LA.vadd(r, B[i]); }); };
  LA.mscale = function (c, A) { return A.map(function (r) { return LA.vscale(c, r); }); };
  LA.mm = function (A, B) { if (A[0].length !== B.length) throw new Error('Kích thước không khớp'); var Bt = LA.T(B); return A.map(function (r) { return Bt.map(function (c) { return LA.dot(r, c); }); }); };
  LA.mv = function (A, x) { if (A[0].length !== x.length) throw new Error('Kích thước không khớp'); return A.map(function (r) { return LA.dot(r, x); }); };
  LA.cols = function (A) { return LA.T(A); };                       // danh sách vectơ cột
  LA.fromCols = function (vs) { return LA.T(vs); };                 // ghép các vectơ cột thành ma trận
  LA.augment = function (A, B) { return A.map(function (r, i) { return r.map(fr).concat([].concat(B[i]).map(fr)); }); };
  /* rref(A, {cols}) → { R, pivots: [chỉ số cột], steps: [{ op: 'LaTeX phép biến đổi', M: ma trận sau bước, rows: [dòng bị đổi] }] }
     cols: chỉ tìm trụ trong cols cột đầu (dùng cho ma trận mở rộng) */
  LA.rref = function (A, o) {
    var M = LA.mat(A), m = M.length, n = M[0].length, lim = o && o.cols || n, r = 0, piv = [], steps = [];
    function snap(op, rows) { steps.push({ op: op, M: M.map(function (x) { return x.slice(); }), rows: rows }); }
    for (var c = 0; c < lim && r < m; c++) {
      var p = -1, i;
      for (i = r; i < m; i++) if (!isZero(M[i][c])) { if (p < 0) p = i; if (Math.abs(LA.num(M[i][c])) === 1) { p = i; break; } }
      if (p < 0) continue;
      if (p !== r) { var t = M[p]; M[p] = M[r]; M[r] = t; snap('d_{' + (r + 1) + '} \\leftrightarrow d_{' + (p + 1) + '}', [r, p]); }
      var pv = M[r][c];
      if (LA.num(pv) !== 1) { var k = div(1, pv); M[r] = LA.vscale(k, M[r]); snap('d_{' + (r + 1) + '} \\to ' + coef(k) + 'd_{' + (r + 1) + '}', [r]); }
      for (i = 0; i < m; i++) if (i !== r && !isZero(M[i][c])) {
        var f = M[i][c]; M[i] = LA.vsub(M[i], LA.vscale(f, M[r]));
        snap('d_{' + (i + 1) + '} \\to d_{' + (i + 1) + '} ' + (f.n > 0 ? '- ' : '+ ') + coef(f.n > 0 ? f : neg(f)) + 'd_{' + (r + 1) + '}', [i]);
      }
      piv.push(c); r++;
    }
    return { R: M, pivots: piv, steps: steps };
  };
  function coef(k) { k = fr(k); return k.d === 1 && k.n === 1 ? '' : (k.d === 1 && k.n === -1 ? '-' : LA.texN(k)); }
  LA.rank = function (A) { return LA.rref(A).pivots.length; };
  LA.nullBasis = function (A) {                                     // cơ sở N(A) (mảng vectơ, rỗng nếu N(A) = {0})
    var e = LA.rref(A), n = A[0].length, out = [];
    for (var f = 0; f < n; f++) if (e.pivots.indexOf(f) < 0) { var v = []; for (var j = 0; j < n; j++) v.push(fr(j === f ? 1 : 0)); e.pivots.forEach(function (pc, i) { v[pc] = neg(e.R[i][f]); }); out.push(v); }
    return out;
  };
  LA.colBasis = function (A) { var c = LA.cols(A); return LA.rref(A).pivots.map(function (j) { return c[j]; }); };
  LA.rowBasis = function (A) { return LA.rref(A).R.filter(function (r) { return !r.every(isZero); }); };
  LA.leftNullBasis = function (A) { return LA.nullBasis(LA.T(A)); };
  LA.minor = function (A, i, j) { return A.filter(function (_, a) { return a !== i; }).map(function (r) { return r.filter(function (_, b) { return b !== j; }); }); };
  LA.det = function (A) {
    if (A.length !== A[0].length) throw new Error('Cần ma trận vuông');
    if (A.length === 1) return fr(A[0][0]);
    if (A.length === 2) return sub(mul(A[0][0], A[1][1]), mul(A[0][1], A[1][0]));
    return A[0].reduce(function (s, x, j) { return isZero(x) ? s : add(s, mul(mul(j % 2 ? -1 : 1, x), LA.det(LA.minor(A, 0, j)))); }, fr(0));
  };
  LA.inv = function (A) { var n = A.length, e = LA.rref(LA.augment(A, LA.I(n)), { cols: n }); return e.pivots.length < n ? null : e.R.map(function (r) { return r.slice(n); }); }; // null nếu không khả nghịch
  /* solve(A, b) → { type: 'unique'|'infinite'|'none', x: nghiệm riêng (biến tự do = 0), basis: cơ sở N(A), rref: kết quả rref của [A|b] } */
  LA.solve = function (A, b) {
    var n = A[0].length, e = LA.rref(LA.augment(A, b), { cols: n });
    var bad = e.R.some(function (r) { return r.slice(0, n).every(isZero) && !isZero(r[n]); });
    if (bad) return { type: 'none', x: null, basis: [], rref: e };
    var x = []; for (var i = 0; i < n; i++) x.push(fr(0)); e.pivots.forEach(function (c, i) { x[c] = e.R[i][n]; });
    var B = LA.nullBasis(A); return { type: B.length ? 'infinite' : 'unique', x: x, basis: B, rref: e };
  };
  LA.projMatrix = function (A) { var At = LA.T(A); return LA.mm(LA.mm(A, LA.inv(LA.mm(At, A))), At); };  // chiếu lên C(A), cột A phải độc lập
  LA.lsq = function (A, b) { var At = LA.T(A); return LA.mv(LA.inv(LA.mm(At, A)), LA.mv(At, b)); };       // nghiệm bình phương tối thiểu
  LA.gsOrtho = function (vs) { var W = []; vs.forEach(function (v) { var w = v.map(fr); W.forEach(function (u) { w = LA.vsub(w, LA.vscale(div(LA.dot(v, u), LA.dot(u, u)), u)); }); if (!w.every(isZero)) W.push(w); }); return W; }; // Gram–Schmidt CHƯA chuẩn hóa (chính xác)
  LA.unit = function (u) { var n = LA.norm(u); return LA.num(u).map(function (x) { return x / n; }); };                       // số thường
  LA.eig2 = function (A) {                                           // cấp 2, số thường: { tr, det, disc, vals: [..], vecs: [[x,y],..] } (vals rỗng nếu trị riêng phức)
    var M = LA.num(LA.mat(A)), a = M[0][0], b = M[0][1], c = M[1][0], d = M[1][1], tr = a + d, det = a * d - b * c, D = tr * tr - 4 * det;
    if (Math.abs(D) < 1e-12) D = 0;
    var vals = D < 0 ? [] : (D === 0 ? [tr / 2] : [(tr + Math.sqrt(D)) / 2, (tr - Math.sqrt(D)) / 2]);
    var vecs = vals.map(function (l) { var v = Math.abs(b) > 1e-12 ? [b, l - a] : (Math.abs(c) > 1e-12 ? [l - d, c] : (Math.abs(a - l) < 1e-12 ? [1, 0] : [0, 1])); var n = Math.hypot(v[0], v[1]); return [v[0] / n, v[1] / n]; });
    return { tr: tr, det: det, disc: D, vals: vals, vecs: vecs };    // A = kI: chỉ trả 1 vectơ, tự xử lý (mọi vectơ khác 0 là vectơ riêng)
  };

  /* ---------- Hiển thị LaTeX ---------- */
  LA.texN = function (x, dec) {                                      // dec: ép thập phân với dec chữ số; bỏ trống: phân số (mẫu > 999 → thập phân)
    var f = fr(x), v = f.n / f.d;
    if (dec != null || f.d > 999) { var s = (+v.toFixed(dec == null ? 2 : dec)).toString(); if (s === '-0') s = '0'; return s.replace('.', '{,}'); }
    return f.d === 1 ? String(f.n) : (f.n < 0 ? '-' : '') + '\\tfrac{' + Math.abs(f.n) + '}{' + f.d + '}';
  };
  function gap(A, dec) { return dec == null && A.some(function (r) { return r.some(function (x) { return fr(x).d !== 1; }); }) ? '\\\\[3pt]' : '\\\\'; }   // giãn dòng khi có phân số
  LA.texV = function (v, dec) { return '\\begin{bmatrix}' + v.map(function (x) { return LA.texN(x, dec); }).join(gap([v], dec)) + '\\end{bmatrix}'; };
  /* texM(A, { dec, bar: số cột trước vạch, hl: [dòng tô màu], pivots: [[i,j],…] tô màu trụ }) */
  LA.texM = function (A, o) {
    o = o || {}; var n = A[0].length, bar = o.bar, spec = '';
    for (var j = 0; j < n; j++) spec += (j > 0 && j === bar ? '|' : '') + 'r';
    return '\\left[\\begin{array}{' + spec + '}' + A.map(function (r, i) {
      return r.map(function (x, j) {
        var s = LA.texN(x, o.dec), c = '';
        if ((o.pivots || []).some(function (p) { return p[0] === i && p[1] === j; })) c = '#e8590c'; else if ((o.hl || []).indexOf(i) >= 0) c = '#3b82f6';
        return c ? '{\\color{' + c + '}' + s + '}' : s;
      }).join('&');
    }).join(gap(A, o.dec)) + '\\end{array}\\right]';
  };
  /* texComb([2,-1], ['\\vec v_1','\\vec v_2']) → 2\vec v_1 - \vec v_2 */
  LA.texComb = function (cs, names) {
    var s = ''; cs.forEach(function (c, i) { c = fr(c); if (c.n === 0) return; var a = c.n < 0 ? neg(c) : c; s += (s ? (c.n < 0 ? ' - ' : ' + ') : (c.n < 0 ? '-' : '')) + coef(a) + names[i]; }); return s || '0';
  };

  /* ---------- Chỉ dùng trong trình duyệt ---------- */
  if (typeof document !== 'undefined' && root && root.document) {
    var css = document.createElement('style');
    css.textContent = '.la-panel{padding:12px 16px;border-top:1px solid var(--border);overflow-x:auto;overflow-y:hidden;line-height:1.7}.la-panel .katex-display{margin:.5em 0}' +
      '.la-mat{display:inline-grid;max-width:100%;box-sizing:border-box;gap:4px;padding:4px 8px;border-left:2px solid var(--text);border-right:2px solid var(--text);border-radius:6px;justify-content:start}' +
      '.la-mat input{width:100%;min-width:0;box-sizing:border-box;padding:4px;text-align:center;font:inherit;font-size:14px;color:var(--text);background:var(--surface);border:1px solid var(--border);border-radius:6px}' +
      '.la-mat input.invalid{border-color:#cf222e}.la-mat input.bar{border-left:3px solid var(--muted)}.la-lbl{font-size:14px;margin:0 0 4px}';
    document.head.appendChild(css);
    /* Chuỗi HTML có $…$ / $$…$$ → phần tử (KaTeX) */
    LA.render = function (el, html) {
      el.innerHTML = html;
      if (root.renderMathInElement) root.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
      return el;
    };
    /* Bảng kết quả toán dưới hình: var P = LA.panel(ui); P('$$…$$') */
    LA.panel = function (ui) { var d = document.createElement('div'); d.className = 'la-panel'; d.setAttribute('aria-live', 'polite'); ui.el.appendChild(d); return function (html) { LA.render(d, html); }; };
    /* Ô nhập ma trận: var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: [[1,2],[3,4]], bar: cột có vạch, onChange: function (A) {…} }, parent)
       Nhận số nguyên, thập phân, phân số a/b. mi.get() → ma trận phân số; mi.set(M) (không gọi onChange). Vectơ cột: value [[1],[2]]. */
    LA.matrixInput = function (ui, o, parent) {
      var box = document.createElement('div'); box.className = 'ctl';
      if (o.label) { var l = document.createElement('div'); l.className = 'la-lbl'; LA.render(l, o.label); box.appendChild(l); }
      var g = document.createElement('div'); g.className = 'la-mat'; g.style.gridTemplateColumns = 'repeat(' + o.value[0].length + ', minmax(0, 52px))'; box.appendChild(g);
      var cur = LA.mat(o.value);
      function str(x) { x = fr(x); return x.d === 1 ? String(x.n) : x.n + '/' + x.d; }
      function parse(s) { s = s.replace(/−/g, '-').replace(/\s/g, ''); if (!/^[-+]?\d*([.,]\d+)?(\/-?\d+)?$/.test(s) || !/\d/.test(s)) return null; try { return fr(s); } catch (e) { return null; } }
      var ins = cur.map(function (r, i) { return r.map(function (x, j) {
        var e = document.createElement('input'); e.type = 'text'; e.value = str(x); e.className = 'num' + (o.bar === j ? ' bar' : '');
        e.setAttribute('aria-label', 'dòng ' + (i + 1) + ', cột ' + (j + 1));
        function commit() {
          var v = parse(e.value);
          if (!v || Math.abs(LA.num(v)) > 999) { e.classList.add('invalid'); return; }
          e.classList.remove('invalid'); if (LA.num(v) === LA.num(cur[i][j])) return;
          cur[i][j] = v; if (o.onChange) o.onChange(cur.map(function (q) { return q.slice(); }));
        }
        e.addEventListener('change', commit); e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') commit(); });
        g.appendChild(e); return e;
      }); });
      (parent || ui.side).appendChild(box);
      return { get: function () { return cur.map(function (r) { return r.slice(); }); }, set: function (M) { cur = LA.mat(M); cur.forEach(function (r, i) { r.forEach(function (x, j) { ins[i][j].value = str(x); ins[i][j].classList.remove('invalid'); }); }); } };
    };
    /* 2D (JSXGraph): mũi tên cố định từ p tới q; p, q là [x,y] hoặc điểm JSXGraph */
    LA.arrow = function (board, p, q, color, o) { return board.create('arrow', [p, q], Object.assign({ strokeColor: color, highlightStrokeColor: color, strokeWidth: 3, lastArrow: { type: 2, size: 6 }, fixed: true }, o || {})); };
    /* Lưới ảnh của phép biến đổi M (ma trận 2×2 số thường, hoặc hàm trả về ma trận để cập nhật liên tục) */
    LA.grid2 = function (board, M, color, o) {
      o = o || {}; var N = o.n || 6, f = typeof M === 'function' ? M : function () { return M; };
      function im(x, y) { return [function () { var A = f(); return A[0][0] * x + A[0][1] * y; }, function () { var A = f(); return A[1][0] * x + A[1][1] * y; }]; }
      function seg(p, q, main) {
        var a = board.create('point', im(p[0], p[1]), { visible: false, withLabel: false }), b = board.create('point', im(q[0], q[1]), { visible: false, withLabel: false });
        board.create('segment', [a, b], { strokeColor: color, highlightStrokeColor: color, strokeWidth: main ? 2 : 1, strokeOpacity: main ? 0.8 : 0.4, fixed: true });
      }
      for (var k = -N; k <= N; k++) { seg([k, -N], [k, N], k === 0); seg([-N, k], [N, k], k === 0); }
    };
    /* 3D (scene3d): tọa độ TOÁN (x; y; z), z hướng lên → tọa độ three. Luôn đổi bằng LA.p3. */
    LA.p3 = function (v) { v = LA.num(v); return [v[1], v[2], v[0]]; };
    LA.arrow3 = function (S, p, q, color, group, r) {
      var T = S.T, a = new T.Vector3().fromArray(LA.p3(p)), b = new T.Vector3().fromArray(LA.p3(q)), d = b.clone().sub(a), len = d.length(); if (len < 1e-6) return null;
      r = (r || 0.03) * S.K; var hl = Math.min(r * 7, len * 0.4), m = new T.MeshStandardMaterial({ color: color, roughness: 0.5 }), g = new T.Group();
      var c = new T.Mesh(new T.CylinderGeometry(r, r, len - hl, 14), m); c.position.y = (len - hl) / 2;
      var h = new T.Mesh(new T.ConeGeometry(r * 2.6, hl, 18), m); h.position.y = len - hl / 2;
      g.add(c); g.add(h); g.position.copy(a); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); (group || S.scene).add(g); return g;
    };
    LA.axes3 = function (S, L, group) {
      group = group || S.scene;
      [['x', [L, 0, 0], 0xd1495b], ['y', [0, L, 0], 0x2e9e5b], ['z', [0, 0, L], 0x3b7ddd]].forEach(function (a) { LA.arrow3(S, [0, 0, 0], a[1], a[2], group, 0.012); group.add(S.label(a[0], LA.p3(a[1].map(function (t) { return t * 1.08; })), 0.22)); });
    };
    /* Mảnh mặt phẳng tâm p, phương u, v (không cần vuông góc), nửa cạnh L */
    LA.plane3 = function (S, p, u, v, L, color, opacity, group) {
      var T = S.T, W = LA.gsOrtho([u, v]); if (W.length < 2) return null; var a = LA.unit(W[0]), b = LA.unit(W[1]); p = LA.num(p);
      var q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (s) { return LA.p3([0, 1, 2].map(function (i) { return p[i] + L * (s[0] * a[i] + s[1] * b[i]); })); });
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([].concat(q[0], q[1], q[2], q[0], q[2], q[3]), 3)); g.computeVertexNormals();
      var me = new T.Mesh(g, S.mat(color, opacity == null ? 0.3 : opacity)); (group || S.scene).add(me); return me;
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = LA; else root.LA = LA;
})(typeof window !== 'undefined' ? window : this);
