/* ch08_dam_mong.js - Dam mong do tuong lech tam: tai dung tu san, do lech tam, mo-men xoan, dai chiu xoan */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch08_dam_mong', function (ui, el) {
    var st = { DL: 2.4, SDL: 1.5, LL: 1.5, tw: 3, L: 5.5, bt: 0.2, b: 0.4, h: 0.5, off: 0, mw: 0, dsw: 8, ssw: 200, Rsw: 210, Rs: 260, cv: 30 };
    var g1 = ui.group('Tải đứng từ sàn tầng 1 truyền vào tường');
    ui.number({ label: 'DL: tĩnh tải bản thân sàn (kN/m²)', value: st.DL, min: 0, max: 15, step: 0.1, onChange: function (v) { st.DL = v; calc(); } }, g1);
    ui.number({ label: 'SDL: tĩnh tải hoàn thiện (kN/m²)', value: st.SDL, min: 0, max: 15, step: 0.1, onChange: function (v) { st.SDL = v; calc(); } }, g1);
    ui.number({ label: 'LL: hoạt tải (kN/m²)', value: st.LL, min: 0, max: 15, step: 0.1, onChange: function (v) { st.LL = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng truyền tải về tường (m) = nhịp sàn / 2', value: st.tw, min: 0.5, max: 8, step: 0.25, onChange: function (v) { st.tw = v; calc(); } }, g1);
    var g2 = ui.group('Hình học dầm móng và tường');
    ui.number({ label: 'Nhịp dầm móng L (m)', value: st.L, min: 2, max: 9, step: 0.1, onChange: function (v) { st.L = v; calc(); } }, g2);
    ui.number({ label: 'Bề dày tường t (m)', value: st.bt, min: 0.15, max: 0.4, step: 0.05, onChange: function (v) { st.bt = v; calc(); } }, g2);
    ui.number({ label: 'Bề rộng dầm b (m)', value: st.b, min: 0.2, max: 1, step: 0.05, onChange: function (v) { st.b = v; calc(); } }, g2);
    ui.number({ label: 'Chiều cao dầm h (m)', value: st.h, min: 0.3, max: 1.2, step: 0.05, onChange: function (v) { st.h = v; calc(); } }, g2);
    ui.select({ label: 'Vị trí tường trên dầm', value: 'edge', options: [['edge', 'Tường sát mép ngoài dầm (thông thường)'], ['mid', 'Tường đúng tâm dầm (không lệch tâm)']], onChange: function (v) { st.off = v === 'mid' ? 1 : 0; calc(); } });
    ui.number({ label: 'Moment chân tường truyền xuống dầm mw (kN·m/m), nếu xét', value: st.mw, min: 0, max: 100, step: 0.5, onChange: function (v) { st.mw = v; calc(); } }, g2);
    var g3 = ui.group('Đai chịu xoắn');
    ui.select({ label: 'Đường kính đai Φ', value: '8', options: [6, 8, 10, 12].map(function (d) { return [String(d), 'Φ' + d]; }), onChange: function (v) { st.dsw = +v; calc(); } });
    ui.number({ label: 'Bước đai s (mm)', value: st.ssw, min: 50, max: 300, step: 10, onChange: function (v) { st.ssw = v; calc(); } }, g3);
    var out = ui.readout([['q', 'Tải đứng tính toán lên tường'], ['e', 'Độ lệch tâm e'], ['t', 'Moment xoắn phân bố t = q·e + mw'], ['T', 'Xoắn lớn nhất T = t·L/2 (hai đầu ngàm xoắn)'], ['A0', 'A0 vòng đai (tâm đai)'], ['swn', 'Asw/s cần (một nhánh đai kín)'], ['swb', 'Asw/s bố trí (một nhánh)'], ['sl', 'As dọc chống xoắn (tổng chu vi)'], ['ok', 'Kết luận']]);
    function calc() {
      var qs = 1.1 * (st.DL + st.SDL) + 1.2 * st.LL, q = qs * st.tw;
      var e = st.off ? 0 : (st.b - st.bt) / 2;
      var t = q * e + st.mw, T = t * st.L / 2;
      var b1 = st.b * 1000 - 2 * (st.cv + st.dsw / 2), h1 = st.h * 1000 - 2 * (st.cv + st.dsw / 2), A0 = b1 * h1, u = 2 * (b1 + h1);
      var need = T * 1e6 / (2 * A0 * st.Rsw), have = Math.PI * st.dsw * st.dsw / 4 / st.ssw;
      var sl = T * 1e6 * u / (2 * A0 * st.Rs) / 100;
      out('q', f(qs, 2) + ' kN/m² → ' + f(q, 2) + ' kN/m'); out('e', f(e * 1000, 0) + ' mm'); out('t', f(t, 2) + ' kN·m/m');
      out('T', f(T, 2) + ' kN·m'); out('A0', f(A0 / 1e6, 4) + ' m²'); out('swn', f(need, 3) + ' mm²/mm = ' + f(need * 10, 2) + ' cm²/m');
      out('swb', f(have, 3) + ' mm²/mm = ' + f(have * 10, 2) + ' cm²/m'); out('sl', f(sl, 2) + ' cm²');
      out('ok', have >= need ? 'Đai Φ' + st.dsw + 'a' + st.ssw + ' đủ chịu xoắn (theo giàn không gian)' : 'Chưa đủ: giảm bước đai hoặc tăng Φ, tăng tiết diện');
      draw(e, q, t);
      st.res = { q: q, e: e, t: t, T: T, need: need, have: have, sl: sl };
    }
    function draw(e, q, t) {
      var Wd = 460, H = 320, sc = 220, bw = st.b * sc, hh = st.h * sc, x0 = 120, y0 = 80, tw = st.bt * sc, i;
      var s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:380px;font:12px sans-serif" role="img" aria-label="Mặt cắt dầm móng và tường lệch tâm">';
      s += '<rect x="' + x0 + '" y="' + (y0 + 40) + '" width="' + bw + '" height="' + hh + '" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/>';
      var xt = st.off ? x0 + (bw - tw) / 2 : x0;
      s += '<rect x="' + xt + '" y="' + y0 + '" width="' + tw + '" height="40" fill="var(--muted)" opacity="0.6"/>';
      s += '<line x1="' + (x0 + bw / 2) + '" y1="' + (y0 - 10) + '" x2="' + (x0 + bw / 2) + '" y2="' + (y0 + 40 + hh + 14) + '" stroke="#2f6fdb" stroke-dasharray="4 3"/>';
      s += '<line x1="' + (xt + tw / 2) + '" y1="' + (y0 - 24) + '" x2="' + (xt + tw / 2) + '" y2="' + (y0 + 40) + '" stroke="#c0392b" stroke-width="2"/>';
      s += '<text x="' + (xt + tw / 2 + 6) + '" y="' + (y0 - 14) + '" fill="#c0392b">q = ' + f(q, 2) + ' kN/m</text>';
      s += '<text x="' + (x0 + bw / 2 + 6) + '" y="' + (y0 + 40 + hh + 14) + '" fill="#2f6fdb">tâm dầm</text>';
      s += '<text x="' + x0 + '" y="' + (y0 + 40 + hh + 38) + '" fill="var(--text)">e = ' + f(e * 1000, 0) + ' mm → t = ' + f(t, 2) + ' kN·m/m</text>';
      var inset = (st.cv + st.dsw / 2) / 1000 * sc;
      s += '<rect x="' + (x0 + inset) + '" y="' + (y0 + 40 + inset) + '" width="' + (bw - 2 * inset) + '" height="' + (hh - 2 * inset) + '" fill="none" stroke="#e8872b" stroke-width="2"/>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
