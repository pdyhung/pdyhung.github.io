/* oop-widgets.js — các minh họa riêng của sách OOP (chạy không cần mạng). */
(function () {
  'use strict';
  var COL = ['#1f6feb', '#c2410c', '#15803d', '#9333ea', '#be185d', '#0e7490'];
  function h(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function num(v, d) { return (+v.toFixed(d == null ? 2 : d)).toString().replace('.', ','); }
  function lab(ui) { var r = h('div', 'lab'); ui.stage.appendChild(r); return r; }
  function text(ui, label, value, on) {
    var b = h('div', 'ctl ctl-inline'), l = h('label', null, label), i = h('input', 'num'); i.type = 'text'; i.value = value; i.style.textAlign = 'left'; i.style.width = '130px'; i.maxLength = 14;
    i.id = 'w' + Math.random().toString(36).slice(2); l.htmlFor = i.id; i.addEventListener('input', function () { on(i.value.replace(/["\\]/g, '')); }); b.appendChild(l); b.appendChild(i); ui.side.appendChild(b); return i;
  }
  function logger(root, max) {
    var L = h('div', 'lab-log'); L.setAttribute('aria-live', 'polite'); root.appendChild(L);
    return { add: function (s, c) { L.appendChild(h('div', c || '', s)); while (L.children.length > (max || 6)) L.firstChild.remove(); }, clear: function () { L.textContent = ''; } };
  }

  /* ---- 1. Từ lớp tạo ra nhiều đối tượng ---- */
  GeoWidget.register('khuon', function (ui) {
    var r = lab(ui), st = { ten: 'Mực', tuoi: 2 }, list = [], pre = h('pre'), grid = h('div', 'lab-objs');
    r.appendChild(pre); r.appendChild(grid); var log = logger(r, 4);
    text(ui, 'ten', st.ten, function (v) { st.ten = v; code(); });
    ui.slider({ label: 'tuoi', min: 0, max: 15, step: 1, value: 2, onInput: function (v) { st.tuoi = v; code(); } });
    var row = ui.row('Dùng khuôn'); ui.button(row, 'Tạo đối tượng', function () { if (list.length < 6) { list.push({ ten: st.ten, tuoi: st.tuoi }); draw(); } else log.add('Đủ 6 chú chó rồi, hãy bấm “Làm lại”.', 'bad'); });
    ui.button(row, 'Làm lại', function () { list = []; log.clear(); draw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Số lớp'], ['o', 'Số đối tượng']]);
    function code() {
      pre.textContent = 'class Cho:\n    def __init__(self, ten, tuoi):\n        self.ten = ten\n        self.tuoi = tuoi\n\n' +
        list.map(function (o, i) { return 'cho' + (i + 1) + ' = Cho("' + o.ten + '", ' + o.tuoi + ')'; }).join('\n') + (list.length ? '\n' : '') + '# sắp tạo: Cho("' + st.ten + '", ' + st.tuoi + ')';
    }
    function draw() {
      code(); grid.textContent = ''; out('n', '1 (Cho)'); out('o', String(list.length));
      list.forEach(function (o, i) {
        var c = h('div', 'lab-card'); c.style.setProperty('--oc', COL[i]); c.appendChild(h('b', null, '🐕 cho' + (i + 1)));
        c.appendChild(h('div', null, 'ten = "' + o.ten + '"')); c.appendChild(h('div', null, 'tuoi = ' + o.tuoi));
        var b = h('div', 'ctl-row'); c.appendChild(b);
        ui.button(b, 'sua()', function () { log.add('cho' + (i + 1) + '.sua()  →  ' + o.ten + ': Gâu gâu!', 'ok'); }, 'chip');
        ui.button(b, 'them_tuoi()', function () { o.tuoi++; log.add('cho' + (i + 1) + '.them_tuoi()  →  chỉ ' + o.ten + ' thêm tuổi', 'ok'); c.children[2].textContent = 'tuoi = ' + o.tuoi; }, 'chip');
        grid.appendChild(c);
      });
    }
    list = [{ ten: 'Vàng', tuoi: 3 }, { ten: 'Đốm', tuoi: 5 }]; draw();
  });

  /* ---- 2. Thuộc tính lớp và thuộc tính đối tượng ---- */
  GeoWidget.register('thuoc_tinh_lop', function (ui) {
    var r = lab(ui), cls = h('div', 'lab-card'), grid = h('div', 'lab-objs'), C = 4, own = [null, null, null], N = ['xe1', 'xe2', 'xe3'];
    cls.style.setProperty('--oc', '#5d6670'); cls.style.marginBottom = '12px'; r.appendChild(cls); r.appendChild(grid); var log = logger(r, 4);
    var a = ui.row('Sửa ở lớp'); [4, 6].forEach(function (v) { ui.button(a, 'Xe.so_banh = ' + v, function () { C = v; log.add('Xe.so_banh = ' + v + ' → mọi xe chưa có so_banh riêng đều thấy ' + v, 'ok'); draw(); }, 'chip'); });
    var b = ui.row('Sửa ở đối tượng'); ui.button(b, 'xe1.so_banh = 3', function () { own[0] = 3; log.add('xe1.so_banh = 3 → tạo thuộc tính RIÊNG cho xe1', 'ok'); draw(); }, 'chip');
    ui.button(b, 'del xe1.so_banh', function () { if (own[0] === null) log.add('AttributeError: xe1 không có so_banh riêng để xóa', 'bad'); else { own[0] = null; log.add('Xóa phần riêng → xe1 lại nhìn lên lớp', 'ok'); } draw(); }, 'chip');
    var out = ui.readout(N.map(function (n) { return [n, n + '.so_banh']; }));
    function draw() {
      cls.textContent = ''; cls.appendChild(h('b', null, 'lớp Xe')); cls.appendChild(h('div', null, 'so_banh = ' + C)); grid.textContent = '';
      N.forEach(function (n, i) {
        var c = h('div', 'lab-card'); c.style.setProperty('--oc', COL[i]); c.appendChild(h('b', null, '🚗 ' + n));
        c.appendChild(h('div', null, own[i] === null ? '(không có so_banh riêng)' : 'so_banh = ' + own[i])); c.appendChild(h('div', 'ctl-note', own[i] === null ? '↑ hỏi lớp Xe' : 'dùng của mình, che mất của lớp'));
        grid.appendChild(c); out(n, String(own[i] === null ? C : own[i]));
      });
    }
    draw();
  });

  /* ---- 3. Đóng gói: tài khoản có và không có người gác cửa ---- */
  GeoWidget.register('dong_goi', function (ui) {
    var r = lab(ui), pre = h('pre'), card = h('div', 'lab-card'), sd = 500, x = 200, safe = false; r.appendChild(pre); r.appendChild(card); var log = logger(r, 5);
    ui.checkbox(' Dùng @property để kiểm tra', false, function (v) { safe = v; sd = Math.max(sd, 0); draw(); log.add(v ? 'Đã đặt người gác cửa ở so_du.' : 'Bỏ kiểm tra: ai cũng gán được mọi giá trị.', v ? 'ok' : 'bad'); });
    ui.slider({ label: 'Giá trị x', min: -1000, max: 1000, step: 50, value: x, onInput: function (v) { x = v; draw(); } });
    var row = ui.row('Thao tác'); ui.button(row, 'tk.so_du = x', function () {
      if (safe && x < 0) log.add('ValueError: Số dư không được âm. Số dư vẫn là ' + sd, 'bad');
      else { sd = x; log.add('tk.so_du = ' + x + (x < 0 ? '  → số dư âm mà không ai báo!' : ''), x < 0 ? 'bad' : 'ok'); } draw();
    });
    ui.button(row, 'Làm lại', function () { sd = 500; log.clear(); draw(); }, 'btn secondary');
    function draw() {
      pre.textContent = safe ? 'class TaiKhoan:\n    @property\n    def so_du(self):\n        return self._so_du\n\n    @so_du.setter\n    def so_du(self, x):\n        if x < 0:\n            raise ValueError("Số dư không được âm")\n        self._so_du = x\n\ntk.so_du = ' + x
        : 'class TaiKhoan:\n    def __init__(self, so_du):\n        self.so_du = so_du\n\ntk.so_du = ' + x;
      card.textContent = ''; card.style.setProperty('--oc', sd < 0 ? '#cf222e' : '#15803d'); card.appendChild(h('b', null, (safe ? '🔒' : '🔓') + ' tk')); card.appendChild(h('div', null, 'số dư = ' + sd + ' nghìn đồng' + (sd < 0 ? '  ⚠ vô lí' : '')));
    }
    draw();
  });

  /* ---- 4. Tra phương thức theo cây kế thừa ---- */
  var TREES = {
    thu: { name: 'Động vật (kế thừa đơn)', cls: { DongVat: { at: [320, 60], has: ['an', 'keu', 'ngu'], up: [] }, Cho: { at: [170, 170], has: ['keu', 'giu_nha'], up: ['DongVat'] }, Meo: { at: [470, 170], has: ['keu'], up: ['DongVat'] }, ChoCon: { at: [170, 280], has: ['choi'], up: ['Cho'] } },
      mro: { ChoCon: ['ChoCon', 'Cho', 'DongVat'], Cho: ['Cho', 'DongVat'], Meo: ['Meo', 'DongVat'], DongVat: ['DongVat'] }, m: ['an', 'keu', 'ngu', 'giu_nha', 'choi', 'bay'] },
    kim: { name: 'Vịt (đa kế thừa, hình thoi)', cls: { DongVat: { at: [320, 60], has: ['mo_ta', 'an'], up: [] }, BietBay: { at: [170, 170], has: ['mo_ta', 'bay'], up: ['DongVat'] }, BietBoi: { at: [470, 170], has: ['mo_ta', 'boi'], up: ['DongVat'] }, Vit: { at: [320, 280], has: ['keu'], up: ['BietBay', 'BietBoi'] } },
      mro: { Vit: ['Vit', 'BietBay', 'BietBoi', 'DongVat'], BietBay: ['BietBay', 'DongVat'], BietBoi: ['BietBoi', 'DongVat'], DongVat: ['DongVat'] }, m: ['mo_ta', 'keu', 'bay', 'boi', 'an'] }
  };
  GeoWidget.register('tra_cuu', function (ui, el) {
    var key = el.getAttribute('data-title').indexOf('Vịt') >= 0 ? 'kim' : 'thu', T = TREES[key], names = Object.keys(T.cls), c = names[3], m = T.m[0], NS = 'http://www.w3.org/2000/svg';
    var sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', '0 0 640 335'); sv.setAttribute('width', '100%'); sv.setAttribute('role', 'img'); sv.setAttribute('aria-label', 'Cây kế thừa và đường tra phương thức'); ui.stage.appendChild(sv);
    ui.select({ label: 'Đối tượng thuộc lớp', options: names.map(function (n) { return [n, n]; }), value: c, onChange: function (v) { c = v; draw(); } });
    ui.select({ label: 'Gọi phương thức', options: T.m.map(function (n) { return [n, n + '()']; }), value: m, onChange: function (v) { m = v; draw(); } });
    var out = ui.readout([['o', 'Thứ tự tra'], ['r', 'Kết quả']]);
    function mk(t, a, x) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (x) e.textContent = x; sv.appendChild(e); return e; }
    function draw() {
      sv.textContent = ''; var order = T.mro[c], hit = -1; order.some(function (n, i) { if (T.cls[n].has.indexOf(m) >= 0) { hit = i; return true; } return false; });
      names.forEach(function (n) { T.cls[n].up.forEach(function (u) { var a = T.cls[n].at, b = T.cls[u].at; mk('line', { x1: a[0], y1: a[1] - 32, x2: b[0], y2: b[1] + 32, stroke: 'var(--muted)', 'stroke-width': 1.8 }); }); });
      names.forEach(function (n) {
        var q = T.cls[n], i = order.indexOf(n), used = i >= 0 && (hit < 0 || i <= hit), ok = i === hit && hit >= 0, col = ok ? 'var(--ok)' : used ? 'var(--warn)' : 'var(--border)';
        mk('rect', { x: q.at[0] - 95, y: q.at[1] - 32, width: 190, height: 64, rx: 9, fill: 'var(--surface)', stroke: col, 'stroke-width': used ? 3 : 1.5 });
        mk('text', { x: q.at[0], y: q.at[1] - 8, 'text-anchor': 'middle', fill: 'var(--text)', 'font-weight': 700, 'font-size': 16 }, n);
        mk('text', { x: q.at[0], y: q.at[1] + 16, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': 13.5 }, q.has.map(function (s) { return s + '()'; }).join('  '));
        if (used) { mk('circle', { cx: q.at[0] - 95, cy: q.at[1] - 32, r: 13, fill: col }); mk('text', { x: q.at[0] - 95, y: q.at[1] - 27, 'text-anchor': 'middle', fill: 'var(--surface)', 'font-weight': 700, 'font-size': 14 }, String(i + 1)); }
      });
      out('o', order.join(' → ') + ' → object'); out('r', hit < 0 ? 'AttributeError: không lớp nào có ' + m + '()' : 'chạy ' + order[hit] + '.' + m + '()');
    }
    draw();
  });

  /* ---- 5. Đa hình: một lời gọi, nhiều cách trả lời ---- */
  GeoWidget.register('da_hinh', function (ui) {
    var r = lab(ui), pre = h('pre', null, 'tong = 0\nfor hinh in danh_sach:\n    tong += hinh.dien_tich()   # không hỏi "bạn là hình gì?"'), grid = h('div', 'lab-objs'), k = 3, list = ['tron', 'vuong', 'tam'], cur = -1, tong = 0, timer = 0; r.appendChild(pre); r.appendChild(grid); var log = logger(r, 6);
    var K = { tron: ['HinhTron', '⚪', 'π·r²', function () { return Math.PI * k * k; }], vuong: ['HinhVuong', '🟦', 'a²', function () { return k * k; }], tam: ['TamGiacDeu', '🔺', 'a²·√3/4', function () { return k * k * Math.sqrt(3) / 4; }] };
    ui.slider({ label: 'Kích thước (r hoặc a)', min: 1, max: 10, step: 0.5, decimals: 1, value: k, unit: 'cm', onInput: function (v) { k = v; reset(); } });
    var row = ui.row('Thêm vào danh_sach'); Object.keys(K).forEach(function (t) { ui.button(row, K[t][0], function () { if (list.length < 8) list.push(t); reset(); }, 'chip'); });
    var r2 = ui.row(); ui.button(r2, 'Chạy vòng lặp', function () { reset(); timer = setInterval(step, 800); step(); }); ui.button(r2, 'Bỏ hình cuối', function () { list.pop(); reset(); }, 'btn secondary');
    var out = ui.readout([['t', 'tong (cm²)']]);
    function reset() { clearInterval(timer); cur = -1; tong = 0; log.clear(); draw(); }
    function step() { cur++; if (cur >= list.length) { clearInterval(timer); cur = -1; draw(); return; } var q = K[list[cur]], v = q[3](); tong += v; log.add(q[0] + '.dien_tich()  →  ' + q[2] + ' = ' + num(v), 'ok'); draw(); }
    function draw() {
      grid.textContent = ''; list.forEach(function (t, i) { var c = h('div', 'lab-card' + (i === cur ? ' hit' : cur >= 0 ? ' dim' : '')); c.style.setProperty('--oc', COL[Object.keys(K).indexOf(t)]); c.appendChild(h('b', null, K[t][1] + ' ' + K[t][0])); c.appendChild(h('div', null, 'dien_tich(): ' + K[t][2])); grid.appendChild(c); });
      if (!list.length) grid.appendChild(h('div', 'ctl-note', 'danh_sach đang rỗng')); out('t', num(tong));
    }
    draw();
  });

  /* ---- 6. Kết hợp: dầm lắp từ tiết diện và vật liệu ---- */
  GeoWidget.register('lap_rap', function (ui) {
    var r = lab(ui), pre = h('pre'), grid = h('div', 'lab-objs'), s = 'cn', v = 'thep', L = 4, P = 10; r.appendChild(pre); r.appendChild(grid);
    var TD = { cn: ['ChuNhat(100, 200)', 100 * Math.pow(200, 3) / 12], tron: ['Tron(200)', Math.PI * Math.pow(200, 4) / 64], hop: ['HopRong(100, 200, 8)', (100 * Math.pow(200, 3) - 84 * Math.pow(184, 3)) / 12] };
    var VL = { thep: ['VatLieu("Thép", 200000)', 200000], nhom: ['VatLieu("Nhôm", 70000)', 70000], go: ['VatLieu("Gỗ", 10000)', 10000] };
    ui.select({ label: 'Lắp tiết diện', options: [['cn', 'Chữ nhật 100×200'], ['tron', 'Tròn D200'], ['hop', 'Hộp rỗng 100×200×8']], value: s, onChange: function (x) { s = x; draw(); } });
    ui.select({ label: 'Lắp vật liệu', options: [['thep', 'Thép'], ['nhom', 'Nhôm'], ['go', 'Gỗ']], value: v, onChange: function (x) { v = x; draw(); } });
    ui.slider({ label: 'Nhịp L', min: 2, max: 8, step: 0.5, decimals: 1, value: L, unit: 'm', onInput: function (x) { L = x; draw(); } });
    ui.slider({ label: 'Lực giữa nhịp P', min: 1, max: 50, step: 1, value: P, unit: 'kN', onInput: function (x) { P = x; draw(); } });
    var out = ui.readout([['i', 'I (10⁶ mm⁴)'], ['y', 'Độ võng (mm)']]);
    function card(t, l, c) { var e = h('div', 'lab-card'); e.style.setProperty('--oc', c); e.appendChild(h('b', null, t)); l.forEach(function (x) { e.appendChild(h('div', null, x)); }); grid.appendChild(e); }
    function draw() {
      var I = TD[s][1], E = VL[v][1], y = P * 1000 * Math.pow(L * 1000, 3) / (48 * E * I);
      pre.textContent = 'dam = Dam(nhip=' + L * 1000 + ',\n          tiet_dien=' + TD[s][0] + ',\n          vat_lieu=' + VL[v][0] + ')\nprint(dam.do_vong(' + P * 1000 + '))'; grid.textContent = '';
      card('🧩 tiet_dien', [TD[s][0].split('(')[0], 'mo_men_quan_tinh()'], COL[0]); card('🧱 vat_lieu', [VL[v][0].split('"')[1], 'E = ' + E + ' MPa'], COL[1]); card('🏗 dam', ['có tiet_dien, có vat_lieu', 'do_vong(P) = PL³/48EI'], COL[2]);
      out('i', num(I / 1e6)); out('y', num(y));
    }
    draw();
  });
})();
