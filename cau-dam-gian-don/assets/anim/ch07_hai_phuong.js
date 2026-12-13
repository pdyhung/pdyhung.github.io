/* Hoạt hình ch07 b4: nén lệch tâm hai phương - nghịch đảo tải trọng (Bresler), thân trụ 1,2 x 2,0 m, 40phi28 */

function mkSec(b,h,rows,fc,fy){
  var Es=200000,b1=fc<=28?0.85:Math.max(0.65,0.85-0.05*(fc-28)/7);
  var dt=Math.max.apply(null,rows.map(function(r){return r[0];}));
  var Ast=rows.reduce(function(s,r){return s+r[1];},0);
  var Po=(0.85*fc*(b*h-Ast)+fy*Ast)/1000;
  function pm(c){
    var a=Math.min(b1*c,h),Cc=0.85*fc*b*a,P=Cc,M=Cc*(h/2-a/2);
    rows.forEach(function(r){var e=0.003*(c-r[0])/c,f=Math.max(-fy,Math.min(fy,Es*e));
      if(r[0]<a)f-=0.85*fc; var F=r[1]*f; P+=F; M+=F*(h/2-r[0]);});
    var et=0.003*(dt-c)/c,phi=et<=0.002?0.75:(et>=0.005?0.9:0.75+0.15*(et-0.002)/0.003);
    return {P:P/1000,M:M/1e6,phi:phi,et:et};
  }
  return {pm:pm,Po:Po,Ast:Ast,dt:dt,b1:b1,Prmax:0.75*0.8*Po};
}
function rowsOf(h,dc,nTop,nMid,nRows,A){var r=[],i;for(i=0;i<nRows;i++)r.push([dc+i*(h-2*dc)/(nRows-1),(i==0||i==nRows-1)?nTop*A:nMid*A]);return r;}

