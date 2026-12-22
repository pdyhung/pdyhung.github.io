/* ch02_chu_nhat.js — Rectangle và ô Dimensions: gõ kích thước sau khi vẽ, gợi ý Square / Golden Section, lỗi gõ dấu chấm. */
(function () {
  'use strict';
GeoWidget.register('ch02_chu_nhat', function (ui, el) {
    var f = SK.f, st = { a: 600, b: 800, c: false, typed: '600;800', note: '' };
    var S = GeoWidget.scene3d(ui, { cam: [0.9, 3.4, 4.6], aria: 'Hình chữ nhật vẽ bằng Rectangle trên mặt đất' }), g = null;
    var box = document.createElement('div'); box.className = 'ctl';
    box.innerHTML = '<label>Gõ vào ô Dimensions rồi Enter</label><input type="text" class="num" style="width:100%" aria-label="Ô Dimensions">';
    ui.side.appendChild(box);
    var inp = box.querySelector('input'); inp.value = st.typed;
    function parse(s) {
      var t = String(s).replace(/\s/g, ''), p = t.split(/[;,]/);
      if (p.length === 2 && +p[0] > 0 && +p[1] > 0) return { a: +p[0], b: +p[1], note: 'Hai số, ngăn bằng “;” hoặc “,”: đúng.' };
      if (p.length === 1 && +p[0] > 0) return { a: +p[0], b: st.b, note: /\./.test(t) ? 'Dấu chấm là dấu thập phân: chỉ có MỘT số ' + f(+p[0], 3) + ', không phải hai cạnh.' : 'Chỉ một số: chỉ cạnh thứ nhất đổi.' };
      return null;
    }
    function apply(s) {
      var r = parse(s); inp.value = s;
      if (!r) { st.note = 'Không đọc được. Ví dụ đúng: 600;800'; inp.classList.add('invalid'); draw(false); return; }
      inp.classList.remove('invalid'); st.a = Math.min(20000, r.a); st.b = Math.min(20000, r.b); st.note = r.note; st.typed = s; draw(true);
    }
    inp.addEventListener('change', function () { apply(inp.value); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') apply(inp.value); });
    var row = ui.row('Thử nhanh');
    [['600;800', '600;800'], ['900;700', '900;700'], ['Vuông', '2000;2000'], ['Tỉ lệ vàng', '1618;1000'], ['Gõ nhầm 600.800', '600.800']].forEach(function (x) {
      ui.button(row, x[0], function () { if (x[1] === '600.800') { st.a = 600; st.b = 800; } apply(x[1]); }, 'chip');
    });
    ui.checkbox('Ctrl: vẽ từ tâm (điểm bấm đầu là tâm)', st.c, function (v) { st.c = v; draw(false); });
    var out = ui.readout([['size', 'Kích thước'], ['area', 'Diện tích'], ['per', 'Chu vi'], ['hint', 'Gợi ý của SketchUp'], ['note', 'Nhận xét']]);
    function hint() {
      var r = Math.max(st.a, st.b) / Math.min(st.a, st.b);
      if (Math.abs(r - 1) < 0.005) return 'Square (hình vuông)';
      if (Math.abs(r - 1.618) < 0.006) return 'Golden Section (tỉ lệ vàng)';
      return '—';
    }
    function draw(reset) {
      out('size', f(st.a, 1) + ' × ' + f(st.b, 1) + ' mm');
      out('area', f(st.a * st.b / 1e6, 3) + ' m²');
      out('per', f(2 * (st.a + st.b) / 1000, 3) + ' m');
      out('hint', hint()); out('note', st.note || 'Vẽ trước, nhập số sau.');
      if (!S) return;
      var sc = 3 / Math.max(st.a, st.b), a = st.a * sc, b = st.b * sc, m = Math.max(a, b);
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(2.6, -0.02, { reset: reset });
      var G = new THREE.Group(); G.position.set(-a / 2, 0, b / 2); g.add(G);
      SK.face(S, G, [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0]], { color: SK.COL.back });
      SK.poly(S, G, [[0, 0, 0.002], [a * 1.3, 0, 0.002]], { color: SK.COL.red }); SK.poly(S, G, [[0, 0, 0.002], [0, b * 1.3, 0.002]], { color: SK.COL.green });
      var dot = st.c ? [a / 2, b / 2, 0] : [0, 0, 0];
      G.add(S.dot(SK.P(dot[0], dot[1], dot[2]), 0x2f9e44, m * 0.02 / S.K));
      G.add(S.dot(SK.P(a, b, 0), 0x1f5fe0, m * 0.02 / S.K));
      SK.dim(S, G, [0, 0, 0], [a, 0, 0], f(st.a, 1), [0, -m * 0.14, 0]);
      SK.dim(S, G, [a, 0, 0], [a, b, 0], f(st.b, 1), [m * 0.2, 0, 0]);
    }
    draw(true);
    el.__debug = function () { return st; };
  });
})();
