/* ch01_duong_dan.js — Bài 3: Tạo đường dẫn mặc định (File ▸ Options ▸ File Locations) theo phiên bản Revit. */
(function () {
  'use strict';
  var TPL = { str: 'Structural Analysis-DefaultMetric.rte', con: 'DefaultMetric.rte' };
  GeoWidget.register('ch01_duong_dan', function (ui, el) {
    var st = { ver: +(el.getAttribute('data-ver') || 2021), tpl: 'str', drive: 'C' };
    ui.number({ label: 'Phiên bản Revit (2019, 2021 … 2026)', value: st.ver, min: 2019, max: 2026, step: 1, onChange: function (v) { st.ver = Math.round(v); refresh(); } });
    ui.select({ label: 'Mẫu dự án', value: st.tpl, options: [['str', 'Structural Analysis (kết cấu)'], ['con', 'Default Metric (chung)']], onChange: function (v) { st.tpl = v; refresh(); } });
    var out = ui.readout([['ok', 'Ghi chú'], ['rte', 'Project template (.rte)'], ['rft', 'Family template (.rft)'], ['rfa', 'Thư viện family (.rfa)']]);
    var pre = document.createElement('pre');
    pre.style.cssText = 'margin:0;padding:14px;font-size:12.5px;line-height:1.55;white-space:pre-wrap;word-break:break-all;color:var(--text)';
    ui.stage.appendChild(pre); ui.stage.style.minHeight = '260px';
    function refresh() {
      var v = st.ver, base = 'C:\\ProgramData\\Autodesk\\RVT ' + v + '\\', loc = v <= 2019 ? 'US Metric' : 'English';
      var note = v === 2020 ? 'Bản 2020 đổi dần tên thư mục; nếu không thấy thì dùng nút Browse… để tìm.' :
        (v <= 2019 ? 'Bản 2019 trở về trước: mẫu và thư viện hệ mét nằm trong "US Metric".' : 'Bản 2021 trở lên: thư mục mẫu là "English"; thư viện phải tải riêng (Content) nếu chưa có.');
      var rte = base + 'Templates\\' + loc + '\\' + TPL[st.tpl], rft = base + 'Family Templates\\English\\', rfa = base + 'Libraries\\' + loc + '\\';
      out('ok', note); out('rte', rte); out('rft', rft); out('rfa', rfa);
      pre.textContent = 'File ▸ Options ▸ File Locations   (Revit ' + v + ')\n\n' +
        '① Project templates  →  ' + rte + '\n\n' +
        '② Default path for family template files  →  ' + rft + '\n\n' +
        '③ Places… (Libraries)  →  ' + rfa + '\n\n' +
        'Thư mục ProgramData mặc định bị ẩn: bật "Hidden items" trong File Explorer hoặc gõ thẳng đường dẫn.';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
