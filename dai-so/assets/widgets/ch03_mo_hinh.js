(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q); p /= g; q /= g; return q === 1 ? f(p) : f(p) + '/' + f(q); }
  var S = {
    be: { n: 'Bể nước đang xả', a: -4, b: 60, yu: 'lít', tu: 'phút', tg: 20, ta: 'Lượng nước trong bể' },
    cay: { n: 'Cây đang lớn', a: 3, b: 10, yu: 'cm', tu: 'tuần', tg: 90, ta: 'Chiều cao cây' },
    xe: { n: 'Xe máy đi trên đường', a: -2.5, b: 50, yu: 'lít xăng', tu: 'trăm km', tg: 10, ta: 'Lượng xăng còn lại' },
    ve: { n: 'Tiền thuê xe', a: 5, b: 30, yu: 'nghìn đồng', tu: 'giờ', tg: 100, ta: 'Tổng tiền thuê' }
  };
  GeoWidget.register('ch03_mo_hinh', function (ui, el) {
    var st = { s: 'be', a: -4, b: 60, t: 5, goal: 20 };
    ui.select({ label: 'Tình huống', value: st.s, options: Object.keys(S).map(function (k) { return [k, S[k].n]; }), onChange: function (v) { st.s = v; st.a = S[v].a; st.b = S[v].b; sa.set(st.a); sb.set(st.b); st.goal = S[v].tg; ig.value = st.goal; B.build(draw); } });
    var sa = ui.slider({ label: 'a: tốc độ thay đổi mỗi đơn vị thời gian', min: -6, max: 6, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'b: giá trị ban đầu (t = 0)', min: 0, max: 60, step: 5, value: st.b, decimals: 0, onInput: function (v) { st.b = v; B.build(draw); } });
    var stt = ui.slider({ label: 't: thời gian', min: 0, max: 20, step: 1, value: st.t, decimals: 0, onInput: function (v) { st.t = v; B.build(draw); } });
    var g = ui.group('Mục tiêu');
    var ig = ui.number({ label: 'Giá trị y cần đạt =', value: st.goal, min: -100, max: 300, step: 'any', onChange: function (v) { st.goal = v; B.build(draw); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.s = 'be'; st.a = -4; st.b = 60; st.t = 5; st.goal = 20; sa.set(-4); sb.set(60); stt.set(5); ig.value = 20; var s = el.querySelector('select'); if (s) s.value = 'be'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['md', 'Mô hình'], ['mean', 'Ý nghĩa của a'], ['mb', 'Ý nghĩa của b'], ['y', 'Giá trị tại t'], ['go', 'Thời điểm đạt mục tiêu'], ['zero', 'Khi y = 0']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 200, 22, -70], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị mô hình tuyến tính theo thời gian' });
    function refresh() {
      var c = S[st.s], a = st.a, b = st.b, t = st.t;
      out('md', 'y = ' + f(a) + 't ' + (b >= 0 ? '+ ' : '− ') + f(Math.abs(b)) + '   (t: ' + c.tu + ', y: ' + c.yu + ')');
      out('mean', a === 0 ? 'không đổi theo thời gian' : (a > 0 ? 'tăng ' : 'giảm ') + f(Math.abs(a)) + ' ' + c.yu + ' mỗi ' + c.tu);
      out('mb', c.ta + ' lúc đầu là ' + f(b) + ' ' + c.yu);
      out('y', 'sau ' + t + ' ' + c.tu + ': y = ' + f(a * t + b) + ' ' + c.yu);
      out('go', a === 0 ? (b === st.goal ? 'luôn đạt' : 'không bao giờ đạt') : 't = ' + f((st.goal - b) / a) + ' ' + c.tu + ((st.goal - b) / a < 0 ? ' (trước thời điểm đầu)' : ''));
      out('zero', a === 0 ? '—' : 't = ' + f(-b / a) + ' ' + c.tu);
    }
    function draw(board, C) {
      var a = st.a, b = st.b, t = st.t;
      board.create('functiongraph', [function (x) { return a * x + b; }, 0, 20], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [0, b], { name: '', size: 5, color: C.purple, fixed: true });
      board.create('point', [t, a * t + b], { name: '', size: 6, color: C.orange, fixed: true });
      board.create('text', [t + 0.4, a * t + b + 12, 't = ' + t + ', y = ' + f(a * t + b)], { color: C.text, fixed: true });
      board.create('line', [[0, st.goal], [1, st.goal]], { strokeColor: C.green, dash: 2, strokeWidth: 1.5, highlight: false });
      board.create('text', [0.3, st.goal + 8, 'mục tiêu y = ' + f(st.goal)], { color: C.green, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
