/* ch01_thu_muc.js — Thư mục mô hình Tekla: cây thư mục, quy tắc đặt tên/đổi tên (.db1/.db2), đường dẫn môi trường. HTML thuần. */
(function () {
  'use strict';
  var CSS = '.c1tm{font:14px/1.5 Consolas,"Cascadia Mono",monospace;color:var(--text);padding:14px 16px;overflow-x:auto}' +
    '.c1tm .path{font-family:var(--font, sans-serif);font-size:13px;color:var(--muted);margin-bottom:6px;word-break:break-all}' +
    '.c1tm ul{list-style:none;margin:0;padding-left:18px;border-left:1px dashed var(--border)}' +
    '.c1tm>ul{padding-left:0;border:0}.c1tm li{margin:1px 0;overflow-wrap:anywhere}' +
    '.c1tm .d{font-weight:700}.c1tm .m{color:var(--muted);font-family:var(--font, sans-serif);font-size:12.5px;margin-left:8px;white-space:normal}' +
    '.c1tm .bad{color:var(--bad);font-weight:700}.c1tm .ok{color:var(--ok);font-weight:700}' +
    '.c1tm .st{margin-top:10px;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--surface);font-family:var(--font, sans-serif)}' +
    '.c1tm-name{width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);font:inherit}';
  function addCss() { if (document.getElementById('c1tm-css')) return; var s = document.createElement('style'); s.id = 'c1tm-css'; s.textContent = CSS; document.head.appendChild(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* Kiểm tra tên thư mục mô hình: không dấu tiếng Việt, không ký tự cấm của Windows */
  function check(name) {
    if (!name.trim()) return 'Tên trống';
    if (/[\\\/:*?"<>|]/.test(name)) return 'Có ký tự cấm của Windows (\\ / : * ? " < > |)';
    if (/[^\x00-\x7F]/.test(name)) return 'Có dấu tiếng Việt hoặc ký tự đặc biệt: Tekla dễ báo lỗi, không mở được';
    if (name.length > 60) return 'Tên quá dài (nên ngắn gọn)';
    return '';
  }
  var ACTIONS = [
    ['none', 'Giữ nguyên (mở bình thường)'],
    ['dir', 'Chỉ đổi tên thư mục ngoài'],
    ['db', 'Đổi tên thư mục + cả .db1 và .db2'],
    ['saveas', 'Mở mô hình gốc rồi File ▸ Save as']
  ];
  GeoWidget.register('ch01_thu_muc', function (ui, el) {
    addCss();
    var st = { name: el.getAttribute('data-name') || 'NHA THEP DINH HINH', newName: 'BT01 KHUNG THEP', act: 'none', ver: 2017, dg: 3, rep: 2, attr: 6 };
    var gN = ui.group('Tên mô hình');
    var inp = document.createElement('input'); inp.className = 'c1tm-name'; inp.value = st.name; inp.setAttribute('aria-label', 'Tên mô hình');
    gN.appendChild(inp);
    inp.addEventListener('input', function () { st.name = inp.value; render(); });
    var TK2 = { selectIn: function (u, o, parent) { var s = u.select(o); if (parent) parent.appendChild(s.parentNode); return s; } };
    var sel = TK2.selectIn(ui, { label: 'Thao tác đổi tên', value: st.act, options: ACTIONS, onChange: function (v) { st.act = v; render(); } }, gN);
    var lab = document.createElement('label'); lab.textContent = 'Tên mới (khi đổi tên / Save as)'; lab.style.fontSize = '14px'; gN.appendChild(lab);
    var inp2 = document.createElement('input'); inp2.className = 'c1tm-name'; inp2.value = st.newName; inp2.setAttribute('aria-label', 'Tên mới'); gN.appendChild(inp2);
    inp2.addEventListener('input', function () { st.newName = inp2.value; render(); });
    var gC = ui.group('Nội dung thư mục');
    ui.number({ label: 'Số bản vẽ đã tạo', value: st.dg, min: 0, max: 40, step: 1, onChange: function (v) { st.dg = Math.round(v); render(); } }, gC);
    ui.number({ label: 'Số báo cáo đã xuất', value: st.rep, min: 0, max: 10, step: 1, onChange: function (v) { st.rep = Math.round(v); render(); } }, gC);
    ui.number({ label: 'Số tệp thuộc tính đã lưu', value: st.attr, min: 0, max: 12, step: 1, onChange: function (v) { st.attr = Math.round(v); render(); } }, gC);
    ui.number({ label: 'Phiên bản Tekla', value: st.ver, min: 2016, max: 2026, step: 1, onChange: function (v) { st.ver = Math.round(v); render(); } }, gC);
    var out = ui.readout([['db', 'Tệp cơ sở dữ liệu'], ['ok', 'Tekla mở được?'], ['n', 'Số tệp trong cây'], ['env', 'Thư mục khung tên (se_asia)']]);
    var box = document.createElement('div'); box.className = 'c1tm'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    var ATTR = ['@H300.clm  (cột)', '@H350.clm  (cột)', '@H250.prt  (dầm)', '@He Luoi.grd  (lưới)', '@DANH SO CK.num  (đánh số)', '@GA 1-75.gd  (bản vẽ GA)', '@AS 1-25.ad  (bản vẽ assembly)', '@ASSEMBLY 1-25.vi  (view)', '@SG 1-10.vi', '@MC 1-10.vi', 'KHUNG A3.lay  (layout)', '@IN.PdfPrintOptions  (in)'];
    var REP = ['Assembly_list.xls', 'Material_list.xls', 'Part_list.xls', 'Pack_list.xls'];
    function render() {
      var err = check(st.name), folder = st.name, db = st.name, msg = '', ok = !err;
      if (st.act === 'dir') { folder = st.newName; ok = false; msg = 'Thư mục đã đổi thành "' + st.newName + '" nhưng tệp vẫn là "' + st.name + '.db1/.db2" → tên không khớp, Tekla không nhận mô hình.'; }
      else if (st.act === 'db') { folder = db = st.newName; msg = 'Đổi đồng thời tên thư mục và hai tệp .db1, .db2 → khớp nhau, mở được.'; ok = !check(st.newName); }
      else if (st.act === 'saveas') { folder = db = st.newName; msg = 'Save as tạo thư mục mới "' + st.newName + '", Tekla tự đặt tên .db1/.db2 đúng. Bản gốc giữ nguyên.'; ok = !check(st.newName); }
      if (err) msg = '⚠ ' + err + '. Đặt lại tên không dấu, ví dụ "NHA THEP DINH HINH".';
      var n = 0;
      function li(t, cls, note) { n++; return '<li><span class="' + (cls || '') + '">' + esc(t) + '</span>' + (note ? '<span class="m">' + note + '</span>' : '') + '</li>'; }
      var base = 'D:\\TeklaModels\\' + folder;
      var h = '<div class="path">📁 ' + esc(base) + '</div><ul>';
      h += li('📁 ' + folder + '\\', 'd', 'thư mục mô hình (gửi/nhận cả thư mục, nén .zip)');
      h += '<ul>';
      h += li('🗄 ' + db + '.db1', st.act === 'dir' ? 'bad' : 'ok', 'cơ sở dữ liệu mô hình');
      h += li('🗄 ' + db + '.db2', st.act === 'dir' ? 'bad' : 'ok', 'cơ sở dữ liệu (đi cặp với .db1, cùng tên)');
      h += li('📄 options.ini', '', 'tùy chọn riêng của mô hình');
      h += li('📁 attributes\\', 'd', 'thuộc tính đã Save as');
      h += '<ul>'; for (var i = 0; i < st.attr; i++) h += li(ATTR[i % ATTR.length]); h += '</ul>';
      h += li('📁 drawings\\', 'd', 'bản vẽ (.dg)');
      h += '<ul>'; for (var k = 0; k < Math.min(st.dg, 6); k++) h += li('G[' + (k + 1) + '].dg'); if (st.dg > 6) { h += '<li><span class="m">… và ' + (st.dg - 6) + ' bản vẽ khác</span></li>'; n += st.dg - 6; } h += '</ul>';
      h += li('📁 Reports\\', 'd', 'báo cáo xuất ra');
      h += '<ul>'; for (var r = 0; r < st.rep; r++) h += li(REP[r % 4].replace('.xls', r >= 4 ? '_' + (r + 1) + '.xls' : '.xls')); h += '</ul>';
      h += li('📁 PlotFiles\\', 'd', 'tệp in PDF/DWG');
      h += li('📁 logs\\', 'd', 'nhật ký (đánh số, va chạm…)');
      h += '</ul></ul>';
      h += '<div class="st ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✔ ' : '✘ ') + esc(msg || 'Tên hợp lệ, không dấu: mở được bằng File ▸ Open.') + '</div>';
      box.innerHTML = h;
      out('db', db + '.db1 / .db2');
      out('ok', ok ? 'Có' : 'Không');
      out('n', String(n));
      out('env', (st.ver <= 2018 ? 'C:\\ProgramData\\Tekla Structures\\' + st.ver + '\\environments\\se_asia\\template' : 'C:\\ProgramData\\Trimble\\Tekla Structures\\' + st.ver + '.0\\Environments\\se_asia\\…\\template').replace(/\\/g, '\\\u{200b}'));
      inp.classList.toggle('invalid', !!err);
    }
    render();
    el.__debug = function () { return st; };
  });
})();
