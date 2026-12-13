/* Hoạt hình ch10 b5: biểu đồ tương tác P–M của cọc khoan nhồi D1,0 m (tương thích biến dạng) */
GeoAnim.register('ch10_kiem_toan_cot_thep_coc', {
  bbox: [-1.6, 6.3, 10.4, -1.2],
  build: function (S, K) {
    var I = (function(){const R=500,Rs=400.5,n=20,As1=Math.PI*25*25/4,fc=30,fy=400,Es=2e5,b1=0.85-0.05*(fc-28)/7;
const Ag=Math.PI*R*R,As=n*As1,Po=(0.85*fc*(Ag-As)+fy*As)/1000;const pts=[];
for(let c=5;c<=3000;c*=1.03){const a=Math.min(b1*c,2*R),ph=Math.acos((R-a)/R);const Aseg=R*R*(ph-Math.sin(ph)*Math.cos(ph));
const yb=a>=2*R?0:2*R*Math.pow(Math.sin(ph),3)/(3*(ph-Math.sin(ph)*Math.cos(ph)));
let P=0.85*fc*Aseg,M=P*yb,et=0;
for(let k=0;k<n;k++){const th=2*Math.PI*k/n,d=R-Rs*Math.cos(th),e=0.003*(c-d)/c;let fs=Math.max(-fy,Math.min(fy,Es*e));if(d<a)fs-=0.85*fc;const F=As1*fs;P+=F;M+=F*Rs*Math.cos(th);et=Math.max(et,-e);}
const ph2=et<=0.002?0.75:et>=0.005?0.9:0.75+0.15*(et-0.002)/0.003;pts.push([ph2*M/1e6,ph2*P/1000,et]);}
return {pts,Po};})();
    var Mmax = 2400, Pmax = 16000, xs = 9 / Mmax, ys = 5.2 / Pmax;
    var cap = 0.85 * 0.75 * I.Po;
    var Pu = 2400, Mu = 1000;
    var pts = [[0, cap]], k, q;
    var rev = I.pts.slice().reverse();
    for (k = 0; k < rev.length; k++) {
      q = rev[k];
      if (q[1] < 0) { pts.push([Math.max(q[0], 0), 0]); break; }
      pts.push([q[0], Math.min(q[1], cap)]);
    }
    var curvePts = pts.map(function (p) { return [p[0] * xs, p[1] * ys]; });
    // sức kháng momen tại Pu (nội suy)
    var Mcap = 0;
    for (k = 1; k < pts.length; k++) { if (pts[k][1] <= Pu && pts[k - 1][1] >= Pu) { var f = (Pu - pts[k][1]) / (pts[k - 1][1] - pts[k][1]); Mcap = pts[k][0] + f * (pts[k - 1][0] - pts[k][0]); break; } }
    var ax = S.arrow([0, 0], [9.6, 0], { color: K.muted, width: 2 }), ay = S.arrow([0, 0], [0, 5.5], { color: K.muted, width: 2 });
    var tM = S.tex([9.5, -0.95], '\\varphi M_n\\ (\\text{kN}\\cdot\\text{m})', { color: K.muted, anchor: 'right', size: 0.8 });
    var tP = S.tex([0.2, 5.6], '\\varphi P_n\\ (\\text{kN})', { color: K.muted, anchor: 'left', size: 0.8 });
    var ticks = [];
    [1000, 2000].forEach(function (m) { ticks.push(S.tex([m * xs, -0.4], String(m), { color: K.muted, size: 0.7 })); });
    [5000, 10000, 15000].forEach(function (p) { ticks.push(S.tex([-0.5, p * ys], String(p), { color: K.muted, size: 0.7 })); });
    var cx0 = 8.6, cy0 = 4.4, R = 0.9, Rs = R * 0.8;
    var sec = S.circle([cx0, cy0], R, { color: K.white, width: 2.5, fill: K.white, fillOpacity: 0.1 });
    var bars = [];
    for (k = 0; k < 20; k++) bars.push(S.point([cx0 + Rs * Math.sin(2 * Math.PI * k / 20), cy0 + Rs * Math.cos(2 * Math.PI * k / 20)], { color: K.orange, r: 3 }));
    var curve = S.path(curvePts, { color: K.blue, width: 3.5 });
    var capY = cap * ys;
    var capLine = S.segment([0, capY], [1.4, capY], { color: K.red, width: 3 });
    var tCap = S.tex([2.0, capY + 0.32], '0{,}85\\varphi P_o=' + S.fmt(cap, 0), { color: K.red, anchor: 'left', size: 0.8 });
    var dot = S.point([Mu * xs, Pu * ys], { color: K.yellow, r: 7 });
    var tPt = S.tex([0.3, 1.45], '(M_u;\\ P_u)=(' + Mu + ';\\ ' + Pu + ')', { color: K.yellow, anchor: 'left', size: 0.85 });
    var tOk = S.tex([0.3, 0.2], '\\varphi M_n(P_u)\\approx' + S.fmt(Math.round(Mcap / 10) * 10, 0) + '>M_u', { color: K.green, anchor: 'left', size: 0.9 });
    S.step('Mặt cắt cọc D1,0 m có 20 thanh dọc Ø25 trên vòng tròn. Đầu cọc vừa chịu nén dọc trục lớn vừa chịu mô men do tải ngang.', [S.create(sec), S.lag(bars.map(function (b) { return S.create(b); }), 0.05, 0.6)]);
    S.step('Ta vẽ mọi cặp $(M;P)$ mà mặt cắt chịu được: trục ngang là mô men $\\varphi M_n$, trục đứng là lực dọc $\\varphi P_n$.', [S.create(ax), S.create(ay, { delay: 0.3 }), S.write(tM, { delay: 0.8 }), S.write(tP, { delay: 1 }), S.fadeIn(ticks, { delay: 1.2 })]);
    S.step('Mỗi vị trí trục trung hòa $c$ cho một cặp $(M_n;P_n)$ theo tương thích biến dạng: $\\varepsilon_{cu}=0{,}003$, ứng suất bê tông $0{,}85f\'_c$ trên chiều cao $a=\\beta_1c$, thép chảy tới $f_y$. Cho $c$ chạy từ lớn xuống nhỏ ta được đường cong.', [S.create(curve, { dur: 4 })], { wait: 1 });
    S.step('Đỉnh đường cong bị cắt phẳng ở $P_{r,max}=0{,}85\\varphi P_o$ ($\\varphi=0{,}75$) vì không có cột nào chịu nén đúng tâm hoàn hảo.', [S.create(capLine), S.write(tCap, { delay: 0.5 })]);
    S.step('Hệ số $\\varphi$ không cố định: $0{,}75$ khi nén khống chế, tăng đến $0{,}90$ khi thép kéo chảy rõ ($\\varepsilon_t\\ge0{,}005$). Vì vậy đường cong phình ra ở phía mô men lớn.', [S.indicate(curve)], { wait: 1 });
    S.step('Đặt tải thiết kế $(M_u;P_u)$ lên biểu đồ. Điểm nằm trong đường cong nên mặt cắt đủ khả năng chịu lực.', [S.create(dot), S.write(tPt, { delay: 0.5 }), S.write(tOk, { delay: 1.2 }), S.indicate(dot, { delay: 1.8 })]);
  }
});
