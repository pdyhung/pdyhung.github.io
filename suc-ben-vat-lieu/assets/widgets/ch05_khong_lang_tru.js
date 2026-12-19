(function () {
  'use strict';
  /* Công xôn chống uốn đều dài 2 m, gỗ σcp = 12 MPa: chiều cao h(x) hoặc bề rộng b(x) thay đổi */
  GeoWidget.register('ch05_khong_lang_tru', function (ui, el) {
    var L = 2000, sc = 12;
    var D = { load: 'P', mode: 'h', P: 8, w: 4, b: 100, h: 200 };
    var st = Object.assign({}, D);
    var s0 = ui.select({ label: 'Tải trọng', value: st.load, options: [['P', 'Lực tập trung ở đầu tự do'], ['w', 'Tải phân bố đều trên toàn dầm']], onChange: function (v) { st.load = v; redraw(); } });
    var s1 = ui.select({ label: 'Kiểu thay đổi tiết diện', value: st.mode, options: [['h', 'Bề rộng b không đổi, chiều cao thay đổi'], ['b', 'Chiều cao h không đổi, bề rộng thay đổi']], onChange: function (v) { st.mode = v; redraw(); } });
    var sP = ui.slider({ label: 'Lực P (khi chọn lực tập trung)', min: 1, max: 20, step: 0.5, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sw = ui.slider({ label: 'Tải w (khi chọn tải đều)', min: 1, max: 10, step: 0.5, value: st.w, decimals: 1, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var sb = ui.slider({ label: 'Kích thước giữ không đổi (b hoặc h)', min: 60, max: 300, step: 5, value: st.b, unit: 'mm', onInput: function (v) { if (st.mode === 'h') st.b = v; else st.h = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s0.value = st.load; s1.value = st.mode; sP.set(st.P); sw.set(st.w); sb.set(st.b); redraw(); }, 'btn secondary');
    var out = ui.readout([['m', 'Mômen tại ngàm'], ['g', 'Kích thước thay đổi tại ngàm'], ['h', 'Tại giữa dầm'], ['v', 'Vật liệu so với dầm lăng trụ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-200, 420, 2250, -420], axis: false, grid: false, keepAspect: false, ratio: 0.5, maxH: 360,
      hint: 'Ngàm ở bên phải; x tính từ đầu tự do bên trái. Nét đứt: dầm lăng trụ cùng độ bền', aria: 'Hình dạng công xôn chống uốn đều' });
    function Mx(x) { return st.load === 'P' ? st.P * 1e3 * x : st.w * x * x / 2; }      // N·mm, x mm (w kN/m = N/mm)
    function dim(x) { var M = Mx(x); return st.mode === 'h' ? Math.sqrt(6 * M / (st.b * sc)) : 6 * M / (st.h * st.h * sc); }
    function ratio() { if (st.load === 'P') return st.mode === 'h' ? 2 / 3 : 1 / 2; return st.mode === 'h' ? 1 / 2 : 1 / 3; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), d0 = dim(L), k = 330 / Math.max(d0, 1), i, top = [], bot = [];
      for (i = 0; i <= 60; i++) { var x = L * i / 60, d = dim(x) * k / 2; top.push([x, d]); bot.push([x, -d]); }
      M.poly(top.concat(bot.reverse()), { fill: C.dark ? 'rgb(120,95,60)' : 'rgb(222,196,150)', color: C.text, width: 1.5 });
      M.poly([[0, -d0 * k / 2], [L, -d0 * k / 2], [L, d0 * k / 2], [0, d0 * k / 2]], { fill: 'none', opacity: 0, color: C.muted, width: 1.2 });
      M.line([L, -400], [L, 400], { color: C.text, width: 3 });
      for (i = 0; i < 8; i++) M.line([L, -380 + i * 100], [L + 60, -330 + i * 100], { color: C.muted, width: 1 });
      if (st.load === 'P') M.force([0, 400], [0, 20], 'P', { lx: 60, ly: -40 });
      else { for (i = 0; i <= 10; i++) board.create('arrow', [[L * i / 10, 390], [L * i / 10, d0 * k / 2 + 30 > 380 ? 370 : 360]], { strokeColor: C.red, strokeWidth: 1.2, lastArrow: { type: 2, size: 3 }, fixed: true, highlight: false }); M.line([0, 390], [L, 390], { color: C.red, width: 1.5 }); }
      M.text([L / 2, -390], st.mode === 'h' ? 'nhìn từ bên: chiều cao h(x)' : 'nhìn từ trên: bề rộng b(x)', { color: C.muted, size: 12 });
    }
    function redraw() {
      sb.set(st.mode === 'h' ? st.b : st.h);
      var Mf = Mx(L) / 1e6, d0 = dim(L), dm = dim(L / 2);
      out('m', GeoWidget.fmt(Mf, 2) + ' kN·m');
      out('g', (st.mode === 'h' ? 'h = ' : 'b = ') + GeoWidget.fmt(d0, 0) + ' mm');
      out('h', (st.mode === 'h' ? 'h = ' : 'b = ') + GeoWidget.fmt(dm, 0) + ' mm');
      out('v', GeoWidget.fmt(ratio() * 100, 0) + ' % (tiết kiệm ' + GeoWidget.fmt((1 - ratio()) * 100, 0) + ' %)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, d0: dim(L) }; };
  });
})();
