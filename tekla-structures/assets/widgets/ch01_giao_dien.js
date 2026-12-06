/* ch01_giao_dien.js — Sơ đồ giao diện Tekla (ribbon) bấm được + chế độ hiển thị Ctrl+1…4, Ctrl+P, Tile;
   data-mode="keys": bộ luyện phím tắt (bảng lệnh tắt của khóa + phím mặc định) và tính thời gian tiết kiệm. HTML/SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c1g{padding:10px;color:var(--text);font-size:13px;user-select:none;outline:none}' +
    '.c1g:focus-visible{box-shadow:inset 0 0 0 2px var(--accent)}' +
    '.c1g .win{border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--surface)}' +
    '.c1g [data-k]{cursor:pointer}.c1g [data-k]:hover{outline:2px solid var(--accent);outline-offset:-2px}' +
    '.c1g .sel{outline:2px solid var(--warn)!important;outline-offset:-2px;background:var(--accent-soft)}' +
    '.c1g .bar{display:flex;gap:6px;align-items:center;padding:4px 8px;border-bottom:1px solid var(--border);flex-wrap:wrap}' +
    '.c1g .t1{background:var(--surface-2)}.c1g .t1 .ttl{flex:1;text-align:center;color:var(--muted);min-width:120px}' +
    '.c1g .ql{border:1px solid var(--border);border-radius:6px;padding:1px 8px;color:var(--muted);background:var(--surface)}' +
    '.c1g .tab{padding:3px 8px;border-radius:6px 6px 0 0}.c1g .tab.on{background:var(--accent-soft);font-weight:700}' +
    '.c1g .rib{min-height:40px;background:var(--surface-2)}.c1g .cmd{border:1px solid var(--border);border-radius:6px;padding:2px 6px;background:var(--surface);font-size:12px}' +
    '.c1g .mid{display:grid;grid-template-columns:minmax(0,1fr) 34px;min-height:220px}' +
    '.c1g .views{display:grid;gap:4px;padding:4px;background:var(--surface-2)}' +
    '.c1g .vw{position:relative;border:1px solid var(--border);border-radius:4px;background:var(--bg);min-height:120px}' +
    '.c1g .vw .vn{position:absolute;left:6px;top:3px;font-size:11px;color:var(--muted)}' +
    '.c1g svg{display:block;width:100%;height:100%}' +
    '.c1g .side{display:flex;flex-direction:column;gap:6px;align-items:center;padding:6px 0;border-left:1px solid var(--border)}' +
    '.c1g .side span{writing-mode:vertical-rl;font-size:11px;padding:4px 2px;border-radius:4px;border:1px solid var(--border)}' +
    '.c1g .bot{border-top:1px solid var(--border);border-bottom:0}.c1g .sw{font-size:12px;border:1px solid var(--border);border-radius:5px;padding:0 4px}' +
    '.c1g .stt{color:var(--muted);font-size:12px;border-top:1px solid var(--border)}' +
    '.c1g .info{margin-top:8px;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface);font-size:14px;line-height:1.5}' +
    '.c1k{padding:14px;color:var(--text);outline:none}.c1k:focus-visible{box-shadow:inset 0 0 0 2px var(--accent)}' +
    '.c1k .q{font-size:17px;margin-bottom:8px}.c1k .big{font:700 34px/1.2 Consolas,monospace;min-height:44px;margin:6px 0 10px}' +
    '.c1k .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}' +
    '.c1k .kc{display:flex;gap:8px;align-items:center;border:1px solid var(--border);border-radius:8px;padding:5px 8px;background:var(--surface);cursor:pointer;font-size:13px;text-align:left;color:var(--text)}' +
    '.c1k .kc b{font:700 15px Consolas,monospace;min-width:22px;text-align:center;border:1px solid var(--border);border-radius:5px;background:var(--surface-2)}' +
    '.c1k .kc.hit{outline:2px solid var(--accent)}' +
    '.c1k .fb{margin-top:8px;font-weight:700}.c1k .fb.ok{color:var(--ok)}.c1k .fb.no{color:var(--bad)}';
  function addCss() { if (document.getElementById('c1g-css')) return; var s = document.createElement('style'); s.id = 'c1g-css'; s.textContent = CSS; document.head.appendChild(s); }
  var BQ = '\x60';
  /* Bảng lệnh tắt TỰ ĐẶT của khóa (Đặt Tên Trong Tekla.xlsx) */
  var COURSE = [
    ['C', 'Copy', 'Sao chép: chọn đối tượng, điểm gốc → điểm đích'], ['B', 'Copy special ▸ Linear', 'Sao chép theo dX, dY, dZ và số bản sao'],
    ['I', 'Copy special ▸ Mirror', 'Sao chép đối xứng (trên lớp có lúc gán Y)'], ['O', 'Copy special ▸ To another object', 'Chép liên kết sang cấu kiện khác'],
    ['M', 'Move', 'Di chuyển: điểm gốc → điểm đích'], ['N', 'Move special ▸ Linear', 'Di chuyển theo dX, dY, dZ'],
    ['F', 'Measure distance', 'Đo khoảng cách (cả xiên)'], ['H', 'Horizontal distance', 'Đo khoảng cách ngang'],
    ['V', 'Vertical distance', 'Đo khoảng cách đứng'], ['D', 'Measure bolt spacing', 'Đo khoảng cách bu lông'],
    ['R', 'Redraw view', 'Vẽ lại view, xóa đường đo tạm'], [BQ, 'Tile vertically', 'Xếp các view cạnh nhau theo chiều dọc'],
    ['T', 'Work plane ▸ Part top plane', 'Mặt phẳng làm việc lên mặt trên cấu kiện'], ['S', 'Work plane ▸ Parallel to view plane', 'Mặt phẳng làm việc song song mặt nhìn'],
    ['X', 'Work plane ▸ Parallel to XY(Z) plane', 'Trả mặt phẳng làm việc về hệ tọa độ chung'], ['A', 'Select assemblies', 'Công tắc chọn: chọn cả cấu kiện (assembly)'],
    ['E', 'Select objects in components', 'Công tắc chọn: chọn từng tấm/bu lông trong liên kết'], ['Q', 'Select components', 'Công tắc chọn: chọn cả liên kết']
  ];
  /* Một số phím MẶC ĐỊNH của Tekla dùng trong khóa */
  var DEF = {
    'Ctrl+S': 'Save — lưu mô hình', 'Ctrl+Z': 'Undo — hoàn tác', 'Ctrl+Y': 'Redo — làm lại', 'Ctrl+N': 'New — tạo mô hình mới', 'Ctrl+O': 'Open — mở mô hình',
    'Ctrl+F': 'Applications & components (Component catalog)', 'Ctrl+P': 'Chuyển 3D ↔ mặt phẳng (plane)', 'Ctrl+I': 'View list — danh sách view',
    'Ctrl+1': 'Wireframe (khung dây)', 'Ctrl+2': 'Shaded wireframe (tô bóng + khung dây, nhìn xuyên)', 'Ctrl+3': 'Hidden lines (khuất nét)', 'Ctrl+4': 'Rendered (tô đặc)', 'Ctrl+5': 'Chỉ hiện cấu kiện đang chọn',
    'Shift+1': 'Component: Wireframe', 'Shift+2': 'Component: Shaded wireframe', 'Shift+3': 'Component: Hidden lines', 'Shift+4': 'Component: Rendered', 'Shift+5': 'Chỉ hiện component đang chọn',
    'Ctrl+C': 'Copy (mặc định)', 'Ctrl+M': 'Move (mặc định)', 'Ctrl+A': 'Chọn tất cả', 'Ctrl+B': 'Report — tạo báo cáo', 'Ctrl+L': 'Drawing list — danh sách bản vẽ',
    'Shift+I': 'Inquire — truy vấn đối tượng', 'Shift+P': 'Print drawings — in bản vẽ', 'Escape': 'Interrupt — thoát lệnh', 'Enter': 'Lặp lại lệnh vừa dùng', 'Delete': 'Xóa đối tượng chọn'
  };
  var TABS = {
    'Steel': ['Column', 'Beam', 'Polybeam', 'Contour plate', 'Bolt', 'Weld', 'Cut part'],
    'Concrete': ['Pad footing', 'Strip footing', 'Column', 'Beam', 'Slab', 'Rebar'],
    'Edit': ['Copy', 'Move', 'Split', 'Combine', 'Line cut', 'Add construction line', 'Clash check manager'],
    'View': ['New view ▸ Along grid lines', 'Views (View list)', 'Work plane', 'Clip plane', 'Window ▸ Tile vertically', 'Representation', 'Object group'],
    'Drawings & reports': ['Numbering settings', 'Perform numbering', 'Drawing properties', 'Create drawing ▸ General arrangement', 'Document manager', 'Create report'],
    'Manage': ['Organizer', 'Phase manager', 'Inquire object', 'Lock objects'],
    'Analysis & design': ['Analysis & design models', 'Load groups', 'Loads']
  };
  var AREAS = {
    file: ['Menu File', 'Mở/tạo/lưu mô hình (New, Open, Save as), Settings (Keyboard shortcuts, Advanced options, Options), in bản vẽ, xuất/nhập (IFC, DWG).'],
    qa: ['Quick access toolbar', 'Nút nhanh trên cùng: Save, Undo, Redo; có thể thêm lệnh hay dùng.'],
    ql: ['Quick Launch', 'Ô tìm lệnh nhanh ở góc trên phải: gõ một phần tên lệnh (ví dụ "clip", "shortcut") rồi Enter — dùng khi không nhớ lệnh nằm ở tab nào.'],
    tabs: ['Các tab ribbon', 'Steel, Concrete, Edit, View, Drawings & reports, Manage, Analysis & design. Bấm tab để đổi nhóm lệnh trên ribbon.'],
    rib: ['Ribbon', 'Các nút lệnh của tab đang chọn. Bấm 1 lần để chạy lệnh; bấm đúp vào biểu tượng cấu kiện (Column, Beam…) để mở hộp thoại thuộc tính trước khi vẽ.'],
    view: ['Cửa sổ view (khung nhìn)', 'Nơi dựng và xem mô hình. Khung đứt nét quanh mô hình là Work area (vùng làm việc) — không phải lỗi. Lăn chuột: phóng to/thu nhỏ; giữ chuột giữa: dời; Ctrl + giữ chuột giữa: xoay. Ở đây kéo chuột trên hình để xoay.'],
    side: ['Side pane (khung bên)', 'Các bảng mở dạng thẻ dọc: Property pane (thuộc tính đối tượng chọn), Applications & components (Ctrl+F), Views, Object groups…'],
    selsw: ['Selection switches (công tắc chọn)', 'Bật/tắt loại đối tượng chọn được: components, parts, bolts, welds, grids… và chế độ chọn assembly (A), object in component (E), component (Q) theo bảng lệnh tắt của khóa.'],
    snap: ['Snap switches (công tắc bắt điểm)', 'Reference points & grid intersections, End point, Center, Middle point, Intersection, Perpendicular, Line/edge, Free (Any position)… Bật trước khi vẽ.'],
    filt: ['Select filter', 'Bộ lọc chọn đang dùng (mặc định "standard"). Nếu bỗng không chọn được đối tượng, kiểm tra lại ô này.'],
    stat: ['Status bar (thanh trạng thái)', 'Dòng nhắc lệnh: Tekla báo bước tiếp theo, ví dụ "Pick first position" — đọc dòng này khi lúng túng.']
  };
  var MODES = ['', 'Wireframe (khung dây)', 'Shaded wireframe (nhìn xuyên)', 'Hidden lines (khuất nét)', 'Rendered (tô đặc)'];

  function frame() {
    var L = [], xs = [0, 3000, 6000], ys = [0, 3000, 6000];
    xs.forEach(function (x, i) { ys.forEach(function (y) { L.push([[x, y, 0], [x, y, i <= 1 ? 6000 : 3000], 'c']); }); });
    function lv(z, nx) {
      ys.forEach(function (y) { for (var i = 0; i < nx; i++) L.push([[xs[i], y, z], [xs[i + 1], y, z], 'b']); });
      for (var i = 0; i <= nx; i++) for (var j = 0; j < 2; j++) L.push([[xs[i], ys[j], z], [xs[i], ys[j + 1], z], 'b']);
    }
    lv(3000, 2); lv(6000, 1); return L;
  }
  var FR = frame();
  function proj(p, kind, th) {
    var x = p[0] - 3000, y = p[1] - 3000, z = p[2] - 3000;
    if (kind === 'plan') return [x, -y, z];
    if (kind === 'elev') return [x, -z, -y];
    var c = Math.cos(th), s = Math.sin(th), X = x * c - y * s, Y = x * s + y * c, e = 0.55;
    return [X, -z * Math.cos(e) - Y * Math.sin(e), -Y];
  }
  function svgView(kind, th, mode, C) {
    var W = 600, H = 380, items = [], all = [];
    FR.forEach(function (m) { var a = proj(m[0], kind, th), b = proj(m[1], kind, th); items.push({ a: a, b: b, k: m[2], d: (a[2] + b[2]) / 2 }); all.push(a, b); });
    var g = [];
    [0, 3000, 6000].forEach(function (v) {
      g.push([proj([v, -900, 0], kind, th), proj([v, 6900, 0], kind, th)]); g.push([proj([-900, v, 0], kind, th), proj([6900, v, 0], kind, th)]);
    });
    g.forEach(function (l) { all.push(l[0], l[1]); });
    var mnx = Math.min.apply(null, all.map(function (p) { return p[0]; })), mxx = Math.max.apply(null, all.map(function (p) { return p[0]; }));
    var mny = Math.min.apply(null, all.map(function (p) { return p[1]; })), mxy = Math.max.apply(null, all.map(function (p) { return p[1]; }));
    var sc = Math.min((W - 40) / (mxx - mnx || 1), (H - 40) / (mxy - mny || 1));
    function T(p) { return [(p[0] - (mnx + mxx) / 2) * sc + W / 2, (p[1] - (mny + mxy) / 2) * sc + H / 2]; }
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">';
    g.forEach(function (l) { var a = T(l[0]), b = T(l[1]); out += '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="#1f6feb" stroke-width="1" stroke-dasharray="6 4" opacity=".7"/>'; });
    items.sort(function (p, q) { return q.d - p.d; });
    var colr = { c: '#5b7db1', b: '#d9822b' }, wd = { c: 10, b: 7 };
    items.forEach(function (it) {
      var a = T(it.a), b = T(it.b), w = wd[it.k], col = colr[it.k];
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
      if (L < 0.5) { out += '<rect x="' + (a[0] - w / 2) + '" y="' + (a[1] - w / 2) + '" width="' + w + '" height="' + w + '" fill="' + (mode === 1 ? 'none' : mode === 3 ? C.bg : col) + '" stroke="' + C.text + '" stroke-width="' + (mode === 4 ? 0 : 1) + '"/>'; return; }
      var nx = -dy / L * w / 2, ny = dx / L * w / 2;
      var poly = [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      if (mode === 1) out += '<polygon points="' + poly + '" fill="none" stroke="' + C.text + '" stroke-width="1"/>';
      else if (mode === 2) out += '<polygon points="' + poly + '" fill="' + col + '" fill-opacity=".38" stroke="' + C.text + '" stroke-width="1"/>';
      else if (mode === 3) out += '<polygon points="' + poly + '" fill="' + C.bg + '" stroke="' + C.text + '" stroke-width="1.2"/>';
      else out += '<polygon points="' + poly + '" fill="' + col + '" stroke="' + col + '" stroke-width="1"/>';
    });
    return out + '</svg>';
  }

  GeoWidget.register('ch01_giao_dien', function (ui, el) {
    addCss();
    if ((el.getAttribute('data-mode') || 'ui') === 'keys') return keys(ui, el);
    var st = { mode: 4, views: 1, rot: 35, plan: false, tab: 'Steel', area: 'view' };
    var gm = ui.group('Khung nhìn');
    var nMode = ui.number({ label: 'Chế độ hiển thị (Ctrl+1…4)', value: st.mode, min: 1, max: 4, step: 1, onChange: function (v) { st.mode = Math.round(v); render(); } }, gm);
    var nViews = ui.number({ label: 'Số view xếp cạnh (Tile)', value: st.views, min: 1, max: 3, step: 1, onChange: function (v) { st.views = Math.round(v); render(); } }, gm);
    var sRot = ui.slider({ label: 'Góc xoay mô hình', min: 0, max: 360, step: 5, value: st.rot, unit: '°', onInput: function (v) { st.rot = v; render(); } });
    var rw = ui.row('Thao tác');
    ui.button(rw, 'Ctrl+P: 3D ↔ mặt bằng', function () { st.plan = !st.plan; render(); }, 'chip');
    ui.button(rw, '↺ Đặt lại', function () { st.mode = 4; st.views = 1; st.rot = 35; st.plan = false; nMode.value = 4; nViews.value = 1; sRot.set(35); render(); }, 'chip');
    var out = ui.readout([['vung', 'Vùng đang chọn'], ['mode', 'Chế độ hiển thị'], ['kieu', 'Kiểu view'], ['views', 'View đang hiện']]);
    var box = document.createElement('div'); box.className = 'c1g'; box.tabIndex = 0; box.setAttribute('aria-label', 'Sơ đồ giao diện Tekla. Bấm vào từng vùng; khi đang chọn khung này có thể dùng Ctrl+1…4 và Ctrl+P.');
    ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function C() { var s = getComputedStyle(document.documentElement); return { text: s.getPropertyValue('--text').trim() || '#222', bg: s.getPropertyValue('--bg').trim() || '#fff' }; }
    function render() {
      var c = C(), th = st.rot * Math.PI / 180;
      var vlist = st.plan ? [['plan', 'Plan +0.00']] : [['3d', '3d']];
      if (st.views >= 2) vlist = [vlist[0], st.plan ? ['3d', '3d'] : ['plan', 'Plan +0.00']];
      if (st.views >= 3) vlist.push(['elev', 'Grid 1 (mặt đứng)']);
      function sel(k) { return st.area === k ? ' sel' : ''; }
      var h = '<div class="win">';
      h += '<div class="bar t1"><span data-k="file" class="cmd' + sel('file') + '">File</span><span data-k="qa" class="' + sel('qa') + '">💾 ↶ ↷</span><span class="ttl">Tekla Structures — NHA THEP DINH HINH</span><span data-k="ql" class="ql' + sel('ql') + '">🔍 Quick Launch</span></div>';
      h += '<div data-k="tabs" class="bar' + sel('tabs') + '">' + Object.keys(TABS).map(function (t) { return '<span class="tab' + (t === st.tab ? ' on' : '') + '" data-tab="' + t + '">' + t + '</span>'; }).join('') + '</div>';
      h += '<div data-k="rib" class="bar rib' + sel('rib') + '">' + TABS[st.tab].map(function (x) { return '<span class="cmd">' + x + '</span>'; }).join('') + '</div>';
      h += '<div class="mid"><div data-k="view" class="views' + sel('view') + '" style="grid-template-columns:repeat(' + vlist.length + ',minmax(0,1fr))">';
      vlist.forEach(function (v) { h += '<div class="vw"><span class="vn">' + v[1] + '</span>' + svgView(v[0], th, st.mode, c) + '</div>'; });
      h += '</div><div data-k="side" class="side' + sel('side') + '"><span>Property</span><span>Components</span><span>Views</span></div></div>';
      h += '<div class="bar bot"><span data-k="selsw" class="sw' + sel('selsw') + '">⬚ Chọn: A · E · Q</span><span data-k="snap" class="sw' + sel('snap') + '">⌖ Snap: ▪ ◦ ⊕ ✕</span><span data-k="filt" class="sw' + sel('filt') + '">standard ▾</span></div>';
      h += '<div data-k="stat" class="bar stt' + sel('stat') + '">' + (st.area === 'rib' && st.tab === 'Steel' ? 'Pick first position' : 'Select objects') + '</div>';
      h += '</div><div class="info"><b>' + AREAS[st.area][0] + ':</b> ' + AREAS[st.area][1] + '</div>';
      box.innerHTML = h;
      out('vung', AREAS[st.area][0]);
      out('mode', 'Ctrl+' + st.mode + ' · ' + MODES[st.mode]);
      out('kieu', st.plan ? 'Mặt phẳng (Ctrl+P)' : '3D, xoay ' + st.rot + '°');
      out('views', vlist.length + ': ' + vlist.map(function (v) { return v[1]; }).join(', '));
    }
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab]'); if (t) { st.tab = t.getAttribute('data-tab'); st.area = 'rib'; render(); return; }
      var a = e.target.closest('[data-k]'); if (a) { st.area = a.getAttribute('data-k'); render(); }
    });
    box.addEventListener('keydown', function (e) {
      if (e.ctrlKey && /^[1-4]$/.test(e.key)) { st.mode = +e.key; nMode.value = st.mode; render(); e.preventDefault(); }
      else if (e.ctrlKey && (e.key === 'p' || e.key === 'P')) { st.plan = !st.plan; render(); e.preventDefault(); }
    });
    var drag = null;
    box.addEventListener('pointerdown', function (e) { if (e.target.closest('.vw')) drag = { x: e.clientX, r: st.rot }; });
    window.addEventListener('pointerup', function () { drag = null; });
    box.addEventListener('pointermove', function (e) { if (!drag || st.plan) return; var r = Math.round((drag.r + (e.clientX - drag.x) * 0.6) / 5) * 5; r = ((r % 360) + 360) % 360; if (r !== st.rot) { st.rot = r; sRot.set(r); render(); } });
    window.addEventListener('themechange', render);
    render();
    el.__debug = function () { return st; };
  });

  function keys(ui, el) {
    var st = { n: 200, tm: 3, tk: 0.5, q: 0, ok: 0, tries: 0, last: '' };
    var order = COURSE.map(function (x, i) { return i; }), fb = '';
    function shuffle() { for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; } }
    var g = ui.group('Thời gian tiết kiệm');
    ui.number({ label: 'Số lần gọi lệnh / ngày', value: st.n, min: 1, max: 5000, step: 1, onChange: function (v) { st.n = v; calc(); } }, g);
    ui.number({ label: 'Gọi qua menu/ribbon (giây)', value: st.tm, min: 0.5, max: 20, step: 0.1, onChange: function (v) { st.tm = v; calc(); } }, g);
    ui.number({ label: 'Gọi bằng phím tắt (giây)', value: st.tk, min: 0.1, max: 10, step: 0.1, onChange: function (v) { st.tk = v; calc(); } }, g);
    var rw = ui.row('Luyện tập');
    ui.button(rw, 'Câu khác', function () { st.q = (st.q + 1) % order.length; fb = ''; render(); }, 'chip');
    ui.button(rw, '↺ Làm lại', function () { st.ok = 0; st.tries = 0; fb = ''; shuffle(); st.q = 0; render(); }, 'chip');
    var out = ui.readout([['key', 'Phím vừa bấm'], ['course', 'Lệnh (bảng của khóa)'], ['def', 'Phím mặc định Tekla'], ['score', 'Đúng / đã thử'], ['save', 'Tiết kiệm mỗi ngày']]);
    var box = document.createElement('div'); box.className = 'c1k'; box.tabIndex = 0; box.setAttribute('aria-label', 'Luyện phím tắt: bấm vào khung rồi gõ phím, hoặc chạm vào thẻ phím.');
    ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function calc() { var s = st.n * (st.tm - st.tk); st.save = s; out('save', TKf(s, 1) + ' giây ≈ ' + TKf(s / 60, 1) + ' phút'); }
    function TKf(x, d) { return String(+(+x).toFixed(d)).replace('-', '−').replace('.', ','); }
    function render() {
      var cur = COURSE[order[st.q]];
      var h = '<div class="q">Lệnh cần gọi: <b>' + cur[1] + '</b><br><span style="color:var(--muted);font-size:14px">' + cur[2] + '. Bấm vào khung này rồi gõ phím (theo bảng lệnh tắt của khóa), hoặc chạm vào thẻ phím.</span></div>';
      h += '<div class="big">' + (st.last || '…') + '</div>';
      h += '<div class="grid">' + COURSE.map(function (c) { return '<button type="button" class="kc' + (c[0] === st.last ? ' hit' : '') + '" data-key="' + c[0] + '"><b>' + c[0] + '</b>' + c[1] + '</button>'; }).join('') + '</div>';
      h += '<div class="fb ' + (fb.indexOf('✔') === 0 ? 'ok' : 'no') + '">' + fb + '</div>';
      box.innerHTML = h;
      out('score', st.ok + ' / ' + st.tries);
    }
    function press(name) {
      st.last = name;
      var up = name.length === 1 ? name.toUpperCase() : name, c = null;
      COURSE.forEach(function (x) { if (x[0] === up) c = x; });
      out('key', name); out('course', c ? c[1] : '— (không có trong bảng của khóa)'); out('def', DEF[name] || DEF[up] || '—');
      if (name.length === 1) {
        var cur = COURSE[order[st.q]]; st.tries++;
        if (c && c === cur) { st.ok++; fb = '✔ Đúng: ' + cur[0] + ' = ' + cur[1]; st.q = (st.q + 1) % order.length; }
        else fb = '✘ Chưa đúng. ' + cur[1] + ' là phím ' + cur[0] + '.';
      }
      render();
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-key]'); if (b) press(b.getAttribute('data-key')); });
    box.addEventListener('keydown', function (e) {
      if (['Control', 'Shift', 'Alt', 'Tab', 'Meta'].indexOf(e.key) >= 0) return;
      var name;
      if (e.shiftKey && /^Digit[1-5]$/.test(e.code)) name = 'Shift+' + e.code.slice(5);
      else if (e.shiftKey && /^Key[IP]$/.test(e.code)) name = 'Shift+' + e.code.slice(3);
      else if (e.key === '~' || e.code === 'Backquote') name = BQ;
      else if (e.ctrlKey) name = 'Ctrl+' + (e.key.length === 1 ? e.key.toUpperCase() : e.key);
      else name = e.key.length === 1 ? e.key.toUpperCase() : e.key;
      e.preventDefault(); press(name);
    });
    shuffle(); render(); calc();
    out('key', '–'); out('course', '–'); out('def', '–');
    el.__debug = function () { return st; };
  }
})();
