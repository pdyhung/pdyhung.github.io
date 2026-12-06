/* ch06_bar.js — Bài 2: Rebar Bar Type (Ø, đường kính uốn), Rebar Shape, Hook → chiều dài thanh và khối lượng.
   Giả thiết của sách: đường kính uốn Db đo ở mặt trong thanh; bán kính tim r = (Db + d)/2. */
(function () {
  'use strict';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 1 : d)).toString().replace('-', '−').replace('.', ','); }
  function calc(st) {
    var o = {}, r = (st.Db + st.d) / 2, th = st.ang * Math.PI / 180;
    o.r = r; o.kgm = 0.00617 * st.d * st.d;
    if (st.shape === 'thang') o.L = st.L;
    else if (st.shape === 'moc') o.L = st.L + 2 * (th * r + st.hl);
    else {
      var B = st.b - 2 * st.c - st.d, H = st.h - 2 * st.c - st.d;
      o.B = B; o.H = H; o.L = 2 * (B + H) - 4 * (2 - Math.PI / 2) * r + 2 * st.hl;
    }
    o.Ltot = o.L * st.n / 1000; o.kg1 = o.kgm * o.L / 1000; o.kgTot = o.kg1 * st.n;
    o.okBend = st.Db > st.d;
    return o;
  }
  GeoWidget.register('ch06_bar', function (ui, el) {
    var st = { shape: el.getAttribute('data-shape') || 'moc', d: 20, Db: 80, ang: 90, hl: 120, L: 4200, b: 220, h: 400, c: 25, n: 3 };
    ui.select({ label: 'Rebar Shape', value: st.shape, options: [['thang', 'Thanh thẳng (M_00)'], ['moc', 'Thanh thẳng, hai đầu có móc'], ['dai', 'Đai kín (M_T1)']], onChange: function (v) { st.shape = v; draw(); } });
    var g = ui.group('Rebar Bar Type');
    var upd = function (k) { return function (v) { st[k] = v; draw(); }; };
    ui.number({ label: 'Đường kính Ø (mm)', value: st.d, min: 6, max: 32, step: 1, onChange: upd('d') }, g);
    ui.number({ label: 'Đường kính uốn Db, mặt trong (mm)', value: st.Db, min: 6, max: 200, step: 2, onChange: upd('Db') }, g);
    ui.number({ label: 'Hook length, đoạn thẳng sau chỗ uốn (mm)', value: st.hl, min: 0, max: 400, step: 5, onChange: upd('hl') }, g);
    ui.select({ label: 'Góc móc (Hook)', value: '90', options: [['90', 'Móc 90°'], ['135', 'Móc 135°'], ['180', 'Móc 180°']], onChange: function (v) { st.ang = +v; draw(); } });
    var g2 = ui.group('Kích thước hình dạng');
    ui.number({ label: 'Đoạn thẳng giữa hai chỗ uốn L (mm)', value: st.L, min: 500, max: 12000, step: 50, onChange: upd('L') }, g2);
    ui.number({ label: 'Đai: b dầm (mm)', value: st.b, min: 150, max: 600, step: 10, onChange: upd('b') }, g2);
    ui.number({ label: 'Đai: h dầm (mm)', value: st.h, min: 150, max: 1000, step: 10, onChange: upd('h') }, g2);
    ui.number({ label: 'Đai: lớp bảo vệ c (mm)', value: st.c, min: 10, max: 60, step: 5, onChange: upd('c') }, g2);
    ui.number({ label: 'Số thanh', value: st.n, min: 1, max: 200, step: 1, onChange: upd('n') }, g2);
    var out = ui.readout([['kgm', 'Khối lượng đơn vị 0,00617·Ø²'], ['r', 'Bán kính tim chỗ uốn r'], ['L', 'Chiều dài một thanh (Bar Length)'], ['Lt', 'Tổng chiều dài'], ['kg1', 'Khối lượng một thanh'], ['kg', 'Tổng khối lượng'], ['ck', 'Kiểm tra Db > Ø']]);
    var root = document.createElement('div'); root.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(root);
    function draw() {
      var o = calc(st), s = '', T = 'style="fill:var(--text)"', S = 'style="fill:none;stroke:#d9480f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
      if (st.shape === 'thang') {
        s = '<path d="M40 120 H480" ' + S + '/><text x="260" y="105" text-anchor="middle" font-size="14" ' + T + '>L = ' + st.L + '</text><text x="260" y="160" text-anchor="middle" font-size="13" style="fill:var(--muted)">Không móc: chiều dài = L</text>';
      } else if (st.shape === 'moc') {
        var p, q;
        if (st.ang === 90) { p = 'M70 175 V120 H450 V175'; }
        else if (st.ang === 135) { p = 'M105 165 L70 130 Q62 120 80 120 H440 Q458 120 450 130 L415 165'; }
        else { p = 'M90 160 H70 Q50 160 50 140 V100 Q50 80 70 80 H450 Q470 80 470 100 V140 Q470 160 450 160 H430'; }
        if (st.ang === 180) p = 'M80 140 H70 Q56 140 56 126 V114 Q56 100 70 100 H450 Q464 100 464 114 V126 Q464 140 450 140 H440';
        s = '<path d="' + p + '" ' + S + '/><text x="260" y="' + (st.ang === 180 ? 90 : 108) + '" text-anchor="middle" font-size="14" ' + T + '>L = ' + st.L + '</text>' +
          '<text x="' + (st.ang === 90 ? 78 : 40) + '" y="' + (st.ang === 180 ? 170 : 195) + '" font-size="13" ' + T + '>hook ' + st.hl + '</text>' +
          '<text x="260" y="215" text-anchor="middle" font-size="13" style="fill:var(--muted)">Móc ' + st.ang + '°: mỗi đầu cộng thêm ' + fm(st.ang * Math.PI / 180 * o.r, 1) + ' (cung) + ' + st.hl + ' (đoạn thẳng)</text>';
      } else {
        var k = Math.min(300 / st.b, 200 / st.h), w = st.b * k, h = st.h * k, x0 = 260 - w / 2, y0 = 25;
        s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="12" fill="none" stroke="#2f9e44" stroke-width="5"/>' +
          '<path d="M' + (x0 + 8) + ' ' + (y0 + 28) + ' l22 22 M' + (x0 + 28) + ' ' + (y0 + 8) + ' l22 22" stroke="#2f9e44" stroke-width="5" stroke-linecap="round"/>' +
          '<text x="260" y="' + (y0 + h + 22) + '" text-anchor="middle" font-size="13" ' + T + '>B = ' + fm(o.B, 0) + '  H = ' + fm(o.H, 0) + ' (đo theo tim thanh đai)</text>' +
          '<text x="' + (x0 + 62) + '" y="' + (y0 + 28) + '" font-size="13" ' + T + '>móc 135°, hook ' + st.hl + '</text>';
      }
      root.innerHTML = '<svg viewBox="0 0 520 250" style="width:100%;max-width:560px;height:auto;display:block;margin:auto" role="img" aria-label="Hình dạng thanh thép">' + s + '</svg>';
      out('kgm', fm(o.kgm, 3) + ' kg/m'); out('r', fm(o.r, 1) + ' mm'); out('L', fm(o.L, 0) + ' mm'); out('Lt', fm(o.Ltot, 2) + ' m (' + st.n + ' thanh)');
      out('kg1', fm(o.kg1, 3) + ' kg'); out('kg', fm(o.kgTot, 2) + ' kg'); out('ck', o.okBend ? 'Đạt (Db = ' + st.Db + ' > Ø = ' + st.d + ')' : 'Sai: Db phải lớn hơn Ø');
    }
    draw();
    el.__debug = function () { return { st: st, o: calc(st) }; };
  });
})();
