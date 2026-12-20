/* ch02 bài 2: đếm bậc siêu tĩnh và nhận biết hệ biến hình — dầm 8 m với ba vị trí gối A, B, C và hai vị trí khớp nối D, E */
(function () {
  'use strict';
  GeoWidget.register('ch02_bac_sieu_tinh', function (ui, el) {
    var fmt = GeoWidget.fmt;
    var X = [0, 2, 4, 6, 8];               // A, D, B, E, C
    var SUPS = [['none', 'không có'], ['roller', 'gối di động (đỡ đứng)'], ['rollerX', 'gối di động (đỡ ngang)'], ['pin', 'gối cố định'], ['guide', 'ngàm trượt (đứng tự do)'], ['fixed', 'ngàm']];
    var RCOUNT = { none: 0, roller: 1, rollerX: 1, pin: 2, guide: 2, fixed: 3 };
    var PRE = {
      p1: ['Dầm đơn giản nhịp 8 m', 'pin', 'none', 'roller', 'none'],
      p2: ['Dầm liên tục hai nhịp', 'pin', 'roller', 'roller', 'none'],
      p8: ['Dầm hai nhịp có khớp E (dầm ghép)', 'pin', 'roller', 'roller', 'E'],
      p3: ['Công xôn đỡ dầm treo (khớp E)', 'fixed', 'none', 'roller', 'E'],
      p7: ['Dầm hai đầu ngàm', 'fixed', 'none', 'fixed', 'none'],
      p4: ['Ba gối di động đỡ đứng', 'roller', 'roller', 'roller', 'none'],
      p5: ['Gối cố định A, gối đỡ ngang tại C', 'pin', 'none', 'rollerX', 'none'],
      p6: ['Hai khớp D, E trên dầm ba gối', 'pin', 'roller', 'roller', 'DE']
    };
    var D = { pre: 'p1', A: 'pin', B: 'none', C: 'roller', hinge: 'none', w: 10, diag: 'M' };
    var st = Object.assign({}, D);
    var sPre = ui.select({ label: 'Chọn nhanh một sơ đồ', value: st.pre, options: Object.keys(PRE).map(function (k) { return [k, PRE[k][0]]; }), onChange: function (v) { applyPre(v); redraw(); } });
    var sA = ui.select({ label: 'Liên kết tại A (x = 0)', value: st.A, options: SUPS, onChange: function (v) { st.A = v; redraw(); } });
    var sB = ui.select({ label: 'Liên kết tại B (x = 4 m)', value: st.B, options: SUPS, onChange: function (v) { st.B = v; redraw(); } });
    var sC = ui.select({ label: 'Liên kết tại C (x = 8 m)', value: st.C, options: SUPS, onChange: function (v) { st.C = v; redraw(); } });
    var sH = ui.select({ label: 'Khớp nối trên dầm', value: st.hinge, options: [['none', 'không có'], ['D', 'tại D (x = 2 m)'], ['E', 'tại E (x = 6 m)'], ['DE', 'tại D và E']], onChange: function (v) { st.hinge = v; redraw(); } });
    var sD = ui.select({ label: 'Hiển thị', value: st.diag, options: [['M', 'Mômen uốn M'], ['V', 'Lực cắt V'], ['none', 'Chỉ sơ đồ và phản lực']], onChange: function (v) { st.diag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); applyPre('p1'); sD.value = st.diag; redraw(); }, 'btn secondary');
    var out = ui.readout([['r', 'Số thành phần phản lực r'], ['c', 'Số phương trình 3 + c (c: số khớp nối)'], ['n', 'r − (3 + c)'], ['v', 'Kết luận'], ['why', 'Giải thích']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.6, 2.6, 9.6, -2.8], axis: false, grid: false, ratio: 0.5, maxH: 380,
      hint: 'Dầm chịu tải đều 10 kN/m · Chấm rỗng trên dầm: khớp nối · Mũi tên xanh lá: phản lực', aria: 'Dầm với các liên kết chọn được, phân loại tĩnh định, siêu tĩnh, biến hình' });
    function applyPre(k) {
      var p = PRE[k]; st.pre = k; st.A = p[1]; st.B = p[2]; st.C = p[3]; st.hinge = p[4];
      sPre.value = k; sA.value = st.A; sB.value = st.B; sC.value = st.C; sH.value = st.hinge;
    }
    function model() {
      var nodes = X.map(function (x) { return [x, 0]; }), hD = st.hinge.indexOf('D') >= 0, hE = st.hinge.indexOf('E') >= 0;
      var members = [{ i: 0, j: 1, hinge: [false, hD] }, { i: 1, j: 2 }, { i: 2, j: 3, hinge: [false, hE] }, { i: 3, j: 4 }];
      var sup = [], at = { A: 0, B: 2, C: 4 };
      ['A', 'B', 'C'].forEach(function (k) {
        var t = st[k]; if (t === 'none') return;
        var s = { n: at[k], type: t };
        if (t === 'fixed') s.dir = k === 'A' ? [-1, 0] : k === 'C' ? [1, 0] : [0, -1];
        if (t === 'guide') { s.type = 'guide'; s.dir = k === 'C' ? [1, 0] : [-1, 0]; }
        if (t === 'rollerX') s.side = k === 'C' ? 1 : -1;
        sup.push(s);
      });
      var loads = [0, 1, 2, 3].map(function (m) { return { t: 'wg', m: m, w: st.w, label: m ? '' : '10 kN/m' }; });
      return { nodes: nodes, members: members, supports: sup, loads: loads, EI: 2e4, EA: 1e7 };
    }
    var cur = null;
    function draw(board, C) {
      var M = GeoWidget.mech(board, C);
      GeoWidget.drawFrame(board, C, cur.m, cur.r.ok ? cur.r : null, { size: 0.32, diagram: cur.r.ok ? st.diag : 'none', scale: 1.0, showReactions: cur.r.ok,
        labels: ['A', 'D', 'B', 'E', 'C'], labelOff: [[-1.3, 1.1], [-0.9, -0.9], [-1.7, -0.7], [-0.9, -0.9], [1.1, 1.6]] });
      if (!cur.r.ok) M.text([4, -1.9], 'Hệ biến hình: không cân bằng được với tải bất kỳ', { color: C.red, size: 15 });
    }
    function redraw() {
      var m = model(), r = GeoWidget.Frame.solve(m);
      cur = { m: m, r: r };
      var rr = RCOUNT[st.A] + RCOUNT[st.B] + RCOUNT[st.C], c = st.hinge === 'none' ? 0 : st.hinge.length, n = rr - (3 + c);
      out('r', String(rr)); out('c', String(3 + c)); out('n', String(n));
      if (!r.ok) {
        out('v', 'biến hình');
        out('why', n < 0 ? 'thiếu liên kết: số ẩn ít hơn số phương trình' : 'đủ số liên kết nhưng bố trí không hợp lý: các phản lực song song hoặc đồng quy, hoặc một phần dầm không được giữ đủ');
      } else if (n === 0) { out('v', 'tĩnh định'); out('why', 'đủ và vừa đủ liên kết, bố trí hợp lý: giải được bằng các phương trình cân bằng'); }
      else { out('v', 'siêu tĩnh bậc ' + n); out('why', 'thừa ' + n + ' liên kết; phản lực phụ thuộc độ cứng EI (ở đây EI = 20 000 kN·m²)'); }
      if (B) B.build(draw);
    }
    applyPre('p1'); redraw();
    el.__debug = function () { return { st: st, ok: cur.r.ok }; };
  });
})();
