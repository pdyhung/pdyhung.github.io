/* web-widgets.js — Minh họa động của sách Lập trình web cơ bản (chạy trong khung widget-core.js). */
(function () {
  'use strict';
  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function lab(ui) { return ui.stage.appendChild(h('div', 'lab')); }
  function vn(x, d) { return (+x.toFixed(d == null ? 2 : d)).toString().replace('.', ','); }
  function field(box, label, tag, value, on) {
    var l = h('label', 'lab-lab', label), e = h(tag); e.value = value; if (tag === 'input') e.type = 'text'; e.spellcheck = false; e.setAttribute('aria-label', label); l.style.display = 'block';
    box.appendChild(l); box.appendChild(e); e.addEventListener('input', on); return e;
  }

  /* ---- HTML → cây phần tử ---- */
  GeoWidget.register('cay_the', function (ui) {
    var L = lab(ui), S = {
      dung: '<h1>Món ngon</h1>\n<ul>\n  <li>Phở <b>bò</b></li>\n  <li>Bún chả</li>\n</ul>',
      thieu: '<ul>\n  <li>Phở\n  <li>Bún chả\n</ul>\n<p>Đoạn một\n<p>Đoạn hai',
      long: '<p>Đoạn văn <ul><li>Danh sách trong p</li></ul> phần còn lại</p>',
      tudong: '<p/>Chữ này nằm ở đâu?',
      cheo: '<b>đậm <i>vừa đậm vừa nghiêng</b> chỉ nghiêng</i>' };
    var t = field(L, 'Mã HTML (sửa được)', 'textarea', S.dung, ve); t.rows = 6;
    L.appendChild(h('div', 'lab-lab', 'Trình duyệt hiểu thành')); var out = L.appendChild(h('div', 'cay'));
    ui.select({ label: 'Mẫu có sẵn', options: [['dung', 'Viết đúng'], ['thieu', 'Thiếu thẻ đóng'], ['long', 'Danh sách trong đoạn văn'], ['tudong', 'Viết <p/>'], ['cheo', 'Đóng thẻ chéo nhau']], value: 'dung', onChange: function (v) { t.value = S[v]; ve(); } });
    var rd = ui.readout([['n', 'Số phần tử'], ['d', 'Tầng sâu nhất']]);
    function ve() {
      var doc = new DOMParser().parseFromString(t.value, 'text/html'), n = 0, deep = 0; out.textContent = '';
      (function go(node, box, d) {
        [].forEach.call(node.childNodes, function (c) {
          if (c.nodeType === 3 && c.nodeValue.trim()) box.appendChild(h('div', 'cay-chu', '“' + c.nodeValue.trim().replace(/\s+/g, ' ') + '”'));
          if (c.nodeType !== 1) return; n++; deep = Math.max(deep, d);
          var b = box.appendChild(h('div', 'cay-nut')); b.appendChild(h('span', 'cay-the', c.tagName.toLowerCase())); if (c.childNodes.length) go(c, b.appendChild(h('div', 'cay-con')), d + 1);
        });
      })(doc.body, out, 1);
      rd('n', n); rd('d', deep);
    }
    ve();
  });

  /* ---- Pha màu ---- */
  GeoWidget.register('mau', function (ui) {
    var L = lab(ui), c = [31, 111, 235], box = L.appendChild(h('div', 'mau-o')), code = L.appendChild(h('pre')), sl;
    function ve() {
      var hex = '#' + c.map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''), lin = c.map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }), Y = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2], w = 1.05 / (Y + 0.05), b = (Y + 0.05) / 0.05;
      box.style.background = hex; box.textContent = ''; [['#ffffff', 'Chữ trắng', w], ['#000000', 'Chữ đen', b]].forEach(function (x) { var s = box.appendChild(h('span', null, x[1] + ' ' + vn(x[2], 1) + ' : 1' + (x[2] >= 4.5 ? ' ✔' : ' ✘ khó đọc'))); s.style.color = x[0]; });
      code.textContent = 'background: ' + hex + ';\nbackground: rgb(' + c.join(', ') + ');'; rd('h', hex);
    }
    sl = ['Đỏ (R)', 'Lục (G)', 'Lam (B)'].map(function (n, i) { return ui.slider({ label: n, min: 0, max: 255, step: 1, value: c[i], onInput: function (v) { c[i] = Math.round(v); ve(); } }); });
    var r = ui.row('Màu mẫu'); [['Trắng', [255, 255, 255]], ['Xám', [128, 128, 128]], ['Vàng', [255, 215, 0]], ['Hồng', [255, 105, 180]]].forEach(function (m) { ui.button(r, m[0], function () { c = m[1].slice(); sl.forEach(function (s, i) { s.set(c[i]); }); ve(); }); });
    var rd = ui.readout([['h', 'Mã hex']]); ve();
  });

  /* ---- Mô hình hộp ---- */
  GeoWidget.register('hop', function (ui) {
    var L = lab(ui), v = { w: 180, p: 20, b: 6, m: 20 }, bb = false, wrap = L.appendChild(h('div', 'hop-m')), mid = wrap.appendChild(h('div', 'hop-b')), inn = mid.appendChild(h('div', 'hop-n')), code = L.appendChild(h('pre'));
    function ve() {
      var ct = bb ? Math.max(0, v.w - 2 * v.p - 2 * v.b) : v.w, real = ct + 2 * v.p + 2 * v.b;
      wrap.style.padding = v.m + 'px'; mid.style.borderWidth = v.b + 'px'; mid.style.padding = v.p + 'px'; inn.style.width = ct + 'px'; inn.textContent = 'nội dung ' + ct + 'px';
      code.textContent = '.hop {\n' + (bb ? '  box-sizing: border-box;\n' : '') + '  width: ' + v.w + 'px;\n  padding: ' + v.p + 'px;\n  border: ' + v.b + 'px solid;\n  margin: ' + v.m + 'px;\n}';
      rd('r', real + ' px'); rd('t', (real + 2 * v.m) + ' px');
    }
    [['w', 'width', 100, 220], ['p', 'padding', 0, 40], ['b', 'border', 0, 20], ['m', 'margin', 0, 40]].forEach(function (x) { ui.slider({ label: x[1], min: x[2], max: x[3], step: 1, value: v[x[0]], unit: 'px', onInput: function (y) { v[x[0]] = Math.round(y); ve(); } }); });
    ui.checkbox('box-sizing: border-box', false, function (y) { bb = y; ve(); });
    var rd = ui.readout([['r', 'Bề rộng thật (tới viền)'], ['t', 'Chỗ chiếm trên trang']]); ve();
  });

  /* ---- Flexbox ---- */
  GeoWidget.register('flex', function (ui) {
    var L = lab(ui), st = { 'flex-direction': 'row', 'justify-content': 'flex-start', 'align-items': 'stretch', 'flex-wrap': 'nowrap' }, gap = 8, n = 4, box = L.appendChild(h('div', 'fx')), code = L.appendChild(h('pre'));
    function ve() {
      box.textContent = ''; for (var i = 0; i < n; i++) { var o = box.appendChild(h('div', 'fx-o fx-' + i % 4, i + 1)); o.style.padding = [10, 22, 14, 30][i % 4] + 'px 16px'; }
      Object.keys(st).forEach(function (k) { box.style.setProperty(k, st[k]); }); box.style.gap = gap + 'px';
      code.textContent = '.hang {\n  display: flex;\n' + Object.keys(st).map(function (k) { return '  ' + k + ': ' + st[k] + ';\n'; }).join('') + '  gap: ' + gap + 'px;\n}';
    }
    var O = { 'flex-direction': ['row', 'row-reverse', 'column'], 'justify-content': ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'], 'align-items': ['stretch', 'flex-start', 'center', 'flex-end'], 'flex-wrap': ['nowrap', 'wrap'] };
    Object.keys(O).forEach(function (k) { ui.select({ label: k, options: O[k].map(function (x) { return [x, x]; }), value: st[k], onChange: function (x) { st[k] = x; ve(); } }); });
    ui.slider({ label: 'gap', min: 0, max: 40, step: 1, value: gap, unit: 'px', onInput: function (x) { gap = Math.round(x); ve(); } });
    ui.slider({ label: 'Số hộp', min: 1, max: 12, step: 1, value: n, onInput: function (x) { n = Math.round(x); ve(); } }); ve();
  });

  /* ---- Responsive ---- */
  GeoWidget.register('co_gian', function (ui) {
    var L = lab(ui), out = L.appendChild(h('div', 'cg')), f = out.appendChild(h('iframe')), W = 900; f.title = 'Trang mẫu co giãn'; f.setAttribute('sandbox', '');
    f.srcdoc = '<style>*{box-sizing:border-box}body{margin:0;font:18px system-ui,sans-serif;color:#223}header{background:#1f4e8c;color:#fff;padding:14px;display:flex;justify-content:space-between}nav{display:flex;gap:14px}.l{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:14px}.l div{background:#dfeafb;border-radius:8px;padding:34px 10px;text-align:center}@media(max-width:800px){.l{grid-template-columns:repeat(2,1fr)}.l div{background:#e2f5e6}}@media(max-width:480px){header{flex-direction:column;gap:8px}.l{grid-template-columns:1fr}.l div{background:#fdeedd;padding:18px}}</style><header><b>Sao Mai</b><nav><span>Trang chủ</span><span>Khóa học</span><span>Liên hệ</span></nav></header><div class="l"><div>Toán</div><div>Web</div><div>Python</div><div>Game</div></div>';
    function ve() {
      var k = Math.min(1, (out.clientWidth || 500) / 900); f.style.width = W + 'px'; var H = W > 800 ? 190 : W > 480 ? 290 : 420; f.style.height = H + 'px'; f.style.transform = 'scale(' + k + ')'; out.style.height = H * k + 'px';
      rd('m', W > 800 ? 'trên 800px: 4 cột' : W > 480 ? 'tới 800px: 2 cột' : 'tới 480px: 1 cột');
    }
    var s = ui.slider({ label: 'Bề rộng màn hình', min: 320, max: 900, step: 1, value: W, unit: 'px', onInput: function (v) { W = Math.round(v); ve(); } });
    var r = ui.row('Thiết bị'); [['Điện thoại', 375], ['Máy tính bảng', 768], ['Máy tính', 900]].forEach(function (x) { ui.button(r, x[0], function () { W = x[1]; s.set(W); ve(); }); });
    var rd = ui.readout([['m', 'Quy tắc đang dùng']]); ve(); new ResizeObserver(function () { requestAnimationFrame(ve); }).observe(L);
  });

  /* ---- AND, OR ---- */
  GeoWidget.register('logic', function (ui) {
    var L = lab(ui), D = {
      va: ['tuoi >= 18 && tuoi <= 60', 'tuoi >= 18', 'tuoi <= 60', '&&', function (t) { return [t >= 18, t <= 60, t >= 18 && t <= 60]; }],
      hoac: ['tuoi < 6 || tuoi >= 60', 'tuoi < 6', 'tuoi >= 60', '||', function (t) { return [t < 6, t >= 60, t < 6 || t >= 60]; }],
      vo: ['tuoi < 18 && tuoi > 60', 'tuoi < 18', 'tuoi > 60', '&&', function (t) { return [t < 18, t > 60, t < 18 && t > 60]; }],
      luon: ['tuoi >= 18 || tuoi <= 60', 'tuoi >= 18', 'tuoi <= 60', '||', function (t) { return [t >= 18, t <= 60, t >= 18 || t <= 60]; }] }, k = 'va', t = 25;
    var code = L.appendChild(h('pre')), bar = L.appendChild(h('div', 'lg-truc')), nh = L.appendChild(h('div', 'lg-nhan')), tb = L.appendChild(h('div', 'lg-bang'));
    ['0', '20', '40', '60', '80'].forEach(function (x) { nh.appendChild(h('span', null, x)); });
    function ve() {
      var d = D[k], r = d[4](t); code.textContent = 'if (' + d[0] + ')'; bar.textContent = '';
      for (var i = 0; i <= 80; i++) bar.appendChild(h('i', (d[4](i)[2] ? 'co' : '') + (i === t ? ' nay' : '')));
      tb.textContent = ''; [[d[1], r[0]], [d[2], r[1]], [d[0], r[2]]].forEach(function (x, i) { var p = tb.appendChild(h('p')); p.appendChild(h('code', null, x[0])); p.appendChild(document.createTextNode('  →  ')); p.appendChild(h('span', x[1] ? 'lab-ok' : 'lab-bad', String(x[1]))); if (i === 2) p.className = 'lg-cuoi'; });
    }
    ui.select({ label: 'Điều kiện', options: Object.keys(D).map(function (x) { return [x, D[x][0]]; }), value: k, onChange: function (x) { k = x; ve(); } });
    ui.slider({ label: 'tuoi', min: 0, max: 80, step: 1, value: t, onInput: function (x) { t = Math.round(x); ve(); } }); ve();
  });

  /* ---- Vòng lặp ---- */
  GeoWidget.register('vong_lap', function (ui) {
    var L = lab(ui), a = 1, b = 5, s = 1, st, lines = L.appendChild(h('div', 'vl')), out, tb;
    L.appendChild(h('div', 'lab-lab', 'Nhật ký')); tb = L.appendChild(h('pre', 'vl-nk'));
    function reset() { st = { pc: 0, i: null, tong: null, log: [] }; ve(); }
    function step() {
      if (st.pc === 0) { st.tong = 0; st.pc = 1; }
      else if (st.pc === 1) { st.i = a; st.pc = 2; }
      else if (st.pc === 2) { var ok = st.i <= b; st.log.push('i = ' + st.i + ':  ' + st.i + ' <= ' + b + '  →  ' + ok); st.pc = ok ? 3 : 5; }
      else if (st.pc === 3) { st.tong += st.i; st.log.push('        tong = ' + st.tong); st.pc = 4; }
      else if (st.pc === 4) { st.i += s; st.pc = 2; }
      else if (st.pc === 5) { st.log.push('In ra: ' + st.tong); st.pc = 6; }
      ve();
    }
    function ve() {
      lines.textContent = ''; var P = function () { return lines.appendChild(h('div')); }, seg = function (p, t, n) { p.appendChild(h('span', st.pc === n ? 'nay' : '', t)); };
      seg(P(), 'let tong = 0;', 0); var p = P(); seg(p, 'for (', -1); seg(p, 'let i = ' + a + ';', 1); seg(p, ' ', -1); seg(p, 'i <= ' + b + ';', 2); seg(p, ' ', -1); seg(p, s === 1 ? 'i++' : 'i += ' + s, 4); seg(p, ') {', -1);
      seg(P(), '  tong += i;', 3); seg(P(), '}', -1); seg(P(), 'console.log(tong);', 5);
      tb.textContent = st.log.join('\n') || '(chưa chạy)'; tb.scrollTop = 1e6; rd('i', st.i === null ? '–' : st.pc >= 5 ? st.i + ' (đã thoát)' : st.i); rd('t', st.tong === null ? '–' : st.tong); nb.disabled = st.pc === 6;
    }
    [['Bắt đầu', 1, 5, 1, function (v) { a = v; }], ['Kết thúc', 1, 12, 5, function (v) { b = v; }], ['Bước nhảy', 1, 4, 1, function (v) { s = v; }]].forEach(function (x) { ui.slider({ label: x[0], min: x[1], max: x[2], step: 1, value: x[3], onInput: function (v) { x[4](Math.round(v)); reset(); } }); });
    var r = ui.row(), nb = ui.button(r, 'Bước tiếp ▸', step); ui.button(r, 'Chạy hết', function () { var g = 0; while (st.pc !== 6 && g++ < 200) step(); }); ui.button(r, 'Làm lại', function () { reset(); });
    var rd = ui.readout([['i', 'i'], ['t', 'tong']]); reset();
  });

  /* ---- Regex ---- */
  GeoWidget.register('regex', function (ui) {
    var L = lab(ui), S = {
      sdt: ['^(0|\\+84)\\d{9}$', '0912345678\n+84912345678\n84912345678\n09123\n0912 345 678'], ten: ['^[\\p{L} ]{2,40}$', 'Nguyễn Thị Ánh\nAn\nA\nAn 2\nO’Neil'],
      email: ['^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$', 'an@mail.vn\nan@mail\nan mail.vn\na.b@c.edu.vn'], neo: ['\\d{4}', '2026\nnăm 2026\nabc12345\n12 34'], lop: ['^1[0-2][A-Z]$', '10A\n12C\n13A\n10a\n10AB'] };
    var p = field(L, 'Mẫu (không cần hai dấu /)', 'input', S.sdt[0], ve), t = field(L, 'Chuỗi thử, mỗi dòng một chuỗi', 'textarea', S.sdt[1], ve); t.rows = 5;
    L.appendChild(h('div', 'lab-lab', 'Kết quả')); var out = L.appendChild(h('div', 'rx'));
    ui.select({ label: 'Mẫu có sẵn', options: [['sdt', 'Số điện thoại'], ['ten', 'Họ tên tiếng Việt'], ['email', 'Email'], ['neo', 'Thiếu neo ^ $'], ['lop', 'Tên lớp']], value: 'sdt', onChange: function (v) { p.value = S[v][0]; t.value = S[v][1]; ve(); } });
    var rd = ui.readout([['n', 'Số dòng khớp']]);
    function ve() {
      out.textContent = ''; var re; try { re = new RegExp(p.value, 'u'); } catch (e) { out.appendChild(h('p', 'lab-bad', 'Mẫu sai: ' + e.message)); rd('n', '–'); return; }
      var n = 0, ds = t.value.split('\n').filter(function (x) { return x !== ''; });
      ds.forEach(function (x) { var m = re.exec(x), d = out.appendChild(h('div', m ? 'co' : 'khong')); d.appendChild(h('b', null, m ? '✔ ' : '✘ ')); if (!m) { d.appendChild(document.createTextNode(x)); return; } n++; d.appendChild(document.createTextNode(x.slice(0, m.index))); d.appendChild(h('mark', null, m[0])); d.appendChild(document.createTextNode(x.slice(m.index + m[0].length))); });
      rd('n', n + ' / ' + ds.length);
    }
    ve();
  });

  /* ---- SQL injection ---- */
  GeoWidget.register('tiem_ma', function (ui) {
    var L = lab(ui), DB = ['Lê An', 'Trần Bình', 'Phạm Chi', "Ánh O'Neil"], t = field(L, 'Người dùng gõ vào ô “Tên”', 'input', 'Lê An', ve);
    var A = khoi('Cách 1: nối chuỗi'), B = khoi('Cách 2: prepare + bind_param');
    function khoi(x) { L.appendChild(h('div', 'lab-lab', x)); return { c: L.appendChild(h('pre')), k: L.appendChild(h('p')) }; }
    ui.select({ label: 'Dữ liệu mẫu', options: [['Lê An', 'Tên bình thường'], ["Ánh O'Neil", 'Tên có dấu nháy'], ["' OR '1'='1", 'Kẻ xấu: lộ cả bảng'], ['Không Có', 'Tên không tồn tại']], value: 'Lê An', onChange: function (v) { t.value = v; ve(); } });
    function ve() {
      var v = t.value, q = "SELECT * FROM hoc_sinh WHERE ho_ten = '", n = DB.filter(function (x) { return x === v; }).length;
      A.c.textContent = ''; A.c.appendChild(document.createTextNode(q)); A.c.appendChild(h('mark', null, v)); A.c.appendChild(document.createTextNode("'"));
      B.c.textContent = "Lệnh:    SELECT * FROM hoc_sinh WHERE ho_ten = ?\nDữ liệu: " + JSON.stringify(v);
      B.k.className = 'lab-ok'; B.k.textContent = 'Tìm đúng chuỗi ký tự đó: ' + n + ' dòng.';
      var nh = (v.match(/'/g) || []).length;
      if (!nh) { A.k.className = 'lab-ok'; A.k.textContent = 'Chạy bình thường: ' + n + ' dòng.'; }
      else if (/^[^']*'\s*or\s*'([^']*)'\s*=\s*'\1$/i.test(v)) { A.k.className = 'lab-bad'; A.k.textContent = "Điều kiện thành: ho_ten = '…' OR đúng. Trả về cả " + DB.length + ' dòng!'; }
      else if (nh % 2) { A.k.className = 'lab-bad'; A.k.textContent = 'Lỗi cú pháp SQL: dấu nháy trong tên đã kết thúc chuỗi quá sớm.'; }
      else { A.k.className = 'lab-bad'; A.k.textContent = 'Dấu nháy của người dùng đã làm đổi cấu trúc câu lệnh.'; }
    }
    ve();
  });
})();
