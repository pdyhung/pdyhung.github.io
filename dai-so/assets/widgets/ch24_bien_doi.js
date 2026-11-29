(function () {
  'use strict';
  var f = function (x) { x = Math.abs(x) < 1e-9 ? 0 : x; return String(Math.round(x * 100) / 100).replace('.', ','); };
  var BR = 'display:inline-table;border-collapse:separate;border-spacing:0;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:9px;margin:2px 6px;vertical-align:middle';
  var HL = 'rgba(37,99,235,.22)', HL2 = 'rgba(234,88,12,.30)';
  function mk(m, n, fn) { var A = []; for (var i = 0; i < m; i++) { A.push([]); for (var j = 0; j < n; j++) A[i].push(fn(i, j)); } return A; }
  function mmul(A, B) { return mk(A.length, B[0].length, function (i, j) { var s = 0; for (var k = 0; k < B.length; k++) s += A[i][k] * B[k][j]; return s; }); }
  function madd(A, B, s) { return mk(A.length, A[0].length, function (i, j) { return A[i][j] + s * B[i][j]; }); }
  function msc(k, A) { return mk(A.length, A[0].length, function (i, j) { return k * A[i][j]; }); }
  function same(A, B) { for (var i = 0; i < A.length; i++) for (var j = 0; j < A[0].length; j++) if (Math.abs(A[i][j] - B[i][j]) > 1e-9) return false; return true; }
  function eye(n) { return mk(n, n, function (i, j) { return i === j ? 1 : 0; }); }
  function show(M, o) {
    o = o || {};
    var h = '<table style="' + BR + '">';
    for (var i = 0; i < M.length; i++) {
      h += '<tr>';
      for (var j = 0; j < M[0].length; j++) {
        var bg = o.hl ? o.hl(i, j) : '';
        h += '<td style="padding:3px 9px;text-align:right;font-variant-numeric:tabular-nums;' + (bg ? 'background:' + bg + ';' : '') + (o.aug === j ? 'border-left:1px dashed currentColor;' : '') + '">' + f(M[i][j]) + '</td>';
      }
      h += '</tr>';
    }
    return h + '</table>';
  }
  function tag(title, inner) { return '<div style="display:inline-block;margin:6px 10px;text-align:center"><div style="font-size:.85em;opacity:.8">' + title + '</div>' + inner + '</div>'; }
  /* lưới ô nhập số */
  function grid(parent, M, onCh, onFocus) {
    var m = M.length, n = M[0].length, ins = [];
    var t = document.createElement('div');
    t.style.cssText = 'display:inline-grid;gap:4px;padding:6px 8px;margin:2px 6px;vertical-align:middle;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:9px;grid-template-columns:repeat(' + n + ',58px)';
    for (var i = 0; i < m; i++) {
      ins.push([]);
      for (var j = 0; j < n; j++) {
        var x = document.createElement('input'); x.type = 'number'; x.className = 'num'; x.step = 'any'; x.value = M[i][j];
        x.setAttribute('aria-label', 'phần tử hàng ' + (i + 1) + ' cột ' + (j + 1));
        x.style.cssText = 'width:58px;box-sizing:border-box;text-align:center;padding:4px 2px';
        (function (i, j) { x.addEventListener('input', onCh); x.addEventListener('focus', function () { if (onFocus) onFocus(i, j); }); })(i, j);
        t.appendChild(x); ins[i].push(x);
      }
    }
    parent.appendChild(t);
    return {
      ins: ins,
      read: function () { return mk(m, n, function (i, j) { var v = parseFloat(String(ins[i][j].value).replace(',', '.')); return isNaN(v) ? 0 : v; }); },
      write: function (A) { for (var i = 0; i < m; i++) for (var j = 0; j < n; j++) ins[i][j].value = A[i][j]; },
      hl: function (fn) { for (var i = 0; i < m; i++) for (var j = 0; j < n; j++) ins[i][j].style.background = fn(i, j) || ''; }
    };
  }
  function holder(ui) { var d = document.createElement('div'); d.style.cssText = 'padding:10px;overflow-x:auto;text-align:center'; ui.stage.appendChild(d); return d; }
  GeoWidget.register('ch24_bien_doi', function (ui, el) {

    var s2 = Math.SQRT1_2;
    var PRE2 = { id: [1, 0, 0, 1], r90: [0, -1, 1, 0], r45: [s2, -s2, s2, s2], sx: [1, 0, 0, -1], sy: [-1, 0, 0, 1], k2: [2, 0, 0, 2], cut: [1, 1, 0, 1], pr: [1, 0, 0, 0] };
    var st = { a: 1, b: 0, c: 0, d: 1, px: 1, py: 1 };
    var mkS = function (label, key) { return ui.slider({ label: label, min: -3, max: 3, step: 0.25, value: st[key], decimals: 2, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    var S = { a: mkS('a (hàng 1, cột 1)', 'a'), b: mkS('b (hàng 1, cột 2)', 'b'), c: mkS('c (hàng 2, cột 1)', 'c'), d: mkS('d (hàng 2, cột 2)', 'd') };
    ui.select({ label: 'Phép biến đổi mẫu', value: 'id', options: [['id', 'Đồng nhất'], ['r90', 'Quay 90° (ngược chiều kim đồng hồ)'], ['r45', 'Quay 45°'], ['sx', 'Đối xứng qua trục Ox'], ['sy', 'Đối xứng qua trục Oy'], ['k2', 'Phóng to gấp 2'], ['cut', 'Biến dạng trượt (shear)'], ['pr', 'Chiếu lên trục Ox']], onChange: function (v) { var p = PRE2[v]; st.a = p[0]; st.b = p[1]; st.c = p[2]; st.d = p[3]; S.a.set(st.a); S.b.set(st.b); S.c.set(st.c); S.d.set(st.d); B.build(draw); } });
    var out = ui.readout([['M', 'Ma trận M'], ['cols', 'Ảnh của i và j (hai cột)'], ['det', 'Định thức ad − bc'], ['area', 'Diện tích ảnh của hình vuông đơn vị'], ['P', 'Điểm P → M·P']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 6, 6, -6], axis: true, grid: true, aria: 'Ảnh của hình qua phép biến đổi ma trận' });
    var T = function (x, y) { return [st.a * x + st.b * y, st.c * x + st.d * y]; };
    var HOUSE = [[0, 0], [1, 0], [1, 1], [0.5, 1.6], [0, 1]];
    function refresh() {
      var q = T(st.px, st.py), dt = st.a * st.d - st.b * st.c;
      out('M', '(' + f(st.a) + ' ' + f(st.b) + ') (' + f(st.c) + ' ' + f(st.d) + ')');
      out('cols', 'i → (' + f(st.a) + '; ' + f(st.c) + '),  j → (' + f(st.b) + '; ' + f(st.d) + ')');
      out('det', f(dt)); out('area', '|ad − bc| = ' + f(Math.abs(dt)));
      out('P', '(' + f(st.px) + '; ' + f(st.py) + ') → (' + f(q[0]) + '; ' + f(q[1]) + ')');
    }
    function draw(board, C) {
      var o = { vertices: { visible: false }, borders: { strokeColor: C.blue, strokeWidth: 2, dash: 2 }, fillColor: C.fillBlue, highlight: false, fixed: true };
      board.create('polygon', HOUSE.map(function (v) { return [v[0], v[1]]; }), o);
      var im = HOUSE.map(function (v) { var t = T(v[0], v[1]); return [t[0], t[1]]; });
      board.create('polygon', im, { vertices: { visible: false }, borders: { strokeColor: C.orange, strokeWidth: 3 }, fillColor: C.fillOrange, highlight: false, fixed: true });
      board.create('arrow', [[0, 0], [st.a, st.c]], { strokeColor: C.green, strokeWidth: 3, fixed: true, highlight: false });
      board.create('arrow', [[0, 0], [st.b, st.d]], { strokeColor: C.purple, strokeWidth: 3, fixed: true, highlight: false });
      board.create('text', [function () { return st.a + 0.1; }, function () { return st.c + 0.2; }, "i'"], { color: C.green, fixed: true });
      board.create('text', [function () { return st.b + 0.1; }, function () { return st.d + 0.2; }, "j'"], { color: C.purple, fixed: true });
      var P = board.create('point', [st.px, st.py], { name: 'P', size: 5, color: C.blue, snapToGrid: false });
      var Q = board.create('point', [function () { return T(P.X(), P.Y())[0]; }, function () { return T(P.X(), P.Y())[1]; }], { name: "P'", size: 5, color: C.red, fixed: true });
      P.on('drag', function () { st.px = P.X(); st.py = P.Y(); refresh(); });
      refresh();
    }
    B.build(draw);
    el.__debug = function () { return st; };
  });
})();
