/* ch01_giao_dien.js — Bài 2: Sơ đồ giao diện Revit, bấm vào từng vùng để xem chức năng. HTML thuần, không cần thư viện. */
(function () {
  'use strict';
  var Z = [
    ['qat', 'Quick Access Toolbar', 'Thanh truy cập nhanh: Lưu, Hoàn tác, Mở khung nhìn 3D, Mặt cắt, Đóng các cửa sổ ẩn.', 'Bấm mũi tên ▾ để thêm lệnh hay dùng.'],
    ['tabs', 'Ribbon: các tab', 'Các tab lệnh: File, Architecture, Structure, Steel, Systems, Insert, Annotate, Analyze, Massing & Site, Collaborate, View, Manage, Modify.', 'Kết cấu làm việc chủ yếu ở tab Structure, Annotate, View, Manage.'],
    ['panel', 'Ribbon: panel lệnh', 'Mỗi tab chia thành panel (Structure, Foundation, Reinforcement, Datum…). Panel đổi theo ngữ cảnh khi chọn đối tượng (tab Modify | …).', 'Tab ngữ cảnh màu xanh xuất hiện khi đang chọn hoặc đang vẽ.'],
    ['opt', 'Options Bar', 'Thanh tùy chọn của lệnh đang chạy: Depth/Height, Level, Offset, Chain, Radius…', 'Khi vẽ cột: chọn Depth hoặc Height và cao độ đỉnh ngay tại đây.'],
    ['prop', 'Properties', 'Bảng thuộc tính: Type Selector ở trên cùng, bên dưới là tham số Instance; nút Edit Type mở tham số Type.', 'Bật/tắt: phím tắt PP hoặc Ctrl+1.'],
    ['pb', 'Project Browser', 'Cây quản lý dự án: Views (mặt bằng, mặt đứng, mặt cắt, 3D), Legends, Schedules, Sheets, Families, Groups, Revit Links.', 'Nhấp đúp tên view để mở; chuột phải để Duplicate, Rename.'],
    ['draw', 'Drawing Area', 'Vùng vẽ: hiển thị khung nhìn đang mở. Có ViewCube và Navigation Bar ở góc phải.', 'Lăn chuột = phóng to; giữ chuột giữa = dời; Shift + chuột giữa = xoay (trong 3D).'],
    ['vcb', 'View Control Bar', 'Thanh điều khiển khung nhìn: tỷ lệ, Detail Level (Coarse/Medium/Fine), Visual Style, Crop, ẩn tạm thời…', 'Cốt thép chỉ hiện đầy đủ ở Detail Level Fine.'],
    ['sb', 'Status Bar', 'Thanh trạng thái: gợi ý thao tác kế tiếp, Workset, Design Option, bộ lọc chọn đối tượng (góc phải).', 'Đọc dòng gợi ý khi không biết lệnh đang chờ gì.']
  ];
  GeoWidget.register('ch01_giao_dien', function (ui, el) {
    var st = { pick: el.getAttribute('data-pick') || 'prop', showProp: true, showPB: true };
    var box = document.createElement('div');
    box.style.cssText = 'display:grid;gap:4px;padding:10px;font-size:13px;height:100%;min-height:340px;box-sizing:border-box;' +
      'grid-template-columns:minmax(70px,22%) 1fr;grid-template-rows:26px 26px 40px 24px 1fr 1fr 24px 22px;';
    var cells = {
      qat: 'grid-column:1/3;grid-row:1', tabs: 'grid-column:1/3;grid-row:2', panel: 'grid-column:1/3;grid-row:3', opt: 'grid-column:1/3;grid-row:4',
      prop: 'grid-column:1;grid-row:5', pb: 'grid-column:1;grid-row:6', draw: 'grid-column:2;grid-row:5/8', vcb: 'grid-column:1;grid-row:7', sb: 'grid-column:1/3;grid-row:8'
    };
    var divs = {};
    Z.forEach(function (z) {
      var d = document.createElement('button'); d.type = 'button'; d.textContent = z[1];
      d.style.cssText = cells[z[0]] + ';border:1px solid var(--border);border-radius:6px;background:var(--surface);color:var(--text);cursor:pointer;font:inherit;padding:2px 6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
      d.addEventListener('click', function () { st.pick = z[0]; sel.value = z[0]; refresh(); });
      box.appendChild(d); divs[z[0]] = d;
    });
    ui.stage.appendChild(box);
    var sel = ui.select({ label: 'Vùng giao diện', value: st.pick, options: Z.map(function (z) { return [z[0], z[1]]; }), onChange: function (v) { st.pick = v; refresh(); } });
        ui.checkbox('Hiện Properties (PP)', true, function (v) { st.showProp = v; refresh(); });
    ui.checkbox('Hiện Project Browser', true, function (v) { st.showPB = v; refresh(); });
    var out = ui.readout([['t', 'Tên'], ['f', 'Chức năng'], ['m', 'Mẹo']]);
    function refresh() {
      Z.forEach(function (z) {
        var d = divs[z[0]], on = z[0] === st.pick;
        d.style.background = on ? 'var(--accent, #1f6feb)' : 'var(--surface)';
        d.style.color = on ? '#fff' : 'var(--text)';
        d.style.fontWeight = on ? '700' : '400';
      });
      divs.prop.style.visibility = st.showProp ? 'visible' : 'hidden';
      divs.pb.style.visibility = st.showPB ? 'visible' : 'hidden';
      var z = Z.filter(function (x) { return x[0] === st.pick; })[0];
      out('t', z[1]); out('f', z[2]);
      out('m', (z[0] === 'prop' && !st.showProp) || (z[0] === 'pb' && !st.showPB) ? 'Đang ẩn. Mở lại: View ▸ User Interface, đánh dấu ô tương ứng.' : z[3]);
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
