(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  var F = [
    { n: 'Chu vi hình chữ nhật P = 2(a + b), tìm a', eq: 'P = 2(a + b)', res: 'a = P/2 − b', v: [['P', 46], ['b', 15]], t: 'a', fn: function (x) { return x.P / 2 - x.b; }, chk: function (x, r) { return 2 * (r + x.b); }, cl: 'P' },
    { n: 'Chu vi hình chữ nhật P = 2(a + b), tìm b', eq: 'P = 2(a + b)', res: 'b = P/2 − a', v: [['P', 46], ['a', 8]], t: 'b', fn: function (x) { return x.P / 2 - x.a; }, chk: function (x, r) { return 2 * (x.a + r); }, cl: 'P' },
    { n: 'Diện tích hình thang S = (a + b)h/2, tìm h', eq: 'S = (a + b)h/2', res: 'h = 2S/(a + b)', v: [['S', 60], ['a', 7], ['b', 13]], t: 'h', fn: function (x) { return 2 * x.S / (x.a + x.b); }, chk: function (x, r) { return (x.a + x.b) * r / 2; }, cl: 'S' },
    { n: 'Diện tích hình thang S = (a + b)h/2, tìm b', eq: 'S = (a + b)h/2', res: 'b = 2S/h − a', v: [['S', 60], ['h', 6], ['a', 7]], t: 'b', fn: function (x) { return 2 * x.S / x.h - x.a; }, chk: function (x, r) { return (x.a + r) * x.h / 2; }, cl: 'S' },
    { n: 'Nhiệt độ F = 9C/5 + 32, tìm C', eq: 'F = 9C/5 + 32', res: 'C = 5(F − 32)/9', v: [['F', 98.6]], t: 'C', fn: function (x) { return 5 * (x.F - 32) / 9; }, chk: function (x, r) { return 9 * r / 5 + 32; }, cl: 'F' },
    { n: 'Diện tích hình tròn A = πr², tìm r', eq: 'A = πr²', res: 'r = √(A/π)', v: [['A', 78.54]], t: 'r', fn: function (x) { return Math.sqrt(x.A / Math.PI); }, chk: function (x, r) { return Math.PI * r * r; }, cl: 'A' }
  ];
  GeoWidget.register('ch19_cong_thuc', function (ui, el) {
    var st = { k: 0, x: {} };
    function load() { st.x = {}; F[st.k].v.forEach(function (q) { st.x[q[0]] = q[1]; }); }
    load();
    ui.select({ label: 'Công thức và biến cần tìm', value: '0', options: F.map(function (c, i) { return [String(i), c.n]; }), onChange: function (v) { st.k = +v; load(); build(); } });
    var out = ui.readout([['eq', 'Công thức gốc'], ['res', 'Công thức sau khi đổi vế'], ['val', 'Giá trị biến cần tìm'], ['chk', 'Thế ngược lại để kiểm tra']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px';
    ui.stage.appendChild(box);
    function build() {
      var c = F[st.k];
      box.innerHTML = '<p style="margin:0 0 8px">Nhập giá trị các biến đã biết:</p>' + c.v.map(function (q) {
        return '<label style="display:inline-block;margin:0 12px 6px 0">' + q[0] + ' = <input type="number" step="any" data-v="' + q[0] + '" value="' + q[1] + '" style="width:90px;background:var(--bg-elev,transparent);color:inherit;border:1px solid #888;border-radius:6px;padding:3px 6px"></label>';
      }).join('');
      Array.prototype.forEach.call(box.querySelectorAll('input'), function (i) {
        i.addEventListener('input', function () { var v = parseFloat(i.value); if (isFinite(v)) { st.x[i.getAttribute('data-v')] = v; refresh(); } });
      });
      refresh();
    }
    function refresh() {
      var c = F[st.k], r = c.fn(st.x), back = c.chk(st.x, r);
      out('eq', c.eq);
      out('res', c.res);
      out('val', isFinite(r) ? c.t + ' = ' + f(r) : 'không xác định (chia cho 0 hoặc căn số âm)');
      out('chk', isFinite(back) ? c.cl + ' = ' + f(back) + (c.cl in st.x ? ' (khớp với ' + f(st.x[c.cl]) + ')' : '') : '—');
    }
    build();
    el.__debug = function () { return st; };
  });
})();
