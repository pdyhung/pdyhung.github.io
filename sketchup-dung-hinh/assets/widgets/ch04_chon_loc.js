/* ch04_chon_loc.js — Selection Toys: loại trừ cạnh/mặt, Select Active/All, Make Component so với Convert into Component (SVG). */
(function () {
  'use strict';
  var COL = { cam: '#f08c00', lam: '#4c8dd6', grp: '#9aa0a8', com: '#8a63d2' };
  function make() {
    var a = [], i, id = 0;
    function add(type, kind, x, y) { a.push({ id: id++, type: type, kind: kind, x: x, y: y, sel: false, hid: false, gone: false }); }
    for (i = 0; i < 12; i++) add('com', 'cam', 24 + (i % 6) * 44, 36 + Math.floor(i / 6) * 40);
    for (i = 0; i < 6; i++) add('com', 'lam', 300 + (i % 2) * 50, 36 + Math.floor(i / 2) * 40);
    for (i = 0; i < 6; i++) add('grp', 'grp', 24 + i * 44, 168);
    for (i = 0; i < 5; i++) add('edge', 'edge', 26 + i * 66, 236);
    for (i = 0; i < 4; i++) add('face', 'face', 40 + i * 78, 266);
    return a;
  }
  GeoWidget.register('ch04_chon_loc', function (ui, el) {
    var st = { it: make(), msg: 'Bấm "Quét chọn tất cả", rồi loại dần Edges và Faces.', wrap: 0 };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    var r1 = ui.row('Chọn và loại'), r2 = ui.row('Ẩn, hiện'), r3 = ui.row('Menu chuột phải (Selection Toys)'), r4 = ui.row('Đổi loại và xóa');
    var out = ui.readout([['info', 'Entity Info'], ['hid', 'Đang ẩn'], ['msg', 'Kết quả']]);
    function alive() { return st.it.filter(function (o) { return !o.gone; }); }
    function sel() { return alive().filter(function (o) { return o.sel; }); }
    function btn(row, t, f) { ui.button(row, t, function () { f(); draw(); }, 'chip'); }
    btn(r1, 'Quét chọn tất cả', function () { alive().forEach(function (o) { o.sel = !o.hid; }); st.msg = 'Chọn mọi thứ đang thấy.'; });
    btn(r1, 'Deselect Edges', function () { sel().forEach(function (o) { if (o.type === 'edge') o.sel = false; }); st.msg = 'Đã bỏ các cạnh khỏi vùng chọn.'; });
    btn(r1, 'Deselect Faces', function () { sel().forEach(function (o) { if (o.type === 'face') o.sel = false; }); st.msg = 'Đã bỏ các mặt khỏi vùng chọn.'; });
    btn(r2, 'Hide', function () { var s = sel(); s.forEach(function (o) { o.hid = true; o.sel = false; }); st.msg = 'Đã ẩn ' + s.length + ' đối tượng.'; });
    btn(r2, 'Unhide All', function () { alive().forEach(function (o) { o.hid = false; }); st.msg = 'Hiện lại tất cả.'; });
    function similar(all) {
      var s = sel(); if (s.length !== 1 || (s[0].type !== 'com' && s[0].type !== 'grp')) { st.msg = 'Chọn đúng một khối đại diện (bấm vào nó) rồi mới dùng Instances hoặc Group Copies.'; return; }
      var k = s[0].kind, n = 0, h = 0;
      alive().forEach(function (o) { if (o.kind === k && (all || !o.hid)) { o.sel = true; n++; if (o.hid) h++; } });
      st.msg = (all ? 'Select All: chọn ' + n + ' khối, trong đó ' + h + ' khối đang ẩn.' : 'Select Active: chọn ' + n + ' khối đang hiển thị.');
    }
    btn(r3, 'Select Active', function () { similar(false); });
    btn(r3, 'Select All', function () { similar(true); });
    btn(r4, 'Make Component', function () {
      var s = sel().filter(function (o) { return o.type === 'grp' || o.type === 'com'; });
      if (!s.length) { st.msg = 'Chưa chọn khối nào.'; return; }
      if (s.length === 1) { s[0].type = 'com'; s[0].kind = 'com'; st.msg = 'Một Group thành một component; bản sao từ nó sẽ liên kết.'; }
      else { st.wrap++; st.msg = 'Sai mục đích: ' + s.length + ' khối chỉ được bọc chung trong MỘT component tổng, từng khối bên trong không đổi.'; }
    });
    btn(r4, 'Convert into Component', function () {
      var s = sel().filter(function (o) { return o.type === 'grp'; });
      if (!s.length) { st.msg = 'Chỉ Group mới cần đổi; hãy chọn các Group.'; return; }
      s.forEach(function (o) { o.type = 'com'; o.kind = 'com'; }); st.msg = 'Đã đổi ' + s.length + ' Group thành component liên kết.';
    });
    btn(r4, 'Delete', function () {
      var s = sel(), h = s.filter(function (o) { return o.hid; }).length; s.forEach(function (o) { o.gone = true; o.sel = false; });
      st.msg = 'Đã xóa ' + s.length + ' đối tượng' + (h ? ', gồm ' + h + ' cái đang ẩn mà bạn không nhìn thấy! Ctrl+Z để lấy lại.' : '.');
    });
    ui.button(r4, 'Đặt lại', function () { st.it = make(); st.wrap = 0; st.msg = 'Đã đặt lại.'; draw(); }, 'btn secondary');
    function entity() {
      var s = sel(); if (!s.length) return 'No Selection';
      var types = {}; s.forEach(function (o) { types[o.type] = 1; });
      if (Object.keys(types).length > 1) return s.length + ' Entities';
      var t = s[0].type, kinds = {}; s.forEach(function (o) { kinds[o.kind] = 1; });
      var names = { com: 'Component', grp: 'Group', edge: 'Edge', face: 'Face' };
      var tot = (t === 'com' && Object.keys(kinds).length === 1) ? ' (' + alive().filter(function (o) { return o.kind === s[0].kind; }).length + ' in model)' : '';
      return s.length + ' ' + names[t] + (s.length > 1 ? 's' : '') + tot;
    }
    function draw() {
      var s = '<svg viewBox="0 0 420 296" width="100%" role="img" aria-label="Các khối component, group, cạnh và mặt rời" style="display:block">';
      var lab = [[24, 24, 'Component cam, component xanh'], [24, 158, 'Group copy'], [24, 224, 'Cạnh và mặt rời']];
      lab.forEach(function (l) { s += '<text x="' + l[0] + '" y="' + l[1] + '" font-size="12" fill="var(--muted)">' + l[2] + '</text>'; });
      alive().forEach(function (o) {
        if (o.hid) return;
        var st2 = o.sel ? '#1f5fe0' : 'var(--text)', w = o.sel ? 3 : 1.2;
        s += '<g data-id="' + o.id + '" style="cursor:pointer">';
        if (o.type === 'edge') s += '<path d="M' + o.x + ' ' + (o.y + 12) + 'l40 -12" stroke="' + st2 + '" stroke-width="' + (o.sel ? 4 : 2) + '" fill="none"/><rect x="' + o.x + '" y="' + (o.y - 4) + '" width="42" height="22" fill="transparent"/>';
        else if (o.type === 'face') s += '<path d="M' + o.x + ' ' + (o.y + 22) + 'l12 -20h40l-12 20z" fill="' + (o.sel ? 'rgba(31,95,224,.3)' : 'var(--border)') + '" stroke="' + st2 + '" stroke-width="' + w + '"/>';
        else s += '<rect x="' + o.x + '" y="' + o.y + '" width="34" height="28" rx="3" fill="' + COL[o.kind] + '" stroke="' + st2 + '" stroke-width="' + w + '"/>' + (o.sel ? '<rect x="' + (o.x - 4) + '" y="' + (o.y - 4) + '" width="42" height="36" fill="none" stroke="#1f5fe0" stroke-width="1.5"/>' : '');
        s += '</g>';
      });
      box.innerHTML = s + '</svg>';
      out('info', entity()); out('hid', alive().filter(function (o) { return o.hid; }).length + ' đối tượng'); out('msg', st.msg);
    }
    box.addEventListener('click', function (e) {
      var g = e.target.closest('[data-id]'), id = g ? +g.getAttribute('data-id') : -1;
      st.it.forEach(function (o) { o.sel = o.id === id; });
      st.msg = g ? 'Đã chọn một đối tượng.' : 'Bỏ chọn tất cả.'; draw();
    });
    draw();
    el.__debug = function () { return st; };
  });
})();
