/* ch04_an_hien.js — Mô phỏng năm lệnh ẩn, hiện (K, Z, Shift+H, Ctrl+R, Alt+I) trên component lồng nhau (3D, sk3d). */
(function () {
  'use strict';
  var NODES = {
    root: { name: 'Ngoài cùng', kids: ['t1', 't2', 'mai', 'cay'] },
    t1: { name: 'Tầng 1' }, t2: { name: 'Tầng 2', kids: ['tuong', 'cua', 'lancan'] }, mai: { name: 'Mái' }, cay: { name: 'Cây' },
    tuong: { name: 'Tường tầng 2' }, cua: { name: 'Cửa sổ' }, lancan: { name: 'Lan can', kids: ['tayvin', 'tru'] },
    tayvin: { name: 'Tay vịn' }, tru: { name: 'Trụ lan can' }
  };
  var PARENT = {};
  Object.keys(NODES).forEach(function (k) { (NODES[k].kids || []).forEach(function (c) { PARENT[c] = k; }); });
  function within(id, a) { while (id) { if (id === a) return true; id = PARENT[id]; } return false; }
  GeoWidget.register('ch04_an_hien', function (ui, el) {
    var st = { ctx: 'root', sel: {}, hid: {}, hg: false, hr: false, msg: 'Chọn một đối tượng rồi bấm K.' };
    var S = GeoWidget.scene3d(ui, { cam: [2.6, 2.0, 5.2], aria: 'Ngôi nhà hai tầng có component lồng nhau' }), g = null;
    var chips = ui.row('Chọn trong lớp đang mở');
    var nav = ui.row('Vào / ra component');
    var cmd = ui.row('Năm lệnh (phím của khóa)');
    var more = ui.row('Khác');
    var out = ui.readout([['ctx', 'Đang đứng ở'], ['hidHere', 'Đang ẩn ở lớp này'], ['hidElse', 'Đang ẩn ở lớp khác'], ['flag', 'Công tắc'], ['msg', 'Kết quả']]);
    function selected() { return Object.keys(st.sel).filter(function (k) { return st.sel[k]; }); }
    function names(a) { return a.length ? a.map(function (k) { return NODES[k].name; }).join(', ') : 'không có'; }
    function act(c) {
      var s = selected();
      if (c === 'K') {
        if (!s.length) st.msg = 'Chưa chọn gì: K không làm gì.';
        else { s.forEach(function (k) { st.hid[k] = 1; }); st.sel = {}; st.msg = 'Đã ẩn ' + names(s) + ' ở lớp "' + NODES[st.ctx].name + '".'; }
      } else if (c === 'Z') {
        var back = NODES[st.ctx].kids.filter(function (k) { return st.hid[k]; });
        back.forEach(function (k) { delete st.hid[k]; });
        st.msg = back.length ? 'Unhide All hiện lại: ' + names(back) + '.' : (Object.keys(st.hid).length ? 'Z không có tác dụng: vật bị ẩn nằm ở lớp khác.' : 'Không có gì đang ẩn.');
      } else if (c === 'H') { st.hg = !st.hg; st.msg = st.hg ? 'Hidden Geometry bật: vật ẩn hiện dạng khung nét đứt.' : 'Đã tắt Hidden Geometry.'; }
      else if (c === 'R') { st.hr = !st.hr; st.msg = st.hr ? (st.ctx === 'root' ? 'Đã bật nhưng chưa thấy gì: phải vào trong một component.' : 'Hide Rest of Model: chỉ còn nội dung component đang mở.') : 'Đã tắt Hide Rest of Model.'; }
      else if (c === 'I') {
        if (!s.length) st.msg = 'Chọn trước rồi mới Alt+I.';
        else if (st.ctx === 'root') {
          NODES.root.kids.forEach(function (k) { if (!st.sel[k]) st.hid[k] = 1; }); st.sel = {}; st.msg = 'Chỉ còn ' + names(s) + '. Hiện lại bằng Z.';
        } else {
          NODES.root.kids.forEach(function (k) { if (!within(st.ctx, k)) st.hid[k] = 1; }); st.sel = {};
          st.msg = 'Sai mục đích: Alt+I trong component chỉ ẩn thứ bên ngoài, các phần khác trong component vẫn còn. Thoát ra phải Z.';
        }
      }
      draw();
    }
    function enter() { var s = selected(); if (s.length === 1 && NODES[s[0]].kids) { st.ctx = s[0]; st.sel = {}; st.msg = 'Đang mở ' + NODES[st.ctx].name + '.'; } else st.msg = 'Chọn đúng một component có phần con (Tầng 2 hoặc Lan can) rồi bấm Vào.'; draw(); }
    function leave() { if (st.ctx !== 'root') { st.ctx = PARENT[st.ctx]; st.sel = {}; st.msg = 'Đã ra lớp "' + NODES[st.ctx].name + '".'; } draw(); }
    ui.button(nav, 'Vào (nhấp đúp)', enter, 'chip'); ui.button(nav, 'Thoát (Esc)', leave, 'chip');
    [['K', 'K: ẩn'], ['Z', 'Z: hiện hết'], ['H', 'Shift+H'], ['R', 'Ctrl+R'], ['I', 'Alt+I']].forEach(function (c) { ui.button(cmd, c[1], function () { act(c[0]); }, 'chip'); });
    ui.button(more, 'Đặt lại', function () { st.ctx = 'root'; st.sel = {}; st.hid = {}; st.hg = st.hr = false; st.msg = 'Đã đặt lại.'; draw(); }, 'btn secondary');
    function drawChips() {
      chips.innerHTML = '';
      NODES[st.ctx].kids.forEach(function (k) {
        var h = st.hid[k] && !st.hg;
        var b = ui.button(chips, (st.sel[k] ? '✓ ' : '') + NODES[k].name + (st.hid[k] ? ' (ẩn)' : ''), function () { st.sel[k] = !st.sel[k]; draw(); }, 'chip');
        if (h) b.disabled = true;
        if (st.sel[k]) { b.style.borderColor = '#1f5fe0'; b.style.color = '#1f5fe0'; b.style.fontWeight = '700'; }
      });
    }
    function parts(id) {
      var c = SK.COL, P = [];
      function box(a, b, col, extra) { P.push(Object.assign({ a: a, b: b, col: col }, extra || {})); }
      if (id === 't1') { box([-3, 0, 0], [3, 4, 3], c.wall); box([-0.6, -0.04, 0], [0.6, 0, 2.3], c.wood); }
      if (id === 'tuong') box([-3, 0, 3], [3, 4, 6], c.wall);
      if (id === 'cua') { box([-2.3, -0.05, 4], [-1.1, 0, 5.4], c.glass); box([1.1, -0.05, 4], [2.3, 0, 5.4], c.glass); }
      if (id === 'tayvin') { box([-3, -1.3, 4], [3, -1.18, 4.1], c.wood); box([-3, -1.2, 4], [-2.88, 0, 4.1], c.wood); box([2.88, -1.2, 4], [3, 0, 4.1], c.wood); }
      if (id === 'tru') { box([-3, -1.3, 2.85], [3, 0, 3], c.floor); for (var i = 0; i < 7; i++) box([-2.98 + i * 0.96, -1.28, 3], [-2.86 + i * 0.96, -1.2, 4], c.roof); }
      if (id === 'mai') box([-3.3, -0.3, 6], [3.3, 4.3, 6.4], c.roof);
      if (id === 'cay') { box([4.3, -1.2, 0], [4.55, -0.95, 1.4], c.wood); box([3.7, -1.8, 1.4], [5.15, -0.35, 2.9], c.grass); }
      return P;
    }
    function leaves(id) { return NODES[id].kids ? [].concat.apply([], NODES[id].kids.map(leaves)) : [id]; }
    function hiddenAbove(id) { while (id && id !== 'root') { if (st.hid[id]) return true; id = PARENT[id]; } return false; }
    function union(ids) {
      var lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      ids.forEach(function (id) { leaves(id).forEach(function (l) { parts(l).forEach(function (p) { for (var i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p.a[i]); hi[i] = Math.max(hi[i], p.b[i]); } }); }); });
      return [lo, hi];
    }
    function draw() {
      drawChips();
      var here = NODES[st.ctx].kids.filter(function (k) { return st.hid[k]; });
      var other = Object.keys(st.hid).filter(function (k) { return PARENT[k] !== st.ctx; });
      var path = [], x = st.ctx; while (x) { path.unshift(NODES[x].name); x = PARENT[x]; }
      out('ctx', path.join(' ▸ ')); out('hidHere', names(here)); out('hidElse', names(other));
      out('flag', 'Shift+H ' + (st.hg ? 'bật' : 'tắt') + ' · Ctrl+R ' + (st.hr ? 'bật' : 'tắt')); out('msg', st.msg);
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(6.9, -3.3, {});
      var G = new THREE.Group(); G.position.set(-0.7, -3.2, 1.2); g.add(G);
      var selSet = selected();
      leaves('root').forEach(function (l) {
        var inside = st.ctx === 'root' || within(l, st.ctx);
        if (!inside && st.hr) return;
        var hid = hiddenAbove(l);
        if (hid && !st.hg) return;
        var sel = selSet.some(function (s) { return within(l, s); });
        parts(l).forEach(function (p) {
          if (hid) { SK.bbox(S, G, p.a, p.b, 0x868e96); SK.box(S, G, p.a, p.b, { color: p.col, opacity: 0.12, edges: false }); }
          else if (!inside) SK.box(S, G, p.a, p.b, { color: SK.COL.floor, opacity: 0.18, edges: false });
          else SK.box(S, G, p.a, p.b, { color: sel ? 0x9ec5fe : p.col, select: sel });
        });
      });
      selSet.forEach(function (s) { var u = union([s]); SK.bbox(S, G, u[0], u[1]); });
      if (st.ctx !== 'root') { var u = union([st.ctx]); SK.bbox(S, G, [u[0][0] - 0.1, u[0][1] - 0.1, u[0][2] - 0.1], [u[1][0] + 0.1, u[1][1] + 0.1, u[1][2] + 0.1], 0xf08c00); }
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
