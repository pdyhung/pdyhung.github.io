/* ch03_unique.js — Hàng trụ: sửa một bản, các bản cùng định nghĩa đổi theo; Make Unique tạo họ mới; so với Group (3D). */
(function () {
  'use strict';
  GeoWidget.register('ch03_unique', function (ui, el) {
    var f = SK.f;
    var N = 10, st;
    function init(type) { st = { type: type, n: N, i: 3, m: 1, defs: [], of: [], msg: '' }; reset(); }
    function reset() {
      st.of = []; st.defs = [];
      for (var k = 0; k < st.n; k++) {
        if (st.type === 'group') { st.defs.push(1000); st.of.push(k); } else { st.of.push(0); }
      }
      if (st.type !== 'group') st.defs = [1000];
    }
    init('component');
    var S = GeoWidget.scene3d(ui, { cam: [2.4, 2.6, 5.4], aria: 'Hàng trụ là các bản sao; khung xanh là các bản đang chọn, màu cho biết cùng định nghĩa' }), g = null;
    var COLS = [0xf1efe9, 0xf6b26b, 0x9fc5e8, 0xb6d7a8, 0xd5a6bd, 0xffe599];
    function selected() { var a = []; for (var k = st.i; k < Math.min(st.n, st.i + st.m); k++) a.push(k); return a; }
    function used() { var s = []; st.of.forEach(function (d) { if (s.indexOf(d) < 0) s.push(d); }); return s; }
    function draw(reset3) {
      var sel = selected(), h = st.defs[st.of[st.i]];
      var fam = st.of.filter(function (d) { return d === st.of[st.i]; }).length;
      out('def', String(used().length));
      out('fam', fam + ' bản (kể cả bản đang chọn)');
      out('h', f(h, 0) + ' mm');
      out('msg', st.msg || '—');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var W = (st.n - 1) * 0.7;
      S.setView(Math.max(W * 0.55, 2), 0, { reset: reset3, targetY: 0.8 });
      var order = used();
      for (var k = 0; k < st.n; k++) {
        var x = -W / 2 + k * 0.7, hh = st.defs[st.of[k]] / 1000, on = sel.indexOf(k) >= 0;
        var c = st.type === 'group' ? COLS[0] : COLS[order.indexOf(st.of[k]) % COLS.length];
        SK.box(S, g, [x - 0.2, -0.2, 0], [x + 0.2, 0.2, hh], { color: c, select: on });
        if (on) SK.bbox(S, g, [x - 0.22, -0.22, 0], [x + 0.22, 0.22, hh + 0.02]);
        var l = S.label(String(k + 1), SK.P(x, -0.45, 0), 0.16); g.add(l);
      }
    }
    ui.select({ label: 'Cách tạo 10 trụ', value: 'component', options: [['component', 'Component (G) rồi copy'], ['group', 'Group rồi copy']], onChange: function (v) { init(v); sync(); draw(true); } });
    var a = ui.group('Chọn bản');
    var inI = ui.number({ label: 'Từ bản số', value: 4, min: 1, max: N, step: 1, onChange: function (v) { st.i = Math.round(v) - 1; st.msg = ''; draw(false); } }, a);
    var inM = ui.number({ label: 'Số bản quét chọn', value: 1, min: 1, max: N, step: 1, onChange: function (v) { st.m = Math.round(v); st.msg = ''; draw(false); } }, a);
    var inH = ui.number({ label: 'Cao mới (mm), Push/Pull trong bản đầu vùng chọn', value: 1600, min: 400, max: 2600, step: 100, onChange: function (v) { st.h = v; } }, a);
    var row = ui.row('Thao tác');
    ui.button(row, 'Sửa bên trong', function () {
      var v = parseFloat(String(inH.value).replace(',', '.')); if (!(v >= 400 && v <= 2600)) return;
      var d = st.of[st.i], changed = st.of.filter(function (x) { return x === d; }).length;
      st.defs[d] = v; st.msg = 'Đã đổi ' + changed + ' bản.'; draw(false);
    });
    ui.button(row, 'Make Unique', function () {
      if (st.type === 'group') { st.msg = 'Group không có Make Unique: mỗi group đã độc lập.'; draw(false); return; }
      var sel = selected(), same = sel.every(function (k) { return st.of[k] === st.of[sel[0]]; });
      if (!same) { st.msg = 'Vùng chọn gồm nhiều họ: chỉ chọn các bản cùng một họ.'; draw(false); return; }
      var d = st.of[sel[0]]; if (st.of.filter(function (x) { return x === d; }).length === sel.length) { st.msg = 'Đã chọn cả họ, không còn gì để tách.'; draw(false); return; }
      st.defs.push(st.defs[d]); sel.forEach(function (k) { st.of[k] = st.defs.length - 1; }); st.msg = 'Tách ' + sel.length + ' bản thành một component mới.'; draw(false);
    }, 'btn secondary');
    ui.button(row, 'Đặt lại', function () { init(st.type); sync(); draw(false); }, 'btn secondary');
    function sync() { inI.value = st.i + 1; inM.value = st.m; }
    var out = ui.readout([['def', 'Số định nghĩa (họ) đang dùng'], ['fam', 'Cùng họ với bản đang chọn'], ['h', 'Chiều cao bản đang chọn'], ['msg', 'Kết quả thao tác']]);
    draw(true);
    el.__debug = function () { return st; };
  });
})();
