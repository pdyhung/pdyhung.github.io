/* ch12_truot_lat.js - Kiem tra truot va lat cua mong don: F = G.tan(n.phi) so voi luc ngang; M_chong_lat = G.B/2 so voi mo men gay lat */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  GeoWidget.register('ch12_truot_lat', function (ui, el) {
    var st = { G: 522, B: 1.5, L: 1.5, h: 1.8, gtb: 20, add: false, phi: 31.51, n: 0.8, H: 200, M: 121, kreq: 1.0 };
    var g1 = ui.group('Tải đứng bất lợi (chỉ tĩnh tải + tĩnh tải hoàn thiện, không hoạt tải)');
    ui.slider({ label: 'Lực dọc G = DL + SDL tiêu chuẩn (kN)', min: 50, max: 1500, step: 1, value: st.G, decimals: 0, onInput: function (v) { st.G = v; calc(); } });
    ui.number({ label: 'Cạnh móng B theo phương lật (m)', value: st.B, min: 0.6, max: 6, step: 0.1, onChange: function (v) { st.B = v; calc(); } }, g1);
    ui.number({ label: 'Cạnh L vuông góc (m)', value: st.L, min: 0.6, max: 6, step: 0.1, onChange: function (v) { st.L = v; calc(); } }, g1);
    ui.number({ label: 'Độ sâu đáy móng h (m)', value: st.h, min: 0.8, max: 4, step: 0.1, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.checkbox('Cộng thêm trọng lượng móng + đất đắp (B·L·h·γtb)', st.add, function (v) { st.add = v; calc(); }, g1);
    ui.number({ label: 'γtb móng + đất (kN/m³)', value: st.gtb, min: 15, max: 25, step: 1, onChange: function (v) { st.gtb = v; calc(); } }, g1);
    var g2 = ui.group('Đất nền và hệ số an toàn');
    ui.number({ label: 'Góc ma sát trong φ của đất đáy móng (độ)', value: st.phi, min: 5, max: 45, step: 0.5, onChange: function (v) { st.phi = v; calc(); } }, g2);
    ui.number({ label: 'Hệ số n trong F = G·tan(n·φ) (giảng viên chọn 0,8–0,9)', value: st.n, min: 0.5, max: 1, step: 0.05, onChange: function (v) { st.n = v; calc(); } }, g2);
    var g3 = ui.group('Tải ngang và mô men tiêu chuẩn (tổ hợp có gió, tại đáy móng)');
    ui.slider({ label: 'Lực ngang H lớn nhất (kN)', min: 0, max: 600, step: 5, value: st.H, decimals: 0, onInput: function (v) { st.H = v; calc(); } });
    ui.slider({ label: 'Mô men gây lật M lớn nhất (kN·m)', min: 0, max: 800, step: 1, value: st.M, decimals: 0, onInput: function (v) { st.M = v; calc(); } });
    ui.number({ label: 'Hệ số yêu cầu về lật (khóa dùng ≥ 1,0; có nơi đòi 1,5)', value: st.kreq, min: 1, max: 3, step: 0.1, onChange: function (v) { st.kreq = v; calc(); } }, g3);
    var out = ui.readout([['Gt', 'Tổng lực đứng chống trượt G (kN)'], ['mu', 'Hệ số ma sát tan(n·φ)'], ['F', 'Lực chống trượt F (kN)'], ['kt', 'F / H'], ['MR', 'Mô men chống lật M_R = G·B/2 (kN·m)'], ['kl', 'M_R / M gây lật'], ['need', 'Nếu trượt chưa đạt: G tối thiểu (kN)'], ['ok', 'Kết luận']]);
    function calc() {
      var Gt = st.G + (st.add ? st.B * st.L * st.h * st.gtb : 0), mu = Math.tan(st.n * st.phi * Math.PI / 180), F = Gt * mu, MR = Gt * st.B / 2;
      var kt = st.H > 0 ? F / st.H : Infinity, kl = st.M > 0 ? MR / st.M : Infinity;
      var okT = kt >= 1, okL = kl >= st.kreq;
      out('Gt', f(Gt, 1));
      out('mu', f(mu, 4));
      out('F', f(F, 1));
      out('kt', (isFinite(kt) ? f(kt, 2) : '∞') + (okT ? ' ≥ 1: đạt' : ' < 1: KHÔNG đạt'));
      out('MR', f(MR, 1));
      out('kl', (isFinite(kl) ? f(kl, 2) : '∞') + (okL ? ' ≥ ' + f(st.kreq, 1) + ': đạt' : ' < ' + f(st.kreq, 1) + ': KHÔNG đạt'));
      out('need', okT ? '—' : f(st.H / mu, 0) + ' kN (thiếu ' + f(st.H / mu - Gt, 0) + ' kN)');
      out('ok', okT && okL ? 'Trượt và lật đều đạt.' : (!okT ? 'Trượt chưa đạt: tăng độ sâu/bề rộng móng, hoặc nối giằng móng sang móng khác để chia lực ngang. ' : '') + (!okL ? 'Lật chưa đạt: tăng bề rộng B theo phương lật hoặc tăng tải đứng chống lật.' : ''));
      draw(Gt, F, MR, okT, okL);
      st.res = { Gt: Gt, mu: mu, F: F, kt: kt, MR: MR, kl: kl, okT: okT, okL: okL };
    }
    function draw(Gt, F, MR, okT, okL) {
      var s = '<svg viewBox="0 0 520 266" style="width:100%;height:auto;max-height:320px;font:11px sans-serif" role="img" aria-label="Trượt và lật của móng đơn">';
      var bw = Math.min(190, 60 + st.B * 55), x0 = 130, y0 = 150;
      s += '<rect x="20" y="' + y0 + '" width="480" height="70" fill="var(--surface)" stroke="var(--border)"/><text x="30" y="236" fill="var(--muted)">đất nền</text>';
      s += '<rect x="' + x0 + '" y="' + (y0 - 24) + '" width="' + bw + '" height="24" fill="var(--muted)" opacity="0.5" stroke="var(--text)"/>';
      s += '<rect x="' + (x0 + bw / 2 - 14) + '" y="' + (y0 - 74) + '" width="28" height="50" fill="var(--muted)" opacity="0.35" stroke="var(--text)"/>';
      var gl = Math.min(70, 14 + Gt / 12), hl = Math.min(110, 6 + st.H / 3), fl = Math.min(110, 6 + F / 3);
      s += '<line x1="' + (x0 + bw / 2) + '" y1="' + (y0 - 74 - gl) + '" x2="' + (x0 + bw / 2) + '" y2="' + (y0 - 76) + '" stroke="#2f6fdb" stroke-width="3"/><polygon points="' + (x0 + bw / 2 - 5) + ',' + (y0 - 84) + ' ' + (x0 + bw / 2 + 5) + ',' + (y0 - 84) + ' ' + (x0 + bw / 2) + ',' + (y0 - 74) + '" fill="#2f6fdb"/><text x="' + (x0 + bw / 2 + 8) + '" y="' + (y0 - 74 - gl + 8) + '" fill="#2f6fdb">G = ' + f(Gt, 0) + ' kN</text>';
      s += '<line x1="' + (x0 - hl) + '" y1="' + (y0 - 62) + '" x2="' + (x0 + 4) + '" y2="' + (y0 - 62) + '" stroke="#e8872b" stroke-width="3"/><polygon points="' + (x0 + 14) + ',' + (y0 - 62) + ' ' + (x0 + 4) + ',' + (y0 - 67) + ' ' + (x0 + 4) + ',' + (y0 - 57) + '" fill="#e8872b"/><text x="' + (x0 - hl) + '" y="' + (y0 - 68) + '" fill="#e8872b">H = ' + f(st.H, 0) + ' kN</text>';
      s += '<line x1="' + (x0 + bw + 4 + fl) + '" y1="' + (y0 + 8) + '" x2="' + (x0 + bw + 10) + '" y2="' + (y0 + 8) + '" stroke="' + (okT ? '#2a9d4b' : '#c0392b') + '" stroke-width="3"/><polygon points="' + (x0 + bw) + ',' + (y0 + 8) + ' ' + (x0 + bw + 10) + ',' + (y0 + 3) + ' ' + (x0 + bw + 10) + ',' + (y0 + 13) + '" fill="' + (okT ? '#2a9d4b' : '#c0392b') + '"/><text x="' + (x0 + bw + 8) + '" y="' + (y0 + 28) + '" fill="' + (okT ? '#2a9d4b' : '#c0392b') + '">F = ' + f(F, 0) + ' kN</text>';
      s += '<circle cx="' + (x0 + bw) + '" cy="' + y0 + '" r="5" fill="#8e44ad"/><text x="' + (x0 + bw - 4) + '" y="' + (y0 + 68) + '" text-anchor="end" fill="#8e44ad">tâm lật (mép móng)</text>';
      s += '<line x1="' + x0 + '" x2="' + (x0 + bw) + '" y1="' + (y0 - 30) + '" y2="' + (y0 - 30) + '" stroke="var(--text)"/><text x="' + (x0 + bw / 2) + '" y="' + (y0 + 54) + '" text-anchor="middle" fill="var(--muted)">B = ' + f(st.B, 2) + ' m, G đặt tại B/2</text>';
      s += '<text x="20" y="244" fill="var(--text)">Chống trượt: ' + (okT ? 'đạt' : 'KHÔNG đạt') + '</text><text x="20" y="260" fill="var(--text)">Chống lật: M_R = ' + f(MR, 0) + ' kN·m so với ' + f(st.M, 0) + ' kN·m → ' + (okL ? 'đạt' : 'KHÔNG đạt') + '</text>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
