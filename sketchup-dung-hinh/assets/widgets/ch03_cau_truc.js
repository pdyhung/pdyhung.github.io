/* ch03_cau_truc.js — Ba nguyên tắc: chọn cách gộp bộ cửa, xem cây cấu trúc, độ sâu, hậu quả khi nhấp 3 lần (HTML). */
(function () {
  'use strict';
  GeoWidget.register('ch03_cau_truc', function (ui, el) {
    var st = { thoat: true, canh: true, kinh: true, tong: true, thua: 0 };
    var box = document.createElement('div'); box.style.cssText = 'width:100%;padding:8px;box-sizing:border-box'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    function node(name, kids) { return { n: name, k: kids || [] }; }
    function canh(side) {
      var k = st.kinh ? [node('Khung cánh'), node('Tấm kính')] : [node('Khung + kính dính một khối')];
      return node('Cánh ' + side, k);
    }
    function tree() {
      var parts = [], tuong = node('Tường (đã đục lỗ)');
      if (!st.thoat) tuong = node('Tường + khuôn cửa dính liền'); else parts.push(node('Khuôn cửa'));
      if (st.canh) parts.push(canh('trái'), canh('phải')); else parts.push(node('Hai cánh dính trong một khối'));
      var bo = st.tong ? [node('Bộ cửa', parts)] : parts, top = [tuong].concat(bo);
      var extra = top;
      for (var i = 0; i < st.thua; i++) extra = [node('Lớp bọc thừa ' + (i + 1), extra)];
      return node('Mô hình', extra);
    }
    function depth(t) { return t.k.length ? 1 + Math.max.apply(null, t.k.map(depth)) : 0; }
    function html(t) {
      var warn = /dính/.test(t.n) || /thừa/.test(t.n);
      var s = '<div style="border:1px solid ' + (warn ? '#d92d20' : 'var(--border)') + ';border-radius:8px;padding:4px 8px;margin:4px 0;background:var(--surface);color:var(--text)">' + (t.k.length ? '▣ ' : '◻ ') + t.n;
      if (t.k.length) s += '<div style="margin-left:12px">' + t.k.map(html).join('') + '</div>';
      return s + '</div>';
    }
    function draw() {
      var t = tree(); box.innerHTML = html(t);
      var d = depth(t);
      out('d', d + (d > 3 ? ' (quá 3 lớp: khó vào sâu)' : ' (ổn)'));
      out('click', d > 0 ? d + ' lần nhấp đúp mới tới mặt ở lớp trong cùng' : '—');
      out('triple', st.thoat ? 'Chỉ chọn khuôn cửa' : 'Chọn cả tường lẫn khuôn (lỗi)');
      out('count', st.tong ? '1 component “bộ cửa”: đếm bộ cửa được ngay' : 'Chỉ đếm được từng bộ phận, phải tự suy ra số bộ');
      out('move', st.tong ? 'Chọn 1 đối tượng rồi Move' : 'Phải quét đủ ' + (parts()) + ' bộ phận, dễ sót');
    }
    function parts() { return (st.thoat ? 1 : 0) + (st.canh ? 2 : 1); }
    ui.checkbox('Đục lỗ, thoát khỏi tường rồi mới vẽ khuôn', st.thoat, function (v) { st.thoat = v; draw(); });
    ui.checkbox('Mỗi cánh là một component riêng', st.canh, function (v) { st.canh = v; draw(); });
    ui.checkbox('Tấm kính tách khỏi khung cánh', st.kinh, function (v) { st.kinh = v; draw(); });
    ui.checkbox('Gộp khuôn + cánh thành component “bộ cửa”', st.tong, function (v) { st.tong = v; draw(); });
    ui.number({ label: 'Số lớp bọc thừa bên ngoài', value: 0, min: 0, max: 3, step: 1, onChange: function (v) { st.thua = Math.round(v); draw(); } });
    var out = ui.readout([['d', 'Số lớp lồng nhau'], ['click', 'Vào tới lớp trong cùng'], ['triple', 'Nhấp 3 lần vào khuôn'], ['count', 'Thống kê số cửa'], ['move', 'Di chuyển một bộ cửa']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
