/* ch05_giat_bac.js - San giat bac (WC ha cao do): chon cach bo thep theo S va H */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch05_giat_bac', function (ui, el) {
    var st = { H: 100, S: 50, d: 10 };
    ui.number({ label: 'Dày sàn H (mm)', value: st.H, min: 80, max: 300, step: 10, onChange: function (v) { st.H = v; calc(); } });
    ui.number({ label: 'Độ hạ cao độ S (mm)', value: st.S, min: 10, max: 500, step: 5, onChange: function (v) { st.S = v; calc(); } });
    ui.number({ label: 'Đường kính thép φ (mm)', value: st.d, min: 6, max: 20, step: 1, onChange: function (v) { st.d = v; calc(); } });
    var out = ui.readout([['r1', 'S/H'], ['cas', 'Trường hợp'], ['cach', 'Cách xử lý thép'], ['crank', 'Chiều dài bẻ 1:12'], ['lap', 'Đoạn chồng tối thiểu 35d']]);
    function calc() {
      var H = st.H, S = st.S, cas, cach;
      if (S < 35) { cas = 'S < 35 mm'; cach = 'Bẻ thanh thép trên và dưới theo độ dốc 1:12, không cần cắt thép'; }
      else if (S < 0.8 * H) { cas = '35 mm ≤ S < 0,8H'; cach = 'Bẻ thép qua bậc, có đoạn chồng L'; }
      else if (S <= 1.5 * H) { cas = '0,8H ≤ S ≤ 1,5H'; cach = 'Uốn thép thành bậc hai phía (cắt thép riêng từng bên, neo vào nhau)'; }
      else { cas = 'S > 1,5H'; cach = 'Giật bậc lớn: thiết kế chi tiết riêng (làm như dầm/đà)'; }
      out('r1', f(S / H, 2)); out('cas', cas); out('cach', cach); out('crank', S < 35 ? f(12 * S, 0) + ' mm' : '-'); out('lap', f(35 * st.d, 0) + ' mm');
      var W = 440, Hh = 200, sc = 0.9, t = Math.max(18, H * 0.2), sp = Math.min(70, S * 0.2 + 6);
      var s = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" style="width:100%;height:auto;max-height:280px;font:12px sans-serif" role="img" aria-label="Mặt cắt sàn giật bậc">';
      s += '<polygon points="20,50 220,50 220,' + (50 + sp) + ' 420,' + (50 + sp) + ' 420,' + (50 + sp + t) + ' 220,' + (50 + sp + t) + ' 20,' + (50 + sp + t) + ' 20,50" fill="var(--surface)" stroke="var(--border)"/>';
      s += '<polygon points="20,50 220,50 220,' + (50 + sp) + ' 420,' + (50 + sp) + ' 420,' + (50 + sp + t) + ' 20,' + (50 + sp + t) + '" fill="var(--surface)" stroke="var(--text)"/>';
      var yt = 56, yb = 50 + t - 6;
      if (S < 35) { s += '<polyline points="20,' + yt + ' 200,' + yt + ' 240,' + (yt + sp) + ' 420,' + (yt + sp) + '" fill="none" stroke="#c0392b" stroke-width="3"/><polyline points="20,' + (yb + sp * 0) + ' 200,' + yb + ' 240,' + (yb + sp) + ' 420,' + (yb + sp) + '" fill="none" stroke="#2f6fdb" stroke-width="3"/>'; }
      else { s += '<polyline points="20,' + yt + ' 260,' + yt + ' 260,' + (yt + sp * 0.9) + '" fill="none" stroke="#c0392b" stroke-width="3"/><polyline points="180,' + (yt + sp) + ' 420,' + (yt + sp) + '" fill="none" stroke="#c0392b" stroke-width="3"/><polyline points="20,' + yb + ' 240,' + yb + '" fill="none" stroke="#2f6fdb" stroke-width="3"/><polyline points="200,' + (yb + sp) + ' 420,' + (yb + sp) + '" fill="none" stroke="#2f6fdb" stroke-width="3"/>'; }
      s += '<text x="24" y="28" fill="var(--text)">H = ' + H + ' mm; S = ' + S + ' mm</text><text x="24" y="190" fill="var(--muted)">Mặt cắt giật bậc (minh họa, không theo tỉ lệ)</text></svg>';
      ui.stage.innerHTML = s;
      st.res = { cas: cas };
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
