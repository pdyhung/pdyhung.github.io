/* Hoạt hình ch07 b3: biểu đồ tương tác P-M của thân trụ 1,2 x 2,0 m (40phi28) dựng từ vị trí trục trung hòa c */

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

GeoAnim.register('ch07_tuong_tac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A28 = Math.PI * 28 * 28 / 4, b = 1200, h = 2000, fc = 30, fy = 400;
    var sec = mkSec(b, h, rowsOf(h, 80, 8, 2, 14, A28), fc, fy);
    var Po = sec.Po, Prmax = sec.Prmax, dt = sec.dt, cb = 0.6 * dt, b1 = sec.b1;
    var c0 = 0, c;
    for (c = 6000; c > 20; c -= 0.5) { if (sec.pm(c).P < 0) { c0 = c; break; } }
    function mx(M) { return -6.6 + M * 0.00036; }
    function py(P) { return -3.9 + P * 0.000105; }
    var nom = [], des = [[mx(0), py(Prmax)]];
    for (c = 6000; c >= c0; c -= (c > 800 ? 40 : 10)) {
      var q = sec.pm(c); nom.push({ c: c, p: [mx(q.M), py(q.P)] });
      des.push([mx(q.phi * q.M), py(Math.min(q.phi * q.P, Prmax))]);
    }
    function MrAt(P) { var cc; for (cc = 6000; cc > 20; cc -= 0.5) { var q = sec.pm(cc); if (Math.min(q.phi * q.P, Prmax) < P) return q.phi * q.M; } return 0; }
    var Mr14 = MrAt(14000), Mu = 11000, PuA = 14000, PuB = 38000, MrB = MrAt(PuB);
    var cv = S.value(6000);

    // mặt cắt (bên phải)
    var k = 0.0025, sx0 = 3.0, sx1 = sx0 + b * k, top = 3.1;
    function Y(mm) { return top - k * mm; }
    var rect = S.polygon([[sx0, Y(0)], [sx1, Y(0)], [sx1, Y(h)], [sx0, Y(h)]], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var bars = [];
    sec.dt; (function () { var rows = rowsOf(h, 80, 8, 2, 14, A28), i, j, n; for (i = 0; i < rows.length; i++) { n = rows[i][1] / A28; for (j = 0; j < n; j++) bars.push(S.point([sx0 + 0.15 + j * (b * k - 0.3) / (n - 1), Y(rows[i][0])], { color: K.orange, r: 3 })); } })();
    var lh = S.tex([sx1 + 0.1, (Y(0) + Y(h)) / 2], 'h', { color: K.white, size: 0.8, anchor: 'left' });
    var ex = 0.7, xl = sx0 + b * k / 2 + ex;
    var arP = S.arrow([xl, 4.7], [xl, Y(0) + 0.05], { color: K.blue, width: 4 });
    var lP = S.tex([xl + 0.35, 4.3], 'P', { color: K.blue, size: 0.9 });
    var de = S.segment([sx0 + b * k / 2, 3.75], [xl, 3.75], { color: K.yellow, width: 3 });
    var le = S.tex([sx0 + b * k / 2 - 0.3, 3.75], 'e', { color: K.yellow, size: 0.85 });
    var lM = S.tex([5.0, -2.5], 'M = P\\,e', { color: K.yellow, size: 1.1 });
    var zone = S.polygon(function () { var a = Math.min(b1 * cv.s.v, h); return [[sx0, Y(0)], [sx1, Y(0)], [sx1, Y(a)], [sx0, Y(a)]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 0 });
    var na = S.segment(function () { return [sx0 - 0.3, Y(Math.min(cv.s.v, h + 150))]; }, function () { return [sx1 + 0.3, Y(Math.min(cv.s.v, h + 150))]; }, { color: K.yellow, width: 2, dash: 8 });
    var lc = S.tex(function () { return [sx0 - 0.5, Y(Math.min(cv.s.v, h + 150))]; }, 'c', { color: K.yellow, size: 0.85 });

    // biểu đồ (bên trái)
    var axX = S.arrow([mx(0), py(0)], [1.3, py(0)], { color: K.grey, width: 2 });
    var axY = S.arrow([mx(0), py(-3000)], [mx(0), 4.6], { color: K.grey, width: 2 });
    var lMn = S.tex([1.3, py(0) - 0.4], 'M', { color: K.grey, size: 0.85 });
    var lPn = S.tex([mx(0) + 0.35, 4.6], 'P', { color: K.grey, size: 0.85 });
    var curve = S.path(function () { var pts = [], i; for (i = 0; i < nom.length && nom[i].c >= cv.s.v; i++) pts.push(nom[i].p); if (pts.length < 2) pts.push([pts[0][0] + 0.001, pts[0][1]]); return pts; }, { color: K.purple, width: 3 });
    var dot = S.point(function () { var q = sec.pm(cv.s.v); return [mx(q.M), py(q.P)]; }, { color: K.yellow, r: 6 });
    var pPo = S.point([mx(0), py(Po)], { color: K.red, r: 5, label: 'P_o', labelDir: [0.55, 0.1] });
    var pBal = S.point([mx(sec.pm(cb).M), py(sec.pm(cb).P)], { color: K.green, r: 5, label: '\\text{cân bằng}', labelDir: [1.1, 0.15] });
    var qp = sec.pm(c0), pPure = S.point([mx(qp.M), py(0)], { color: K.orange, r: 5, label: '\\text{uốn thuần}', labelDir: [0.1, 0.5] });
    var curveD = S.path(des, { color: K.green, width: 3.5 });
    var capL = S.segment([mx(0), py(Prmax)], [mx(0) + 2.2, py(Prmax)], { color: K.red, width: 2, dash: 8 });
    var lcap = S.tex([mx(0) + 0.15, py(Prmax) + 0.35], 'P_{r,\\max}', { color: K.red, size: 0.75, anchor: 'left' });
    var lphi = S.tex([-4.2, -1.6], '\\varphi P_n,\\ \\varphi M_n', { color: K.green, size: 0.8, anchor: 'left' });
    var okA = Mu <= Mr14, okB = Mu <= MrB;
    var pA = S.point([mx(Mu), py(PuA)], { color: okA ? K.green : K.red, r: 6, label: '\\text{A}', labelDir: [0.35, -0.35] });
    var pB = S.point([mx(Mu), py(PuB)], { color: okB ? K.green : K.red, r: 6, label: '\\text{B}', labelDir: [0.35, 0.3] });
    var tA = S.tex([5.0, -3.3], '\\text{A: } ' + (okA ? 'M_u \\le M_r' : 'M_u > M_r') + ' \\Rightarrow ' + (okA ? '\\text{đạt}' : '\\text{không đạt}'), { color: okA ? K.green : K.red, size: 0.8 });
    var tB = S.tex([5.0, -4.1], '\\text{B: } ' + (okB ? 'M_u \\le M_r' : 'M_u > M_r') + ' \\Rightarrow ' + (okB ? '\\text{đạt}' : '\\text{không đạt}'), { color: okB ? K.green : K.red, size: 0.8 });
    var f1 = S.tex([5.0, -3.3], 'P_n = 0{,}85f\'_c A_c + \\sum A_{si} f_{si}', { color: K.white, size: 0.8 });
    var f2 = S.tex([5.0, -4.1], 'M_n = \\ldots \\ \\ (c\\ \\text{thay đổi} \\Rightarrow (M_n;P_n)\\ \\text{thay đổi})', { color: K.white, size: 0.65 });
    var sum = S.tex([5.0, -3.7], '(M_u;P_u) \\ \\text{nằm trong } (M_r;P_r)', { color: K.yellow, size: 1.0 });

    S.step('Thân trụ chịu lực dọc $P$ đặt lệch tâm $e$ so với trục: tương đương lực dọc tại tâm cộng với mô men $M = Pe$.',
      [S.create(rect, { dur: 1 }), S.lag(bars.map(function (p) { return S.create(p, { dur: 0.3 }); }), 0.03, 0.6), S.write(lh, { delay: 1 }),
       S.create(arP, { delay: 1.2 }), S.write(lP, { delay: 1.5 }), S.create(de, { delay: 1.7 }), S.write(le, { delay: 1.9 }), S.write(lM, { delay: 2.2 })]);
    S.step('Ta vẽ sức kháng trên mặt phẳng $(M;\\,P)$: ngang là mô men, đứng là lực dọc. Mỗi vị trí trục trung hòa $c$ cho đúng một điểm.',
      [S.fadeOut(lM), S.create(axX), S.create(axY, { delay: 0.2 }), S.write(lMn, { delay: 0.6 }), S.write(lPn, { delay: 0.6 }),
       S.fadeIn(zone, { delay: 0.8 }), S.create(na, { delay: 0.8 }), S.write(lc, { delay: 1.0 }), S.write(f1, { delay: 1.2 })]);
    S.step('Khi $c$ rất lớn, cả mặt cắt chịu nén: <b>nén thuần</b>, $P_o = 0{,}85f\'_c(A_g - A_{st}) + f_yA_{st} \\approx ' + S.fmt(Po, 0) + '$ kN, mô men bằng 0.',
      [S.create(pPo), S.create(dot, { delay: 0.5 }), S.indicate(pPo, { delay: 1 }), S.fadeOut(f1, { delay: 1.5 }), S.write(f2, { delay: 1.8 })]);
    S.step('Cho $c$ giảm dần: vùng nén co lại, lực dọc giảm còn mô men tăng. Điểm vàng vạch ra đường cong. Đến $c = c_b$ thép kéo ngoài cùng vừa chảy ($\\varepsilon_t = 0{,}002$): <b>điểm cân bằng</b>.',
      [S.create(curve, { dur: 0.01 }), S.set(cv, { v: cb }, { dur: 4, ease: 'inOut' }), S.create(pBal, { delay: 4 })], { wait: 1 });
    S.step('Tiếp tục giảm $c$ tới khi $P = 0$: đây là <b>uốn thuần</b>, giống bài dầm. Dưới điểm cân bằng thép kéo chảy nên mặt cắt dẻo.',
      [S.set(cv, { v: c0 }, { dur: 3.5, ease: 'inOut' }), S.create(pPure, { delay: 3.5 })], { wait: 1 });
    S.step('Nhân hệ số sức kháng $\\varphi$ (0,75 khi khống chế nén, tăng tới 0,9 khi khống chế kéo) và cắt đỉnh ở $P_{r,\\max} = 0{,}75\\cdot 0{,}80P_o$: được đường <b>sức kháng tính toán</b> màu xanh lá.',
      [S.fadeOut([zone, na, lc, dot, f2]), S.fadeOut(curve, { delay: 0.2 }), S.fadeOut([pPo, pBal, pPure], { delay: 0.2 }), S.create(curveD, { delay: 0.6, dur: 2 }), S.create(capL, { delay: 2.2 }), S.write(lcap, { delay: 2.4 }), S.write(lphi, { delay: 2.6 })], { wait: 1 });
    S.step('Kiểm tra: đặt các cặp $(M_u;P_u)$ lên đồ thị. Điểm <b>A</b> ($P_u = 14\\,000$ kN, $M_u = 11\\,000$ kN·m) nằm trong, còn <b>B</b> ($P_u = ' + PuB + '$ kN) ' + (okB ? 'cũng nằm trong' : 'nằm ngoài') + ' đường sức kháng.',
      [S.create(pA), S.write(tA, { delay: 0.6 }), S.create(pB, { delay: 1.4 }), S.write(tB, { delay: 2 })], { wait: 1.5 });
    S.step('<b>Tổng kết:</b> điểm tải nằm trong biểu đồ tương tác thì mặt cắt thân trụ đạt; ngoài biểu đồ thì phải tăng thép hoặc tăng kích thước.',
      [S.fadeOut([tA, tB]), S.write(sum, { delay: 0.6 }), S.indicate(sum, { delay: 1.5 }), S.indicate(curveD, { delay: 1.5 })], { wait: 1.5 });
  }
});
