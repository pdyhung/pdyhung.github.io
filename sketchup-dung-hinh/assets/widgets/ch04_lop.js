/* ch04_lop.js — Layer/Tag (ẩn, hiện theo lớp) và hiệu ứng nét của Style (SVG trục đo). */
(function () {
  'use strict';
  var LAYERS = ['Layer0', 'nha', 'cay', 'rao'];
  var OBJ = { nha: 'Ngôi nhà', c1: 'Cây 1', c2: 'Cây 2', rao: 'Hàng rào', canh: 'Một cạnh mái (hình rời)' };
  GeoWidget.register('ch04_lop', function (ui, el) {
    function fresh() { return { lay: { nha: 'Layer0', c1: 'Layer0', c2: 'Layer0', rao: 'Layer0', canh: 'Layer0' }, vis: { Layer0: true, nha: true, cay: true, rao: true }, hg: false, prof: true, ext: true, end: true, pick: 'c1' }; }
    var st = fresh(), box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    var C30 = Math.cos(Math.PI / 6);
    function P(x, y, z) { return [210 + (x - y) * C30 * 30, 176 + (x + y) * 15 - z * 30]; }
    function pts(a) { return a.map(function (p) { return P(p[0], p[1], p[2]).map(function (v) { return v.toFixed(1); }).join(','); }).join(' '); }
    var lines;
    function seg(a, b, prof) { lines.push({ a: P(a[0], a[1], a[2]), b: P(b[0], b[1], b[2]), prof: prof }); }
    function line(a, b, w) { return '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="#212529" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    function face(a, fill) { return '<polygon points="' + pts(a) + '" fill="' + fill + '"/>'; }
    function box3(x0, y0, z0, x1, y1, z1, cols) {
      var s = face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], cols[0]) + face([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], cols[1]) + face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cols[2]);
      seg([x0, y1, z0], [x1, y1, z0], 1); seg([x1, y1, z0], [x1, y0, z0], 1); seg([x0, y1, z0], [x0, y1, z1], 1); seg([x1, y0, z0], [x1, y0, z1], 1);
      seg([x1, y1, z0], [x1, y1, z1], 0); seg([x0, y1, z1], [x1, y1, z1], 0); seg([x1, y1, z1], [x1, y0, z1], 0);
      seg([x0, y0, z1], [x1, y0, z1], 1); seg([x0, y0, z1], [x0, y1, z1], 1);
      return s;
    }
    function style(ls) {
      var s = '';
      ls.forEach(function (l) {
        s += line(l.a, l.b, st.prof && l.prof ? 3 : 1);
        var dx = l.b[0] - l.a[0], dy = l.b[1] - l.a[1], n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
        if (st.ext) s += line(l.a, [l.a[0] - dx * 7, l.a[1] - dy * 7], 1) + line(l.b, [l.b[0] + dx * 7, l.b[1] + dy * 7], 1);
        if (st.end) s += line(l.a, [l.a[0] + dx * 4, l.a[1] + dy * 4], 3) + line(l.b, [l.b[0] - dx * 4, l.b[1] - dy * 4], 3);
      });
      return s;
    }
    var nlines = 0;
    function obj(id) {
      lines = []; var s = '';
      if (id === 'nha') {
        s += box3(-2.5, -2, 0, 0.8, 0.6, 2, ['#e9e4da', '#d4cfc4', '#f4f1ea']);
        s += face([[-2.5, 0.6, 2], [0.8, 0.6, 2], [0.8, -0.7, 3.2], [-2.5, -0.7, 3.2]], '#5c6470') + face([[0.8, 0.6, 2], [0.8, -2, 2], [0.8, -0.7, 3.2]], '#d4cfc4');
        seg([0.8, 0.6, 2], [0.8, -0.7, 3.2], 1); seg([0.8, -0.7, 3.2], [-2.5, -0.7, 3.2], 1); seg([-2.5, 0.6, 2], [-2.5, -0.7, 3.2], 1);
        s += face([[-1.3, 0.6, 0], [-0.6, 0.6, 0], [-0.6, 0.6, 1.3], [-1.3, 0.6, 1.3]], '#b0793f');
        seg([-1.3, 0.6, 0], [-1.3, 0.6, 1.3], 0); seg([-0.6, 0.6, 0], [-0.6, 0.6, 1.3], 0); seg([-1.3, 0.6, 1.3], [-0.6, 0.6, 1.3], 0);
      } else if (id === 'c1' || id === 'c2') {
        var x = id === 'c1' ? 2.6 : -1.4, y = id === 'c1' ? -1.2 : 2.6;
        s += box3(x - 0.12, y - 0.12, 0, x + 0.12, y + 0.12, 0.8, ['#a9713a', '#8a5a2b', '#a9713a']) + box3(x - 0.55, y - 0.55, 0.8, x + 0.55, y + 0.55, 1.9, ['#69a84f', '#558a40', '#86c06c']);
      } else if (id === 'rao') {
        for (var i = 0; i < 6; i++) s += box3(2.4, 0.2 + i * 0.55, 0, 2.55, 0.35 + i * 0.55, 0.8, ['#c9a06a', '#a8834f', '#dcb888']);
      }
      nlines += lines.length; return s + style(lines);
    }
    function draw() {
      nlines = 0;
      var s = '<svg viewBox="0 0 420 320" width="100%" role="img" aria-label="Nhà, cây và hàng rào chia lớp" style="display:block;background:#eef1f4;border-radius:8px">';
      s += face([[-3.5, -3, 0], [3.5, -3, 0], [3.5, 4, 0], [-3.5, 4, 0]], '#dfe3e8');
      ['nha', 'c1', 'rao', 'c2'].forEach(function (id) { if (st.vis[st.lay[id]]) s += obj(id); });
      var ridgeHidden = !st.vis[st.lay.canh];
      if (st.vis[st.lay.nha]) {
        if (!ridgeHidden) { s += line(P(-2.5, 0.6, 2), P(0.8, 0.6, 2), 3); nlines++; }
        else s += '<polyline points="' + pts([[-2.5, 0.6, 2], [0.8, 0.6, 2]]) + '" fill="none" stroke="#d92d20" stroke-width="2" stroke-dasharray="5 4"/>';
      }
      box.innerHTML = s + '</svg>';
      var hidden = Object.keys(OBJ).filter(function (k) { return !st.vis[st.lay[k]]; });
      out('lay', Object.keys(OBJ).map(function (k) { return OBJ[k] + ': ' + st.lay[k]; }).join(' · '));
      out('hid', hidden.length ? hidden.map(function (k) { return OBJ[k]; }).join(', ') : 'không');
      out('eff', nlines + ' cạnh; ' + [st.prof && 'Profiles', st.ext && 'Extension', st.end && 'Endpoints'].filter(Boolean).join(', ') + (st.prof || st.ext || st.end ? ' đang bật (nặng thêm)' : 'mọi hiệu ứng đã tắt (nhẹ nhất)'));
      out('warn', st.lay.canh !== 'Layer0' ? 'Lỗi: gán layer cho cạnh rời làm khối hở khi ẩn lớp. Hãy để hình rời ở Layer0.' : (st.hg ? 'Shift+H không làm hiện lại đối tượng thuộc layer đang tắt.' : 'Ổn.'));
    }
    var names = Object.keys(OBJ);
    var sOb = ui.select({ label: 'Đối tượng đang chọn', value: st.pick, options: names.map(function (k) { return [k, OBJ[k]]; }), onChange: function (v) { st.pick = v; sLay.value = st.lay[v]; draw(); } });
    var sLay = ui.select({ label: 'Gán vào layer', value: 'Layer0', options: LAYERS.map(function (l) { return [l, l]; }), onChange: function (v) { st.lay[st.pick] = v; draw(); } });
    var gv = ui.group('Ô Visible của từng layer');
    var checks = LAYERS.map(function (l) { return ui.checkbox(l, true, function (v) { st.vis[l] = v; draw(); }, gv); });
    var gs = ui.group('Styles ▸ Edit ▸ Edge');
    var cs = [['prof', 'Profiles'], ['ext', 'Extension'], ['end', 'Endpoints']].map(function (p) { return ui.checkbox(p[1], true, function (v) { st[p[0]] = v; draw(); }, gs); });
    var chg = ui.checkbox('Bật Hidden Geometry (Shift+H)', false, function (v) { st.hg = v; draw(); });
    var row = ui.row();
    ui.button(row, 'Đặt lại', function () { st = fresh(); checks.forEach(function (c) { c.checked = true; }); cs.forEach(function (c) { c.checked = true; }); chg.checked = false; sOb.value = st.pick; sLay.value = 'Layer0'; draw(); }, 'btn secondary');
    var out = ui.readout([['lay', 'Layer của từng đối tượng'], ['hid', 'Không hiển thị'], ['eff', 'Nét vẽ'], ['warn', 'Nhận xét']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
