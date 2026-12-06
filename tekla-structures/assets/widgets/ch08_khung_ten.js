/* ch08_khung_ten.js — Khung tên A3 và khung bản vẽ (khung xanh): độ lệch, ghim (pin) góc, mật độ lưới Template Editor. SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c8b{padding:12px;color:var(--text);font-size:14px}.c8b svg{width:100%;height:auto;display:block;max-height:420px}.c8b .cap{font-size:12.5px;color:var(--muted);margin-top:4px}';
  function addCss() { if (document.getElementById('c8b-css')) return; var s = document.createElement('style'); s.id = 'c8b-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }
  GeoWidget.register('ch08_khung_ten', function (ui, el) {
    addCss();
    var W = 420, H = 297;
    var st = { dx: 10, dy: 5, pin: false, dens: 5, move: 20 };
    var g = ui.group('Khung xanh lệch so với khung tên (mm)');
    ui.number({ label: 'Lệch sang phải (offset X)', value: st.dx, min: -40, max: 40, step: 1, onChange: function (v) { st.dx = v; render(); } }, g);
    ui.number({ label: 'Lệch lên trên (offset Y)', value: st.dy, min: -40, max: 40, step: 1, onChange: function (v) { st.dy = v; render(); } }, g);
    ui.checkbox('Ghim 2 góc (Pin) và đặt offset = 0', st.pin, function (v) { st.pin = v; render(); }, g);
    var g2 = ui.group('Template Editor: dịch chữ theo lưới');
    ui.select({ label: 'Grid density (mm mỗi chấm)', value: String(st.dens), options: [['5', '5 mm (mặc định)'], ['1', '1 mm (mịn)'], ['2', '2 mm']], onChange: function (v) { st.dens = +v; render(); } });
    ui.number({ label: 'Cần dịch chữ (mm)', value: st.move, min: 1, max: 200, step: 1, onChange: function (v) { st.move = v; render(); } }, g2);
    var out = ui.readout([['eff', 'Offset đang áp dụng (X; Y)'], ['tot', 'Độ lệch tổng'], ['over', 'Bản vẽ tràn ra ngoài khung tên'], ['lost', 'Mép khung tên bỏ trống'], ['ov', 'Phần chồng khớp nhau'], ['state', 'Trạng thái'], ['dots', 'Số chấm lưới phải dịch']]);
    var box = document.createElement('div'); box.className = 'c8b'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var dx = st.pin ? 0 : st.dx, dy = st.pin ? 0 : st.dy, ax = Math.abs(dx), ay = Math.abs(dy), tot = Math.sqrt(dx * dx + dy * dy);
      var ovw = Math.max(0, W - ax), ovh = Math.max(0, H - ay), ovp = ovw * ovh / (W * H) * 100;
      var s = '<svg viewBox="-14 -14 ' + (W + 28) + ' ' + (H + 28) + '" aria-hidden="true">';
      s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="var(--surface)" stroke="currentColor" stroke-width="2"/>';
      s += '<rect x="' + (W - 130) + '" y="' + (H - 60) + '" width="130" height="60" fill="none" stroke="currentColor" stroke-width="1"/>';
      s += '<text x="' + (W - 65) + '" y="' + (H - 28) + '" font-size="12" text-anchor="middle" fill="currentColor">Khung tên A3_T5</text>';
      s += '<rect x="' + dx + '" y="' + (-dy) + '" width="' + W + '" height="' + H + '" fill="rgba(28,126,214,.08)" stroke="#1c7ed6" stroke-width="2" stroke-dasharray="' + (tot < 0.01 ? '0' : '8 4') + '"/>';
      s += '<circle cx="0" cy="0" r="4" fill="#e03131"/><circle cx="' + W + '" cy="' + H + '" r="4" fill="#e03131"/>';
      s += '<text x="8" y="-6" font-size="11" fill="currentColor">hình chữ nhật xanh: khung bản vẽ; đen: khung tên 420 × 297</text></svg>';
      s += '<div class="cap">Hai chấm đỏ là hai góc cần ghim: góc dưới trùng góc dưới, góc trên trùng góc trên.</div>';
      box.innerHTML = s;
      out('eff', '(' + fmt(dx, 1) + '; ' + fmt(dy, 1) + ') mm');
      out('tot', fmt(tot, 2) + ' mm');
      out('over', 'phải ' + fmt(Math.max(dx, 0), 1) + ' mm · trên ' + fmt(Math.max(dy, 0), 1) + ' mm');
      out('lost', 'trái ' + fmt(Math.max(-dx, 0), 1) + ' mm · dưới ' + fmt(Math.max(-dy, 0), 1) + ' mm');
      out('ov', fmt(ovp, 1) + ' % diện tích');
      out('state', tot < 0.005 ? 'Khớp nhau' : 'Lệch: cần offset = 0 và ghim góc');
      out('dots', fmt(st.move / st.dens, 1) + ' chấm (mỗi chấm ' + st.dens + ' mm)');
      st.tot = tot; st.dots = st.move / st.dens;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
