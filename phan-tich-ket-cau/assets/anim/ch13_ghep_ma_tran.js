/* Hoạt hình ch13: ghép ma trận độ cứng của hai phần tử dầm vào ma trận tổng thể theo mã số bậc tự do */
GeoAnim.register('ch13_ghep_ma_tran', {
  bbox: [-8, 4.8, 8, -4.8],
  build: function (S, K) {
    var e1 = [3, 4, 5, 1], e2 = [5, 1, 6, 2];          // mã số: phần tử 1 (A→B), phần tử 2 (B→C)
    var cs = 0.62, gx = -0.6, gy = 2.9, gs = 1.0;     // ô phần tử, gốc ma trận tổng thể (góc trên trái), ô tổng thể
    function box(x, y, s) { return [[x, y], [x + s, y], [x + s, y - s], [x, y - s]]; }
    function elemOrigin(k) { return k === 0 ? [-7.6, 2.9] : [-7.6, -1.0]; }
    var cells = [[], []], heads = [];
    [e1, e2].forEach(function (codes, k) {
      var o = elemOrigin(k), col = k === 0 ? K.blue : K.orange;
      heads.push(S.tex([o[0] + 2 * cs, o[1] + 0.45], 'k^{(' + (k + 1) + ')}', { color: col, size: 0.9 }));
      codes.forEach(function (c, i) {
        heads.push(S.tex([o[0] - 0.3, o[1] - cs * (i + 0.5)], String(c), { color: col, size: 0.7 }));
        heads.push(S.tex([o[0] + cs * (i + 0.5), o[1] - cs * 4 - 0.3], String(c), { color: col, size: 0.7 }));
        codes.forEach(function (d, j) {
          var p = S.polygon(box(o[0] + cs * j, o[1] - cs * i, cs), { color: col, width: 1.5, fill: col, fillOpacity: 0.45 });
          p.to = box(gx + gs * (d - 1), gy - gs * (c - 1), gs);
          cells[k].push(p);
        });
      });
    });
    var grid = [], gl = [];
    for (var i = 0; i < 6; i++) {
      gl.push(S.tex([gx - 0.35, gy - gs * (i + 0.5)], String(i + 1), { color: K.grey, size: 0.75 }));
      gl.push(S.tex([gx + gs * (i + 0.5), gy + 0.35], String(i + 1), { color: K.grey, size: 0.75 }));
      for (var j = 0; j < 6; j++) grid.push(S.polygon(box(gx + gs * j, gy - gs * i, gs), { color: K.grid, width: 1 }));
    }
    var lK = S.tex([gx + 3 * gs, gy + 1.0], 'K\\ (6 \\times 6)', { size: 0.95 });
    var ff = S.polygon(box(gx, gy, 2 * gs), { color: K.yellow, width: 3.5 });
    var lff = S.tex([gx + 1, gy - 2.45], 'K_{ff}', { color: K.yellow, size: 0.95 });
    var note = S.tex([2.4, -3.9], '\\text{ô có hai màu: cộng hai phần tử}', { color: K.green, size: 0.8 });
    S.step('Dầm hai nhịp có hai phần tử. Mã số: tự do trước ($\\theta_B = 1$, $\\theta_C = 2$), bị giữ sau ($v_A = 3$, $\\theta_A = 4$, $v_B = 5$, $v_C = 6$). Ma trận phần tử 1 mang mã số $[3, 4, 5, 1]$, phần tử 2 mang $[5, 1, 6, 2]$.',
      [S.lag(S.fadeIn(cells[0].concat(cells[1])), 0.01), S.write(heads, { delay: 0.4 })]);
    S.step('Ma trận tổng thể có cỡ bằng tổng số bậc tự do, $6 \\times 6$, ban đầu toàn số 0.',
      [S.create(grid, { dur: 0.8 }), S.write(gl.concat([lK]), { delay: 0.5 })]);
    S.step('Mỗi ô của $k^{(1)}$ đi tới hàng và cột mang đúng mã số của nó. Ví dụ ô ở hàng mã 1, cột mã 1 là $4EI/L_1$ của đầu $B$.',
      cells[0].map(function (p, n) { return S.set(p, { pts: p.to }, { dur: 1.4, delay: n * 0.03 }); }));
    S.step('Làm tương tự với $k^{(2)}$. Những ô mà cả hai phần tử cùng gửi tới (mã 1 và 5, chung nút $B$) được <b>cộng</b> lại: nút $B$ cứng gấp đôi vì có hai phần tử quy tụ.',
      cells[1].map(function (p, n) { return S.set(p, { pts: p.to, fillOpacity: 0.3 }, { dur: 1.4, delay: n * 0.03 }); }).concat([S.write(note, { delay: 1.6 })]));
    S.step('Vì đánh số tự do trước, khối $2 \\times 2$ góc trên trái là $K_{ff}$. Chỉ cần giải $K_{ff} D_f = P_f - P_F$ để có hai góc xoay; phần còn lại của $K$ dùng để tính phản lực.',
      [S.create(ff), S.write(lff, { delay: 0.6 })], { wait: 1.5 });
  }
});
