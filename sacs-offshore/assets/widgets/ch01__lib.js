/* ch01__lib.js — Tiện ích riêng của Chương 1 (sách SACS – Phân tích kết cấu offshore và lifting).
   var L1 = GeoWidget.ch01s;
   L1.view(ui, B, bb, ratio, maxH, draw)  đặt khung nhìn giữ tỉ lệ 1:1 (nới khung cho vừa) rồi vẽ lại.
   L1.jacket(o)   mô hình jacket 4 chân đơn giản hoá (ước lượng sơ bộ, dùng ở bài 1):
                  o = {d: độ sâu nước (m), top: cao độ điểm làm việc trên MSL (m, mặc định 10), a: cạnh mặt bằng đỉnh (m), n: độ dốc chân 1:n,
                       nb: số khoang giằng (chia đều chiều cao), D, t: ống chân (mm), Db, tb: ống giằng (mm), Mt: khối lượng topside (t)}
                  → {H, b (cạnh đáy), Ll (chiều dài một chân), Lbr (tổng dài giằng chéo), Lhz (tổng dài thanh ngang), Mleg, Mbr, Mj (t),
                     wm (bề rộng trung bình), I (m⁴), K (kN/m), me (t), T (s)}
                  Mặt dốc 1:n theo cả hai phương (chân góc). Giằng chữ X trên 4 mặt, thanh ngang chu vi ở mỗi cao độ.
                  Độ cứng ngang: công-xôn tương đương, chân làm "cánh": I = 4·A_chân·(wm/2)², K = 3EI/H³ (bỏ qua biến dạng giằng, cọc, đất).
                  Khối lượng hữu hiệu me = Mt + 0,25·Mj; T = 2π√(me/K).
   L1.daf(r, z)   hệ số khuếch đại động hệ một bậc tự do, r = T_n/T_sóng, z = tỉ số cản.
   L1.verdict(u)  '✓ đạt' | '✗ không đạt'.
   L1.svg(tag, attrs, parent)  tạo phần tử SVG. L1.colors(ui) bảng màu theo giao diện sáng/tối (dùng cho widget vẽ SVG).
   L1.jk(M, C, o) vẽ jacket nhìn mặt bên bằng GeoWidget.mech, có thể xoay và dời:
                  o = {x, y (gốc: giữa chân đáy), ang (độ, ngược chiều kim đồng hồ), H, b, a, nb, color, legW, topside (bool), piles (độ dài cọc, 0 = không)} */
