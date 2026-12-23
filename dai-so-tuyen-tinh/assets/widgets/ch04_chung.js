/* ch04_chung.js — Tiện ích dùng chung của Chương 4: vẽ mặt phẳng ax + by + cz = d từ một dòng của ma trận mở rộng. */
(function () {
  'use strict';
  window.CH04 = {
    /* row = [a, b, c, d]; center: điểm (nghiệm) để đặt tâm mảnh phẳng, bỏ trống thì lấy hình chiếu của gốc tọa độ */
    plane: function (S, row, center, L, color, opacity, group) {
      var n = row.slice(0, 3).map(LA.fr), d = LA.fr(row[3]);
      if (n.every(LA.isZero)) return null;
      var u = (LA.isZero(n[0]) && LA.isZero(n[1])) ? [1, 0, 0] : [LA.neg(n[1]), n[0], 0];
      var v = LA.cross(n, u);
      var k = LA.div(d, LA.dot(n, n));
      var p = center ? center : LA.vscale(k, n);
      return LA.plane3(S, p, u, v, L, color, opacity, group);
    }
  };
})();
