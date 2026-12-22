/* ch02_mang.js — Copy mảng *n và /n với cột 200 × 200 trên đất 10 m. */
(function () {
  'use strict';
GeoWidget.register('ch02_mang', function (ui, el) {
    var f = SK.f, st = { mode: 'x', step: 600, n: 10, dist: 9800 };
    var S = GeoWidget.scene3d(ui, { cam: [0.7, 3.3, 5.2], aria: 'Dãy cột nhân mảng trên cạnh đất 10 m' }), g = null;
    ui.select({ label: 'Cách gõ', value: st.mode, options: [['x', '*n : nhân theo bước'], ['d', '/n : chia đoạn']], onChange: function (v) { st.mode = v; vis(); draw(false); } });
    var gX = ui.group('*n (mm)'), gD = ui.group('/n (mm)');
    ui.number({ label: 'Bước tim – tim (copy bản đầu)', value: st.step, min: 200, max: 3000, step: 50, onChange: function (v) { st.step = v; draw(false); } }, gX);
    ui.number({ label: 'Dời bản copy tới cách', value: st.dist, min: 400, max: 9800, step: 100, onChange: function (v) { st.dist = v; draw(false); } }, gD);
    var ni = ui.number({ label: 'Số n', value: st.n, min: 1, max: 40, step: 1, onChange: function (v) { st.n = Math.round(v); draw(false); } });
    var row = ui.row('Thử');
    ui.button(row, '*16', function () { st.n = 16; ni.value = 16; draw(false); }, 'chip');
    ui.button(row, '*20 (thừa)', function () { st.n = 20; ni.value = 20; draw(false); }, 'chip');
    function vis() { gX.style.display = st.mode === 'x' ? '' : 'none'; gD.style.display = st.mode === 'd' ? '' : 'none'; }
    var out = ui.readout([['cmd', 'Đã gõ'], ['cnt', 'Tổng số cột'], ['step', 'Bước tim – tim'], ['clear', 'Thông thủy'], ['end', 'Mép cột cuối'], ['kq', 'Kiểm tra đất 10 000']]);
    function draw(reset) {
      var step = st.mode === 'x' ? st.step : st.dist / st.n;
      var cnt = st.n + 1, end = step * st.n + 200, clear = step - 200;
      out('cmd', (st.mode === 'x' ? f(st.step, 0) + ' rồi *' : f(st.dist, 0) + ' rồi /') + st.n);
      out('cnt', cnt + ' (1 gốc + ' + st.n + ' bản sao)'); out('step', f(step, 1) + ' mm'); out('clear', clear < 0 ? 'âm: cột đè lên nhau' : f(clear, 1) + ' mm'); out('end', f(end, 1) + ' mm');
      out('kq', clear < 0 ? 'Bước nhỏ hơn bề rộng cột' : end > 10000.5 ? 'Vượt ra ngoài đất ' + f(end - 10000, 0) + ' mm (cột đỏ)' : 'Nằm trong đất, dư ' + f(10000 - end, 0) + ' mm');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var total = Math.max(10, Math.min(end / 1000, 16));
      S.setView(total * 0.52, -1.3, { reset: reset, noGrid: true });
      var G = new THREE.Group(); G.position.set(-total / 2, -1.2, 0); g.add(G);
      SK.face(S, G, [[0, -1, 0], [10, -1, 0], [10, 1.2, 0], [0, 1.2, 0]], { color: 0xdde5d5 });
      SK.poly(S, G, [[0, 0, 0.01], [total, 0, 0.01]], { color: SK.COL.red });
      for (var i = 0; i < cnt; i++) {
        var x = i * step / 1000; if (x > 15.8) break;
        SK.box(S, G, [x, 0, 0], [x + 0.2, 0.2, 2.2], { color: (x + 0.2) > 10.0005 ? 0xe5534b : i === 0 ? 0xffffff : 0xbcd0ff });
      }
      SK.dim(S, G, [0, -1, 0], [10, -1, 0], '10000', [0, -0.6, 0]);
    }
    vis(); draw(true);
    el.__debug = function () { return st; };
  });
})();
