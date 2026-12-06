/* ch02_khung_nhin.js — Create view ▸ Along grid: số khung nhìn sinh ra, View list (Created ↔ Visible), Tile, và độ sâu nhìn (view depth) của mặt bằng BT-01. HTML thuần. */
(function () {
  'use strict';
  var CSS = '.c2v{padding:12px;color:var(--text);font-size:14px}.c2v .cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}' +
    '@media (max-width:640px){.c2v .cols{grid-template-columns:1fr}}' +
    '.c2v .pn{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}.c2v .hd{padding:5px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700;font-size:13px}' +
    '.c2v ul{list-style:none;margin:0;padding:4px;max-height:210px;overflow:auto}.c2v li{padding:3px 8px;border-radius:6px;cursor:pointer;font-size:13px}.c2v li:hover{background:var(--surface-2)}' +
    '.c2v li.on{background:var(--accent-soft);font-weight:700}.c2v .tile{display:flex;gap:6px;padding:8px;min-height:70px}.c2v .tile.h{flex-direction:column}' +
    '.c2v .tv{flex:1;border:1.5px solid var(--border);border-radius:6px;background:var(--surface-2);display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:700;padding:6px;text-align:center}' +
    '.c2v .cap{font-size:12.5px;color:var(--muted);margin:6px 2px 0}';
  function addCss() { if (document.getElementById('c2v-css')) return; var s = document.createElement('style'); s.id = 'c2v-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* BT-01: số cột/dầm theo cao độ (cột: z0 = 0, z1 = 6000 với 6 cột, 3000 với 3 cột; dầm: 15 ở +3.00, 9 ở +6.00) */
  var LEVELS = [['±0.00', 0], ['+3.00', 3000], ['+6.00', 6000]];
  var COLS = [[6, 6000], [3, 3000]], BEAMS = { 3000: 15, 6000: 9 };
  function depthCount(z0, up, down) {
    var lo = z0 - down, hi = z0 + up, nc = 0, nb = 0;
    COLS.forEach(function (c) { if (0 <= hi && c[1] >= lo) nc += c[0]; });
    Object.keys(BEAMS).forEach(function (z) { if (+z >= lo && +z <= hi) nb += BEAMS[z]; });
    return { nc: nc, nb: nb, lo: lo, hi: hi };
  }
  window.CH02_DEPTH = depthCount;
  GeoWidget.register('ch02_khung_nhin', function (ui, el) {
    addCss();
    var st = { nx: 3, ny: 3, nz: 3, vis: [], lvl: 1, up: 1000, down: 500, tile: 'v' };
    var LX = 'ABCDEFGHIJ', views = [];
    function build() {
      views = [];
      for (var k = 0; k < st.nz; k++) views.push({ id: 'P' + k, t: 'Mặt bằng cao độ ' + (k < 3 ? LEVELS[k][0] : 'tầng ' + (k + 1)) });
      for (var i = 0; i < st.nx; i++) views.push({ id: 'X' + i, t: 'Mặt đứng trục ' + LX[i] });
      for (var j = 0; j < st.ny; j++) views.push({ id: 'Y' + j, t: 'Mặt đứng trục ' + (j + 1) });
      st.vis = st.vis.filter(function (id) { return views.some(function (v) { return v.id === id; }); });
    }
    var gv = ui.group('Create view ▸ Along grid (số trục)');
    ui.number({ label: 'Số trục phương X (A, B, C…)', value: st.nx, min: 1, max: 10, step: 1, onChange: function (v) { st.nx = Math.round(v); build(); render(); } }, gv);
    ui.number({ label: 'Số trục phương Y (1, 2, 3…)', value: st.ny, min: 1, max: 10, step: 1, onChange: function (v) { st.ny = Math.round(v); build(); render(); } }, gv);
    ui.number({ label: 'Số cao độ Z', value: st.nz, min: 1, max: 8, step: 1, onChange: function (v) { st.nz = Math.round(v); build(); render(); } }, gv);
    var gd = ui.group('Độ sâu nhìn của mặt bằng BT-01 (view depth)');
    ui.select({ label: 'Mặt bằng cao độ', value: String(st.lvl), options: LEVELS.map(function (l, i) { return [String(i), l[0]]; }), onChange: function (v) { st.lvl = +v; render(); } });
    ui.number({ label: 'Nhìn lên (Up, mm)', value: st.up, min: 0, max: 10000, step: 100, onChange: function (v) { st.up = v; render(); } }, gd);
    ui.number({ label: 'Nhìn xuống (Down, mm)', value: st.down, min: 0, max: 10000, step: 100, onChange: function (v) { st.down = v; render(); } }, gd);
    var gt = ui.row('Window ▸ Tile');
    ui.button(gt, 'Tile vertically', function () { st.tile = 'v'; render(); }, 'chip');
    ui.button(gt, 'Tile horizontally', function () { st.tile = 'h'; render(); }, 'chip');
    ui.button(gt, 'Xóa Visible', function () { st.vis = []; render(); }, 'chip');
    var out = ui.readout([['tot', 'Số view tạo ra (Created views)'], ['f', 'Công thức'], ['vis', 'Đang hiển thị (Visible views)'], ['rng', 'Khoảng cao độ nhìn thấy'], ['nc', 'Cột nằm trong độ sâu'], ['nb', 'Dầm nằm trong độ sâu'], ['hid', 'Bị ẩn do ngoài độ sâu']]);
    var box = document.createElement('div'); box.className = 'c2v'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    var dc = null;
    function render() {
      var vs = st.vis.map(function (id) { return views.filter(function (v) { return v.id === id; })[0]; });
      var h = '<div class="cols"><div class="pn"><div class="hd">Created views (bấm để chuyển sang Visible)</div><ul>' +
        views.map(function (v) { return '<li data-id="' + v.id + '" class="' + (st.vis.indexOf(v.id) >= 0 ? 'on' : '') + '">' + v.t + '</li>'; }).join('') + '</ul></div>' +
        '<div class="pn"><div class="hd">Visible views → cửa sổ sau Tile</div>' +
        '<div class="tile ' + (st.tile === 'h' ? 'h' : '') + '">' + (vs.length ? vs.map(function (v) { return '<div class="tv">' + v.t + '</div>'; }).join('') : '<div class="tv" style="opacity:.6">chưa có view nào</div>') + '</div></div></div>' +
        '<div class="cap">Mỗi cao độ cho một mặt bằng; mỗi trục X và mỗi trục Y cho một mặt đứng. Mô hình BT-01 (3 × 3 × 3) cho 9 view.</div>';
      box.innerHTML = h;
      [].forEach.call(box.querySelectorAll('li'), function (li) {
        li.addEventListener('click', function () {
          var id = li.getAttribute('data-id'), i = st.vis.indexOf(id);
          if (i >= 0) st.vis.splice(i, 1); else st.vis.push(id);
          render();
        });
      });
      dc = depthCount(LEVELS[st.lvl][1], st.up, st.down);
      var tot = st.nx + st.ny + st.nz;
      out('tot', tot + ' view');
      out('f', st.nz + ' + ' + st.nx + ' + ' + st.ny + ' = ' + tot);
      out('vis', st.vis.length ? st.vis.length + ' view' : 'chưa chọn');
      out('rng', dc.lo + ' … ' + dc.hi + ' mm');
      out('nc', dc.nc + ' / 9');
      out('nb', dc.nb + ' / 24');
      out('hid', (9 - dc.nc) + ' cột, ' + (24 - dc.nb) + ' dầm');
    }
    build(); render();
    el.__debug = function () { return { st: st, n: views.length, dc: dc }; };
  });
})();
