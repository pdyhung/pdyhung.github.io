/* ch01_chon.js — Chọn đối tượng bằng cửa sổ (Select Window) và cách MIDAS viết danh sách số hiệu "1to3" */
(function () {
  'use strict';
  var XS = [0, 6, 12, 18], ZS = [0, 4, 8];
  function nodes() { var a = []; ZS.forEach(function (z, r) { XS.forEach(function (x, c) { a.push({ id: r * 4 + c + 1, x: x, z: z }); }); }); return a; }
  function elems() {
    var e = [];
    for (var s = 0; s < 2; s++) for (var c = 0; c < 4; c++) e.push({ id: s * 4 + c + 1, i: s * 4 + c + 1, j: (s + 1) * 4 + c + 1, kind: 'cột' });
    for (s = 1; s <= 2; s++) for (var b = 0; b < 3; b++) e.push({ id: 8 + (s - 1) * 3 + b + 1, i: s * 4 + b + 1, j: s * 4 + b + 2, kind: 'dầm' });
    return e;
  }
  /* nén danh sách số hiệu theo cú pháp MIDAS: 1 2 3 5 7 9 → "1to3 5to9by2" */
  function compress(ids) {
    ids = ids.slice().sort(function (a, b) { return a - b; }); var out = [], i = 0;
    while (i < ids.length) {
      var j = i; if (i + 1 < ids.length) { var st = ids[i + 1] - ids[i]; j = i + 1; while (j + 1 < ids.length && ids[j + 1] - ids[j] === st) j++;
        if (j - i >= 2) { out.push(ids[i] + 'to' + ids[j] + (st > 1 ? 'by' + st : '')); i = j + 1; continue; } }
      out.push(String(ids[i])); i++;
    }
    return out.join(' ');
  }
  GeoWidget.register('ch01_chon', function (ui, el) {
    var st = { x1: -1, x2: 19, z1: 7, z2: 9, act: false };
    var g = ui.group('Cửa sổ chọn (m)');
    [['x1', 'X trái'], ['x2', 'X phải'], ['z1', 'Z dưới'], ['z2', 'Z trên']].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: -2, max: 20, step: 0.5, onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    ui.checkbox('Activate: chỉ giữ phần đã chọn', st.act, function (v) { st.act = v; draw(); }, g);
    var out = ui.readout([['n', 'Nút được chọn'], ['e', 'Phần tử được chọn'], ['cnt', 'Số lượng'], ['inv', 'Phần tử bị Inactive']]);
    var K = MK.svg(ui, 820, 400, draw);
    var N = nodes(), E = elems();
    function draw() {
      var C = K.C(); K.clear();
      var sx = 38, X = function (x) { return 70 + x * sx; }, Z = function (z) { return 350 - z * sx; };
      var lo = Math.min(st.x1, st.x2), hi = Math.max(st.x1, st.x2), zl = Math.min(st.z1, st.z2), zh = Math.max(st.z1, st.z2);
      var inside = function (n) { return n.x >= lo && n.x <= hi && n.z >= zl && n.z <= zh; };
      var selN = N.filter(inside).map(function (n) { return n.id; });
      var selE = E.filter(function (e) { return selN.indexOf(e.i) >= 0 && selN.indexOf(e.j) >= 0; }).map(function (e) { return e.id; });
      E.forEach(function (e) {
        var a = N[e.i - 1], b = N[e.j - 1], on = selE.indexOf(e.id) >= 0, hide = st.act && !on && selE.length;
        K.line(X(a.x), Z(a.z), X(b.x), Z(b.z), { stroke: on ? C.red : (hide ? C.border : C.blue), 'stroke-width': on ? 6 : 4, 'stroke-dasharray': hide ? '6 6' : null });
        K.text((X(a.x) + X(b.x)) / 2 + (e.kind === 'cột' ? 8 : 0), (Z(a.z) + Z(b.z)) / 2 - 8, String(e.id), { fill: hide ? C.border : C.purple, 'font-size': 16, 'text-anchor': e.kind === 'cột' ? 'start' : 'middle' });
      });
      N.forEach(function (n) {
        var on = selN.indexOf(n.id) >= 0;
        K.circle(X(n.x), Z(n.z), on ? 7 : 5, { fill: on ? C.red : C.text });
        K.text(X(n.x) - 8, Z(n.z) + 22, String(n.id), { fill: C.text, 'font-size': 15, 'text-anchor': 'end' });
      });
      XS.forEach(function (x) { K.poly([[X(x), Z(0)], [X(x) - 10, Z(0) + 16], [X(x) + 10, Z(0) + 16]], { fill: 'none', stroke: C.text }); });
      K.el('rect', { x: X(lo), y: Z(zh), width: (hi - lo) * sx, height: (zh - zl) * sx, fill: C.fillOrange, stroke: C.orange, 'stroke-dasharray': '8 5', 'stroke-width': 2 });
      out('n', selN.length ? compress(selN) : '(không có)'); out('e', selE.length ? compress(selE) : '(không có)');
      out('cnt', selN.length + ' nút, ' + selE.length + ' phần tử');
      out('inv', st.act && selE.length ? compress(E.map(function (e) { return e.id; }).filter(function (i) { return selE.indexOf(i) < 0; })) : '(chưa dùng Activate)');
      st.selN = selN; st.selE = selE;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
