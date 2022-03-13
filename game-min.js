(() => {
    const o = ["\u8BD7\u60C5\u753B\u610F", "\u4E00\u56E2\u548C\u6C14", "\u5357\u6765\u5317\u5F80", "\u843D\u82B1\u6D41\u6C34"], t = document.querySelector(".char-cell-group"), n = document.querySelectorAll(".blank-cell-group .cell-item .wrapper");
    let e = [], a = [], c = [], h = [void 0, void 0, void 0, void 0], s = null, f = 0, u = 0, d = 0, v = 0, p = 0, m = 0;
    function r(t) {
        cellW = this.offsetWidth, cellH = this.offsetHeight, d = this.offsetLeft,
            v = this.offsetTop, f = t.touches[0].clientX, u = t.touches[0].clientY,
            p = f - d, m = u - v, this.style.width = cellW / 10 + "rem", this.style.height = cellH / 10 + "rem",
            this.style.position = "fixed", this.style.left = d / 10 + "rem", this.style.top = v / 10 + "rem";
    }
    function i(t) {
        t.preventDefault();
        var e = t.touches[0].clientX, t = t.touches[0].clientY;
        d = e - p, v = t - m, x(this, {
            x: d,
            y: v
        });
    }
    function l(t) {
        var e = n[0].offsetWidth, s = n[0].offsetHeight;
        for (let t = 0; t < c.length; t++) if (void 0 === h[t]) {
            var {
                startX: r,
                startY: i
            } = c[t];
            if ((d > r && d < r + e / 2 && v > i && v < i + s / 2) | (d + e > r + e / 2 && d + e < r + e && v > i && v < i + s / 2)) return x(this, {
                x: r,
                y: i
            }), r = this, i = t, h[i] = {
                char: r.innerHTML,
                el: r
            }, void (h.includes(void 0) || setTimeout(() => {
                !function () {
                    let e = "";
                    return h.forEach(t => {
                        e += t.char;
                    }), o.find(t => t === e);
                }() ? alert("很遗憾，答错了！") : alert("恭喜你，答对了！"), h.forEach(t => {
                    var t = t.el, e = Number(t.dataset.index), {
                        startX: e,
                        startY: s
                    } = a[e];
                    x(t, {
                        x: e,
                        y: s
                    });
                }), h = [], f = 0, u = 0, d = 0, v = 0, p = 0, m = 0;
            }, 1e3));
        }
        var l = Number(this.dataset.index), l = a[l];
        x(this, {
            x: l.startX,
            y: l.startY
        }), this.style.left = l.startX / 10 + "rem", this.style.top = l.startY / 10 + "rem";
    }
    function y(e, s) {
        var r, i;
        for (let t = 0; t < e.length; t++) r = (i = e[t]).offsetLeft, i = i.offsetTop,
            s.push({
                startX: r,
                startY: i
            });
    }
    function g(t, e) {
        return .5 < Math.random() ? -1 : 1;
    }
    function x(t, {
        x: e,
        y: s
    }) {
        t.style.left = e / 10 + "rem", t.style.top = s / 10 + "rem";
    }
    e = function () {
        let e = [];
        return o.forEach(t => {
            e = e.concat(t.split(""));
        }), e.sort(g);
    }();
    {
        let s = "";
        e.forEach((t, e) => {
            s += `<div class="cell-item">
        <div class="wrapper" data-index="${e}">${t}</div>
      </div>`;
        }), t.innerHTML = s;
    }
    s = t.querySelectorAll(".cell-item .wrapper"), y(n, c), console.log(c), y(s, a);
    {
        let e = null;
        for (let t = 0; t < s.length; t++) (e = s[t]).addEventListener("touchstart", r, {
            passive: !1
        }), e.addEventListener("touchmove", i, {
            passive: !1
        }), e.addEventListener("touchend", l, {
            passive: !1
        });
    }
})();