(function () {
  'use strict';
  var O = GeoWidget.Off;
  function fit(ui, B, bb, ratio, maxH) {
    var W = (B && B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B && B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H;
    if (w / h > a) { var d = (w / a - h) / 2; return [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    var e = (h * a - w) / 2; return [bb[0] - e, bb[1], bb[2] + e, bb[3]];
  }
  function view(ui, B, bb, ratio, maxH, draw) {
    if (!B) return;
    var f = fit(ui, B, bb, ratio, maxH);
    if (B.board) B.board.setBoundingBox(f, true); else B.bbox = f;
    B.build(draw);
  }
  function jacket(o) {
    var H = o.d + (o.top == null ? 10 : o.top), n = o.n, b = o.a + 2 * H / n, Ll = H * Math.sqrt(1 + 2 / (n * n));
    var leg = O.tube(o.D, o.t), br = O.tube(o.Db, o.tb), hz = H / o.nb, hf = hz * Math.sqrt(1 + 1 / (n * n)), Lbr = 0, Lhz = 0, i;
    for (i = 0; i < o.nb; i++) { var w1 = b - 2 * i * hz / n, w2 = b - 2 * (i + 1) * hz / n, wm1 = (w1 + w2) / 2; Lbr += 8 * Math.sqrt(wm1 * wm1 + hf * hf); }
    for (i = 0; i <= o.nb; i++) Lhz += 4 * (b - 2 * i * hz / n);
    var Mleg = 4 * Ll * leg.m / 1000, Mbr = (Lbr + Lhz) * br.m / 1000, Mj = Mleg + Mbr, wm = (o.a + b) / 2;
    var I = leg.A * 1e-6 * wm * wm, K = 3 * O.E * 1e3 * I / Math.pow(H, 3), me = o.Mt + 0.25 * Mj;
    return { H: H, b: b, Ll: Ll, leg: leg, br: br, Lbr: Lbr, Lhz: Lhz, Mleg: Mleg, Mbr: Mbr, Mj: Mj, wm: wm, I: I, K: K, me: me, T: 2 * Math.PI * Math.sqrt(me / K) };
  }
  function daf(r, z) { return 1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(2 * z * r, 2)); }
  function verdict(u) { return u <= 1 + 1e-9 ? '✓ đạt' : '✗ không đạt'; }
  function svg(tag, attrs, parent) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function colors() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    function v(n, d) { var s = getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return s || d; }
    return { dark: dark, text: v('--text', '#1f2328'), muted: v('--muted', '#5d6670'), border: v('--border', '#dedad0'), bg: v('--surface-2', '#f2f0ea'),
      blue: dark ? '#5b9dff' : '#1f6feb', orange: dark ? '#ff9b4a' : '#e8590c', green: dark ? '#3fb950' : '#1a7f37', purple: dark ? '#b392f0' : '#8250df',
      red: dark ? '#ff6b6b' : '#cf222e', fillBlue: dark ? 'rgba(91,157,255,0.22)' : 'rgba(31,111,235,0.12)', fillOrange: dark ? 'rgba(255,155,74,0.25)' : 'rgba(232,89,12,0.14)',
      fillGreen: dark ? 'rgba(63,185,80,0.22)' : 'rgba(26,127,55,0.13)', fillGrey: dark ? 'rgba(160,160,160,0.15)' : 'rgba(120,120,120,0.10)' };
  }
  /* vẽ jacket (mặt bên), toạ độ cục bộ: u ngang, v dọc từ đáy; xoay ang rồi dời tới (x, y) */
  function jk(M, C, o) {
    var c = Math.cos((o.ang || 0) * Math.PI / 180), s = Math.sin((o.ang || 0) * Math.PI / 180);
    function P(u, v) { return [o.x + u * c - v * s, o.y + u * s + v * c]; }
    var H = o.H, b = o.b, a = o.a, nb = o.nb || 4, col = o.color || C.blue, lw = o.legW || 3;
    function w(v) { return b + (a - b) * v / H; }
    for (var i = 0; i <= nb; i++) { var v = H * i / nb; M.line(P(-w(v) / 2, v), P(w(v) / 2, v), { color: col, width: 1.4 }); }
    for (i = 0; i < nb; i++) {
      var v1 = H * i / nb, v2 = H * (i + 1) / nb;
      M.line(P(-w(v1) / 2, v1), P(w(v2) / 2, v2), { color: col, width: 1.2 });
      M.line(P(w(v1) / 2, v1), P(-w(v2) / 2, v2), { color: col, width: 1.2 });
    }
    M.line(P(-b / 2, 0), P(-a / 2, H), { color: col, width: lw });
    M.line(P(b / 2, 0), P(a / 2, H), { color: col, width: lw });
    if (o.piles) {
      var k = (b - a) / 2 / H;
      M.line(P(-b / 2, 0), P(-b / 2 - k * o.piles, -o.piles), { color: C.muted, width: 2, dash: 3 });
      M.line(P(b / 2, 0), P(b / 2 + k * o.piles, -o.piles), { color: C.muted, width: 2, dash: 3 });
    }
    if (o.topside) {
      var tw = a + 0.5 * H / nb, th = 0.16 * H;
      M.poly([P(-tw / 2, H), P(tw / 2, H), P(tw / 2, H + th), P(-tw / 2, H + th)], { fill: C.fillOrange, color: C.orange, width: 1.5 });
      M.line(P(-tw / 2, H + th / 2), P(tw / 2, H + th / 2), { color: C.orange, width: 1 });
    }
    return P;
  }
  GeoWidget.ch01s = { fit: fit, view: view, jacket: jacket, daf: daf, verdict: verdict, svg: svg, colors: colors, jk: jk };
})();
