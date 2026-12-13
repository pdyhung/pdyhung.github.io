/* Hoạt hình ch08_be_mo: bệ mố: phản lực cọc và nội lực (chương 8, số liệu cầu ví dụ) */
(function () {
function heq(H) { return H <= 1.5 ? 1.2 : H <= 3 ? 1.2 - 0.3 * (H - 1.5) / 1.5 : H <= 6 ? 0.9 - 0.3 * (H - 3) / 3 : 0.6; }
  function kcoef(phi, mode) { var r = phi * Math.PI / 180; return mode === 'ko' ? 1 - Math.sin(r) : Math.pow(Math.tan(Math.PI / 4 - r / 2), 2); }
  function model(p) {
    var k = kcoef(p.phi, p.mode), H = p.hb + p.Hth + p.Hd, xr = p.toe + 0.55, heel = p.Bb - p.toe - p.tw;
    var W = { foot: p.Bb * p.hb * p.gc, thanx: p.tw * p.Hth * p.gc, du: p.tdu * p.Hd * p.gc };
    var xThan = p.toe + p.tw / 2, xDu = p.toe + p.tw - p.tdu / 2;
    var zBR = p.hb + p.Hth + p.Hd + 1.8;
    var S = {};
    function earth(He, y0) {
      var q = heq(He), eh = 0.5 * k * p.gs * He * He, ls = k * p.gs * q * He;
      return [{ id: 'EH', name: 'Áp lực đất ngang EH', t: 'H', v: eh, z: He / 3 }, { id: 'LS', name: 'Hoạt tải chất thêm LS', t: 'H', v: ls, z: He / 2 }];
    }
    S.C = { name: 'C-C: chân tường đỉnh', xc: xDu, y0: p.hb + p.Hth, loads: [{ id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu }].concat(earth(p.Hd)) };
    S.B = { name: 'B-B: chân tường thân', xc: xThan, y0: p.hb, loads: [
      { id: 'DC', name: 'Tường thân', t: 'V', v: W.thanx, x: xThan }, { id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu },
      { id: 'DC', name: 'Phản lực DC kết cấu nhịp', t: 'V', v: p.Ndc, x: xr }, { id: 'DW', name: 'Phản lực lớp phủ DW', t: 'V', v: p.Ndw, x: xr },
      { id: 'LL', name: 'Phản lực LL+IM+PL', t: 'V', v: p.Nll, x: xr }].concat(earth(p.Hth + p.Hd), [{ id: 'BR', name: 'Lực hãm BR', t: 'H', v: p.Hbr, z: zBR - p.hb }]) };
    S.A = { name: 'A-A: đáy bệ', xc: p.Bb / 2, y0: 0, loads: [
      { id: 'DC', name: 'Bệ mố', t: 'V', v: W.foot, x: p.Bb / 2 }, { id: 'DC', name: 'Tường thân', t: 'V', v: W.thanx, x: xThan }, { id: 'DC', name: 'Tường đỉnh', t: 'V', v: W.du, x: xDu },
      { id: 'DC', name: 'Phản lực DC kết cấu nhịp', t: 'V', v: p.Ndc, x: xr }, { id: 'DW', name: 'Phản lực lớp phủ DW', t: 'V', v: p.Ndw, x: xr },
      { id: 'LL', name: 'Phản lực LL+IM+PL', t: 'V', v: p.Nll, x: xr },
      { id: 'EV', name: 'Đất đắp trên gót bệ EV', t: 'V', v: heel * (H - p.hb) * p.gs, x: p.toe + p.tw + heel / 2 },
      { id: 'VS', name: 'Tải chất thêm đứng VS', t: 'V', v: heel * heq(H) * p.gs, x: p.toe + p.tw + heel / 2 }].concat(earth(H), [{ id: 'BR', name: 'Lực hãm BR', t: 'H', v: p.Hbr, z: zBR }]) };
    return { k: k, H: H, S: S, W: W, heel: heel, xr: xr };
  }
  var GAM = {
    CD1min: { DC: 0.9, DW: 0.65, EH: 1.5, EV: 1, LL: 0, LS: 1.75, VS: 0, BR: 1.75 },
    CD1: { DC: 1.25, DW: 1.5, EH: 1.5, EV: 1.35, LL: 1.75, LS: 1.75, VS: 1.75, BR: 1.75 },
    SD1: { DC: 1, DW: 1, EH: 1, EV: 1, LL: 1, LS: 1, VS: 1, BR: 1 }
  };
  function combine(sec, g) {
    var N = 0, Hh = 0, M = 0, rows = [];
    sec.loads.forEach(function (l) {
      var f = g[l.id], fv = f * l.v;
      if (l.t === 'V') { N += fv; M += fv * (sec.xc - l.x); rows.push([l.name, l.id, l.v, f, fv, l.x, fv * (sec.xc - l.x)]); }
      else { Hh += fv; M += fv * l.z; rows.push([l.name, l.id, l.v, f, fv, l.z, fv * l.z]); }
    });
    return { N: N, H: Hh, M: M, rows: rows };
  }

  /* Bệ mố: phản lực hai hàng cọc (xf, xb tính từ mép trước bệ) và nội lực tại D-D (mép trước tường thân), E-E (mép sau tường thân), trên 1 m bề rộng. M > 0: thớ dưới chịu kéo */
  function be(p, g) {
    var m = model(p), c = combine(m.S.A, g), xc = p.Bb / 2, df = xc - p.xf, db = xc - p.xb;
    var Rb = (c.N * df - c.M) / (df - db), Rf = c.N - Rb;
    var xE = p.toe + p.tw, heel = p.Bb - xE, Hh = m.H - p.hb;
    var Wt = p.toe * p.hb * p.gc, Wh = heel * p.hb * p.gc, We = heel * Hh * p.gs, Vs = heel * heq(m.H) * p.gs;
    var MD = 0, VD = -g.DC * Wt, ME = 0, VE = 0, R = [[p.xf, Rf], [p.xb, Rb]];
    MD = -g.DC * Wt * p.toe / 2;
    R.forEach(function (r) { if (r[0] < p.toe) { MD += r[1] * (p.toe - r[0]); VD += r[1]; } });
    ME = -(g.DC * Wh + g.EV * We + g.VS * Vs) * heel / 2; VE = -(g.DC * Wh + g.EV * We + g.VS * Vs);
    R.forEach(function (r) { if (r[0] > xE) { ME += r[1] * (r[0] - xE); VE += r[1]; } });
    return { N: c.N, H: c.H, M: c.M, Rf: Rf, Rb: Rb, MD: MD, VD: VD, ME: ME, VE: VE, Wt: Wt, Wh: Wh, We: We, Vs: Vs };
  }


const L = 32.4, Bw = 11, NL = 2, IM = 0.33;
const Rt = 145 + 145 * (L - 4.3) / L + 35 * (L - 8.6) / L, R2 = 110 + 110 * (L - 1.2) / L, Rl = 9.3 * L / 2;
const R1 = Math.max(Rt, R2) * (1 + IM) + Rl, Rpl = 3 * 1 * 2 * L / 2;
const qdc = 13.84 * 5 + 0.2 * 11 * 24.5 + 4 + 12, qdw = 0.075 * 10 * 22.5;
const BR1 = Math.max(0.25 * 325, 0.25 * 220, 0.05 * (325 + 9.3 * L), 0.05 * (220 + 9.3 * L));
const P = { Bb: 5.5, hb: 1.5, toe: 1.5, tw: 1.6, Hth: 4, tdu: 0.5, Hd: 2, gs: 18, phi: 30, gc: 24.5, mode: 'ka', xf: 1, xb: 4.5,
  Ndc: qdc * L / 2 / Bw, Ndw: qdw * L / 2 / Bw, Nll: (NL * R1 + Rpl) / Bw, Hbr: NL * BR1 / Bw };
const MD0 = model(P), SA = MD0.S.A, SB = MD0.S.B, SCc = MD0.S.C;
const cmb = function (s, g) { return combine(MD0.S[s], GAM[g]); };
const BA = be(P, GAM.CD1), BAm = be(P, GAM.CD1min), BAs = be(P, GAM.SD1);
function flex(Mu, h, cov, dia, s, fc, fy, Vu) {
  const b = 1000, d = h - cov - dia / 2, As = Math.PI * dia * dia / 4 * b / s, a = As * fy / (0.85 * fc * b);
  const b1 = Math.max(0.65, Math.min(0.85, 0.85 - 0.05 * (fc - 28) / 7)), c = a / b1, et = 0.003 * (d / c - 1);
  const phi = Math.max(0.75, Math.min(0.9, 0.75 + 0.15 * (et - 0.002) / 0.003)), Mn = As * fy * (d - a / 2) / 1e6, Mr = phi * Mn;
  const fr = 0.63 * Math.sqrt(fc), Mcr = fr * b * h * h / 6 / 1e6, Mneed = Math.min(1.2 * Mcr, 1.33 * Mu);
  const dv = Math.max(0.9 * d, 0.72 * h, d - a / 2), Vc = 0.083 * 2 * Math.sqrt(fc) * b * dv / 1000, Vr = 0.9 * Vc;
  return { d: d, As: As, a: a, c: c, b1: b1, et: et, phi: phi, Mn: Mn, Mr: Mr, fr: fr, Mcr: Mcr, Mneed: Mneed, dv: dv, Vr: Vr, Mu: Mu, Vu: Vu };
}
const wl = 3.0, zw = P.Hth + P.Hd, pEH = MD0.k * P.gs * zw, pLS = MD0.k * P.gs * heq(zw);
const MuW = (1.5 * pEH + 1.75 * pLS) * wl * wl / 2, VuW = (1.5 * pEH + 1.75 * pLS) * wl;
const FB = flex(cmb('B', 'CD1').M, 1600, 75, 22, 200, 30, 400, cmb('B', 'CD1').H);
const FW = flex(MuW, 500, 60, 20, 150, 30, 400, VuW);
const FD = flex(BA.MD, 1500, 100, 25, 300, 30, 400, BA.VD);
const FE = flex(-BAm.ME, 1500, 75, 16, 200, 30, 400, -BAm.VE);

function box(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }

GeoAnim.register('ch08_be_mo', {
  bbox: [-3, 8.5, 15, -3.5],
  build: function (S, K) {
    var g = GAM.CD1, B = BA, Bb = P.Bb, xE = P.toe + P.tw, sc = 1.6 / Math.max(B.Rf, B.Rb);
    var foot = S.polygon(box(0, 0, Bb, P.hb), { color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var stem = S.polygon(box(P.toe, P.hb, xE, 4.2), { color: K.green, fill: K.green, fillOpacity: 0.3 });
    var p1 = S.polygon(box(P.xf - 0.4, -2, P.xf + 0.4, 0), { color: K.muted, fill: K.muted, fillOpacity: 0.25, dash: 6 });
    var p2 = S.polygon(box(P.xb - 0.4, -2, P.xb + 0.4, 0), { color: K.muted, fill: K.muted, fillOpacity: 0.25, dash: 6 });
    var uu = '\\ \\text{kN/m}';
    var aN = S.arrow([(P.toe + xE) / 2, 6.2], [(P.toe + xE) / 2, 4.3], { color: K.yellow, width: 5 });
    var lN = S.tex([(P.toe + xE) / 2 + 0.3, 5.6], 'N = ' + S.fmt(B.N, 0), { color: K.yellow, size: 0.85, anchor: 'left' });
    var lM = S.tex([6.6, 7.4], 'M = ' + S.fmt(B.M, 0) + '\\ \\text{kNm/m}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var lH = S.tex([6.6, 6.5], 'H = ' + S.fmt(B.H, 0) + uu, { color: K.orange, size: 0.85, anchor: 'left' });
    var rF = S.arrow([P.xf, -2.1], [P.xf, -2.1 + B.Rf * sc], { color: K.red, width: 5 });
    var rB = S.arrow([P.xb, -2.1], [P.xb, -2.1 + B.Rb * sc], { color: K.red, width: 5 });
    var lRF = S.tex([P.xf, -2.9], 'R_f = ' + S.fmt(B.Rf, 0), { color: K.red, size: 0.85 });
    var lRB = S.tex([P.xb, -2.9], 'R_b = ' + S.fmt(B.Rb, 0), { color: K.red, size: 0.85 });
    var cutD = S.segment([P.toe, -0.3], [P.toe, 1.9], { color: K.teal, width: 3, dash: 6 });
    var cutE = S.segment([xE, -0.3], [xE, 1.9], { color: K.purple, width: 3, dash: 6 });
    var lcD = S.tex([P.toe - 0.1, 2.3], 'D\\!-\\!D', { color: K.teal, size: 0.85, anchor: 'right' });
    var lcE = S.tex([xE + 0.1, 2.3], 'E\\!-\\!E', { color: K.purple, size: 0.85, anchor: 'left' });
    var toe = S.polygon(box(0, 0, P.toe, P.hb), { color: K.teal, fill: K.teal, fillOpacity: 0.5, width: 2.5 });
    var heel = S.polygon(box(xE, 0, Bb, P.hb), { color: K.purple, fill: K.purple, fillOpacity: 0.5, width: 2.5 });
    var wt = S.arrow([P.toe / 2, 3.0], [P.toe / 2, 1.7], { color: K.white, width: 3 });
    var wh = [3.7, 4.5, 5.3].map(function (x) { return S.arrow([x, 3.6], [x, 1.7], { color: K.orange, width: 3 }); });
    var lwh = S.text([4.5, 4.2], 'đất + xe trên gót', { color: K.orange, size: 0.85 });
    var tD = S.tex([8.2, 3.3], 'M_D = ' + S.fmt(B.MD, 0) + '\\ \\text{kNm/m}', { color: K.teal, size: 0.85, anchor: 'left' });
    var tD2 = S.text([8.2, 2.6], 'thớ dưới chịu kéo', { color: K.teal, size: 0.8, anchor: 'left' });
    var tE = S.tex([8.2, 1.3], 'M_E = ' + S.fmt(BAm.ME, 0) + '\\ \\text{kNm/m}', { color: K.purple, size: 0.85, anchor: 'left' });
    var tE2 = S.text([8.2, 0.6], 'thớ trên chịu kéo', { color: K.purple, size: 0.8, anchor: 'left' });
    var tRes1 = S.tex([8.2, -0.7], '\\varphi M_n = ' + S.fmt(FD.Mr, 0) + ' \\ge ' + S.fmt(FD.Mu, 0), { color: K.green, size: 0.8, anchor: 'left' });
    var tRes2 = S.tex([8.2, -1.6], '\\varphi M_n = ' + S.fmt(FE.Mr, 0) + ' \\ge ' + S.fmt(FE.Mu, 0), { color: K.green, size: 0.8, anchor: 'left' });
    S.step('Bệ mố tựa lên hai hàng cọc, và đỡ tường thân ở giữa. Phần nhô ra trước tường gọi là <b>mũi bệ</b>, phần sau là <b>gót bệ</b>.',
      [S.create([p1, p2]), S.create(foot, { delay: 0.5 }), S.create(stem, { delay: 0.9 })]);
    S.step('Tải tại đáy bệ (Cường độ I): $N = ' + S.fmt(B.N, 0) + '$ kN/m, $M = ' + S.fmt(B.M, 0) + '$ kNm/m, $H = ' + S.fmt(B.H, 0) + '$ kN/m.',
      [S.create(aN), S.write([lN, lM, lH], { delay: 0.5 })]);
    S.step('Cân bằng lực đứng và mô men quanh trọng tâm bệ cho hai phản lực cọc: $R_f = ' + S.fmt(B.Rf, 0) + '$ và $R_b = ' + S.fmt(B.Rb, 0) + '$ kN/m.',
      [S.create([rF, rB]), S.write([lRF, lRB], { delay: 0.6 })]);
    S.step('Cắt mũi bệ ở mặt trước tường (<b>D-D</b>): cọc phía trước đẩy lên, trọng lượng mũi đè xuống; mô men $M_D = ' + S.fmt(B.MD, 0) + '$ kNm/m làm <b>căng thớ dưới</b>.',
      [S.fadeOut([lN, lM, lH, aN]), S.create(cutD), S.write(lcD, { delay: 0.4 }), S.fadeIn(toe, { delay: 0.5 }), S.create(wt, { delay: 0.8 }), S.write([tD, tD2], { delay: 1 })]);
    S.step('Cắt gót bệ ở mặt sau tường (<b>E-E</b>): đất và xe đè xuống mạnh; khi tải đứng nhỏ nhất, $M_E = ' + S.fmt(BAm.ME, 0) + '$ kNm/m làm <b>căng thớ trên</b>.',
      [S.fadeOut([toe, wt, cutD, lcD]), S.create(cutE), S.write(lcE, { delay: 0.4 }), S.fadeIn(heel, { delay: 0.5 }), S.lag(S.create(wh), 0.2, 0.8), S.write([lwh, tE, tE2], { delay: 1.2 })]);
    S.step('Kiểm tra thép: thép dưới ở mũi $\\varphi M_n = ' + S.fmt(FD.Mr, 0) + ' \\ge M_u = ' + S.fmt(FD.Mu, 0) + '$; thép trên ở gót $\\varphi M_n = ' + S.fmt(FE.Mr, 0) + ' \\ge M_u = ' + S.fmt(FE.Mu, 0) + '$ kNm/m — đều đạt.',
      [S.write([tRes1, tRes2]), S.indicate([tRes1, tRes2], { delay: 0.8 })]);
    S.step('<b>Tóm lại:</b> bệ làm việc như hai công xôn ngược chiều: mũi bệ cần thép dưới, gót bệ cần thép trên.',
      [S.indicate([tD, tE], { dur: 1.2 })], { wait: 1.5 });
  }
});
})();