GeoAnim.register('ch07_hai_phuong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A28 = Math.PI * 28 * 28 / 4, fc = 30, fy = 400;
    var sx = mkSec(1200, 2000, rowsOf(2000, 80, 8, 2, 14, A28), fc, fy);   // uốn quanh trục x (cao 2,0 m)
    var sy = mkSec(2000, 1200, rowsOf(1200, 80, 14, 2, 8, A28), fc, fy);   // uốn quanh trục y (cao 1,2 m)
    var Pu = 14000, Mux = 9000, Muy = 3000;
    var ey = Mux / Pu * 1000, ex = Muy / Pu * 1000;
    function PrAt(s, e) { var c, q; for (c = 6000; c > 20; c -= 0.5) { q = s.pm(c); if (q.P > 0 && q.M / q.P * 1000 >= e) return Math.min(q.phi * q.P, s.Prmax); } return 0; }
    function MrAt(s, P) { var c, q; for (c = 6000; c > 20; c -= 0.5) { q = s.pm(c); if (Math.min(q.phi * q.P, s.Prmax) < P) return q.phi * q.M; } return 0; }
    var Prx = PrAt(sx, ey), Pry = PrAt(sy, ex), pPo = 0.75 * sx.Po;
    var Prxy = 1 / (1 / Prx + 1 / Pry - 1 / pPo);
    var lim = 0.1 * 0.75 * fc * 1200 * 2000 / 1000;
    var P2 = 3000, M2x = 5000, M2y = 2500, Mrx = MrAt(sx, P2), Mry = MrAt(sy, P2), sum2 = M2x / Mrx + M2y / Mry;

    // mặt cắt
    var k = 0.002, cx = -5.9, cy = 1.2, hw = 1200 * k / 2, hh = 2000 * k / 2;
    var rect = S.polygon([[cx - hw, cy - hh], [cx + hw, cy - hh], [cx + hw, cy + hh], [cx - hw, cy + hh]], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var bars = [], i;
    for (i = 0; i < 8; i++) { var u = cx - hw + 0.16 + i * (2 * hw - 0.32) / 7; bars.push(S.point([u, cy + hh - 0.16], { color: K.orange, r: 3 })); bars.push(S.point([u, cy - hh + 0.16], { color: K.orange, r: 3 })); }
    for (i = 1; i < 13; i++) { var v = cy - hh + 0.16 + i * (2 * hh - 0.32) / 13; bars.push(S.point([cx - hw + 0.16, v], { color: K.orange, r: 3 })); bars.push(S.point([cx + hw - 0.16, v], { color: K.orange, r: 3 })); }
    var lx = S.tex([cx, cy + hh + 0.4], '1{,}2\\ \\mathrm{m}', { color: K.white, size: 0.7 });
    var ly = S.tex([cx + hw + 0.2, cy - 1.0], '2{,}0\\ \\mathrm{m}', { color: K.white, size: 0.7, anchor: 'left' });
    var px = cx + ex * k * 2, py = cy + ey * k * 2;   // phóng đại độ lệch tâm 2 lần cho dễ nhìn
    var c0 = S.point([cx, cy], { color: K.grey, r: 3 });
    var dX = S.segment([cx, cy], [px, cy], { color: K.teal, width: 3 });
    var dY = S.segment([px, cy], [px, py], { color: K.orange, width: 3 });
    var pP = S.point([px, py], { color: K.blue, r: 7, label: 'P_u', labelDir: [0.45, 0.25] });
    var lex = S.tex([(cx + px) / 2, cy - 0.35], 'e_x', { color: K.teal, size: 0.85 });
    var ley = S.tex([px + 0.75, (cy + py) / 2], 'e_y', { color: K.orange, size: 0.85 });
    var t1 = S.tex([-4.2, -2.35], 'e_y = \\dfrac{M_{ux}}{P_u} = ' + S.fmt(ey, 0) + '\\ \\mathrm{mm}', { color: K.orange, size: 0.8 });
    var t2 = S.tex([-4.2, -3.5], 'e_x = \\dfrac{M_{uy}}{P_u} = ' + S.fmt(ex, 0) + '\\ \\mathrm{mm}', { color: K.teal, size: 0.8 });

    // biểu đồ cột
    var base = -1.5, sc = 0.00007, gx = S.value(0), gp = S.value(0), gr = S.value(0);
    function bar(x0, val, g, col) { return S.polygon(function () { var hgt = val * sc * g.s.v; return [[x0, base], [x0 + 1.3, base], [x0 + 1.3, base + hgt], [x0, base + hgt]]; }, { color: col, fill: col, fillOpacity: 0.4, width: 2.5 }); }
    var bX = bar(-0.6, Prx, gx, K.orange), bY = bar(1.4, Pry, gx, K.teal), bO = bar(3.4, pPo, gp, K.purple), bR = bar(5.4, Prxy, gr, K.yellow);
    var nX = S.tex([0.05, -1.95], 'P_{rx}', { color: K.orange, size: 0.85 }), vX = S.tex([0.05, -2.5], S.fmt(Prx, 0), { color: K.orange, size: 0.7 });
    var nY = S.tex([2.05, -1.95], 'P_{ry}', { color: K.teal, size: 0.85 }), vY = S.tex([2.05, -2.5], S.fmt(Pry, 0), { color: K.teal, size: 0.7 });
    var nO = S.tex([4.05, -1.95], '\\varphi P_o', { color: K.purple, size: 0.85 }), vO = S.tex([4.05, -2.5], S.fmt(pPo, 0), { color: K.purple, size: 0.7 });
    var nR = S.tex([6.05, -1.95], 'P_{rxy}', { color: K.yellow, size: 0.85 }), vR = S.tex([6.05, -2.5], S.fmt(Prxy, 0), { color: K.yellow, size: 0.7 });
    var ax = S.segment([-1, base], [7.2, base], { color: K.grey, width: 2 });
    var puY = base + Pu * sc;
    var puL = S.segment([-0.9, puY], [7.0, puY], { color: K.green, width: 2.5, dash: 9 });
    var puT = S.tex([-1.0, puY], 'P_u = ' + Pu, { color: K.green, size: 0.75, anchor: 'right' });
    var fb = S.tex([3.0, -3.55], '\\dfrac{1}{P_{rxy}} = \\dfrac{1}{P_{rx}} + \\dfrac{1}{P_{ry}} - \\dfrac{1}{\\varphi P_o}', { size: 0.85 });
    var fr = S.tex([3.0, -4.4], 'P_{rxy} = ' + S.fmt(Prxy, 0) + ' \\ge P_u\\ \\Rightarrow\\ \\text{đạt}\\ (' + S.fmt(Pu / Prxy, 2) + ')', { size: 0.9, color: K.green });
    var lowT = S.tex([0, 2.7], '\\text{Khi } P_u < 0{,}10\\varphi f\'_c A_g = ' + S.fmt(lim, 0) + '\\ \\mathrm{kN}', { size: 0.95, color: K.blue });
    var low1 = S.tex([1.5, 1.1], '\\dfrac{M_{ux}}{M_{rx}} + \\dfrac{M_{uy}}{M_{ry}} \\le 1', { size: 1.2 });
    var low2 = S.tex([1.5, -0.7], '\\dfrac{' + M2x + '}{' + S.fmt(Mrx, 0) + '} + \\dfrac{' + M2y + '}{' + S.fmt(Mry, 0) + '} = ' + S.fmt(sum2, 2) + (sum2 <= 1 ? ' \\le 1\\ \\Rightarrow\\ \\text{đạt}' : ' > 1'), { size: 1.0, color: sum2 <= 1 ? K.green : K.red });
    var sum = S.tex([1.5, -2.9], '\\text{Hai phương: } P_u \\le P_{rxy}', { size: 1.1, color: K.yellow });

    S.step('Thân trụ chịu đồng thời lực dọc $P_u$ và hai mô men: $M_{ux}$ uốn theo phương cạnh dài 2,0 m, $M_{uy}$ uốn theo phương cạnh ngắn 1,2 m.',
      [S.create(rect, { dur: 1 }), S.lag(bars.map(function (p) { return S.create(p, { dur: 0.2 }); }), 0.03, 0.6), S.write(lx, { delay: 1.2 }), S.write(ly, { delay: 1.4 })]);
    S.step('Hai mô men quy về một lực $P_u$ đặt lệch tâm tại $(e_x;\\,e_y)$: góc mặt cắt chịu bất lợi hơn khi lệch cả hai phương.',
      [S.create(c0), S.create(dX, { delay: 0.3 }), S.create(dY, { delay: 0.9 }), S.create(pP, { delay: 1.5 }), S.write(lex, { delay: 1.2 }), S.write(ley, { delay: 1.6 }), S.write(t1, { delay: 1.8 }), S.write(t2, { delay: 2.2 })]);
    S.step('Từ hai biểu đồ tương tác một phương, đọc $P_{rx}$ (chỉ có $e_y$) và $P_{ry}$ (chỉ có $e_x$): đó là sức kháng lực dọc nếu trụ chỉ uốn theo một phương.',
      [S.create(ax), S.set(gx, { v: 1 }, { dur: 1.8, ease: 'inOut' }), S.create(bX, { dur: 0.1 }), S.create(bY, { dur: 0.1 }), S.write(nX, { delay: 1.2 }), S.write(vX, { delay: 1.4 }), S.write(nY, { delay: 1.4 }), S.write(vY, { delay: 1.6 })]);
    S.step('Thêm mốc $\\varphi P_o$ là sức kháng nén thuần, lớn nhất có thể.',
      [S.create(bO, { dur: 0.1 }), S.set(gp, { v: 1 }, { dur: 1.5, ease: 'inOut' }), S.write(nO, { delay: 1 }), S.write(vO, { delay: 1.2 })]);
    S.step('Công thức <b>nghịch đảo tải trọng</b> ghép ba giá trị đó thành $P_{rxy}$: uốn hai phương luôn cho sức kháng <b>nhỏ hơn</b> cả $P_{rx}$ lẫn $P_{ry}$.',
      [S.write(fb), S.create(bR, { delay: 1, dur: 0.1 }), S.set(gr, { v: 1 }, { dur: 1.5, delay: 1, ease: 'inOut' }), S.write(nR, { delay: 2 }), S.write(vR, { delay: 2.2 })], { wait: 1 });
    S.step('So với $P_u = ' + Pu + '$ kN (đường nét đứt): $P_{rxy}$ ' + (Prxy >= Pu ? 'lớn hơn' : 'nhỏ hơn') + ' $P_u$, hệ số sử dụng $' + S.fmt(Pu / Prxy, 2) + '$, mặt cắt ' + (Prxy >= Pu ? '<b>đạt</b>' : '<b>không đạt</b>') + '.',
      [S.create(puL), S.write(puT, { delay: 0.5 }), S.fadeOut(fb, { delay: 0.8 }), S.write(fr, { delay: 1.2 }), S.indicate(bR, { delay: 1.6 })], { wait: 1 });
    S.step('Khi lực dọc nhỏ ($P_u < 0{,}10\\varphi f\'_cA_g$) công thức trên không an toàn; dùng quan hệ <b>tuyến tính</b> giữa hai tỉ số mô men.',
      [S.fadeOut([bX, bY, bO, bR, nX, vX, nY, vY, nO, vO, nR, vR, ax, puL, puT, fr]), S.write(lowT, { delay: 0.6 }), S.write(low1, { delay: 1.2 })]);
    S.step('Ví dụ $P_u = ' + P2 + '$ kN: đọc $M_{rx}$, $M_{ry}$ tại đúng $P_u$ rồi cộng hai tỉ số, tổng ' + S.fmt(sum2, 2) + (sum2 <= 1 ? ' không vượt 1 nên đạt.' : ' vượt 1 nên không đạt.'),
      [S.write(low2)], { wait: 1 });
    S.step('<b>Tổng kết:</b> quy hai mô men về $(e_x;e_y)$, chọn công thức theo mức lực dọc, và luôn dùng mô men, lực dọc của cùng một tổ hợp tải.',
      [S.write(sum, { delay: 0.4 }), S.indicate(sum, { delay: 1.4 })], { wait: 1.5 });
  }
});
