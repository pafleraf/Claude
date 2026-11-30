/* qvSp: lector Hunspell mínimo (SFX/PFX, sufijos encadenados, producto cruzado) para el corrector local. */
(function () {
  var L = {},
    P = {},
    C = {},
    Q = null;
  function fl(s, m) {
    if (!s) return [];
    if (m === "long") {
      var a = [];
      for (var i = 0; i + 1 < s.length; i += 2) a.push(s.substr(i, 2));
      return a;
    }
    if (m === "num") return s.split(",");
    return Array.from(s);
  }
  function has(fs, f, m) {
    if (fs == null) return !1;
    if (m === "long") {
      for (var i = 0; i + 1 < fs.length; i += 2) if (fs[i] === f[0] && fs[i + 1] === f[1]) return !0;
      return !1;
    }
    if (m === "num") return ("," + fs + ",").indexOf("," + f + ",") >= 0;
    return fs.indexOf(f) >= 0;
  }
  function build(aff, dic) {
    var d = { m: "utf", w: new Map(), s: new Map(), p: new Map(), fb: null, ic: [] },
      hd = {},
      ln = aff.split(/\r?\n/);
    for (var k = 0; k < ln.length; k++) {
      var t = ln[k].trim();
      if (!t || t[0] === "#") continue;
      var p = t.split(/\s+/);
      if (p[0] === "FLAG") d.m = p[1] === "long" ? "long" : p[1] === "num" ? "num" : "utf";
      else if (p[0] === "FORBIDDENWORD") d.fb = p[1];
      else if (p[0] === "ICONV" && p.length === 3) d.ic.push([p[1], p[2]]);
      else if ((p[0] === "SFX" || p[0] === "PFX") && p.length >= 4) {
        var key = p[0] + p[1];
        if (!hd[key] && (p[2] === "Y" || p[2] === "N") && /^\d+$/.test(p[3])) {
          hd[key] = p[2] === "Y";
          continue;
        }
        if (p.length < 4) continue;
        var sx = p[0] === "SFX",
          ad = p[3],
          ct = null,
          sl = ad.indexOf("/");
        if (sl >= 0) {
          ct = fl(ad.slice(sl + 1), d.m);
          ad = ad.slice(0, sl);
        }
        if (ad === "0") ad = "";
        var st = p[2] === "0" ? "" : p[2],
          cd = p[4] && p[4] !== "." ? p[4] : null,
          re = null;
        if (cd)
          try {
            re = new RegExp(sx ? cd + "$" : "^" + cd);
          } catch (e) {
            continue;
          }
        var r = { f: p[1], st: st, ad: ad, ct: ct, re: re, x: !!hd[key] },
          mp = sx ? d.s : d.p;
        (mp.get(ad) || mp.set(ad, []).get(ad)).push(r);
      }
    }
    var dl = dic.split(/\r?\n/);
    for (var k = 1; k < dl.length; k++) {
      var e = dl[k];
      if (!e) continue;
      var tb = e.search(/[\t ]/);
      if (tb >= 0) e = e.slice(0, tb);
      var sl = e.indexOf("/", 1),
        w = sl >= 0 ? e.slice(0, sl) : e,
        fs = sl >= 0 ? e.slice(sl + 1) : "";
      if (!w) continue;
      var o = d.w.get(w);
      d.w.set(w, o ? o + (d.m === "num" && o && fs ? "," + fs : fs) : fs);
    }
    return d;
  }
  function root(d, w) {
    var fs = d.w.get(w);
    if (fs === undefined) return !1;
    return !(d.fb && has(fs, d.fb, d.m));
  }
  function two(d, b, of) {
    for (var i = 0; i <= b.length; i++) {
      var rs = d.s.get(b.slice(i));
      if (!rs) continue;
      for (var j = 0; j < rs.length; j++) {
        var r = rs[j];
        if (!r.ct || r.ct.indexOf(of) < 0) continue;
        var rt = b.slice(0, i) + r.st;
        if (!rt || (r.re && !r.re.test(rt))) continue;
        if (has(d.w.get(rt), r.f, d.m)) return !0;
      }
    }
    return !1;
  }
  function cross(d, b, sr) {
    for (var i = 0; i <= b.length; i++) {
      var ps = d.p.get(b.slice(0, i));
      if (!ps) continue;
      for (var j = 0; j < ps.length; j++) {
        var p = ps[j];
        if (!p.x) continue;
        var rt = p.st + b.slice(i);
        if (!rt || (p.re && !p.re.test(rt))) continue;
        var fs = d.w.get(rt);
        if (
          fs !== undefined &&
          has(fs, sr.f, d.m) &&
          (has(fs, p.f, d.m) || (sr.ct && sr.ct.indexOf(p.f) >= 0))
        )
          return !0;
      }
    }
    return !1;
  }
  function ok(d, w) {
    if (root(d, w)) return !0;
    for (var i = 1; i <= w.length; i++) {
      var rs = d.s.get(w.slice(i));
      if (!rs) continue;
      for (var j = 0; j < rs.length; j++) {
        var r = rs[j],
          b = w.slice(0, i) + r.st;
        if (!b || (r.re && !r.re.test(b))) continue;
        var fs = d.w.get(b);
        if (fs !== undefined && has(fs, r.f, d.m) && !(d.fb && has(fs, d.fb, d.m))) return !0;
        if (two(d, b, r.f)) return !0;
        if (r.x && cross(d, b, r)) return !0;
      }
    }
    for (var i = 0; i < w.length; i++) {
      var ps = d.p.get(w.slice(0, i));
      if (!ps) continue;
      for (var j = 0; j < ps.length; j++) {
        var p = ps[j],
          rt = p.st + w.slice(i);
        if (!rt || (p.re && !p.re.test(rt))) continue;
        if (has(d.w.get(rt), p.f, d.m)) return !0;
      }
    }
    return !1;
  }
  function norm(d, w) {
    for (var i = 0; i < d.ic.length; i++) w = w.split(d.ic[i][0]).join(d.ic[i][1]);
    return w;
  }
  function check(w, lg) {
    var d = L[lg];
    if (!d) return null;
    w = norm(d, w);
    var c = C[lg] || (C[lg] = new Map()),
      k = "c" + w;
    if (c.has(k)) return c.get(k);
    var v = ok(d, w);
    if (!v) {
      var lw = w.toLowerCase();
      if (lw !== w) {
        v = ok(d, lw) || ok(d, lw[0].toUpperCase() + lw.slice(1));
      }
    }
    if (c.size > 2e4) c.clear();
    c.set(k, v);
    return v;
  }
  var AB = { es: "abcdefghijklmnopqrstuvwxyzáéíóúüñ", ca: "abcdefghijklmnopqrstuvwxyzàèéíïòóúüç·" };
  var NA = function (s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  };
  function sugg(w, lg) {
    var d = L[lg];
    if (!d) return null;
    var c = C[lg] || (C[lg] = new Map()),
      k = "s" + w;
    if (c.has(k)) return c.get(k);
    if (api.budget <= 0) {
      api.pending = !0;
      return null;
    }
    api.budget--;
    var lw = w.toLowerCase(),
      ab = AB[lg] || AB.es,
      out = new Map(),
      add = function (x, sc) {
        if (x && x !== lw && !out.has(x) && ok(d, x)) out.set(x, sc);
      };
    for (var i = 0; i <= lw.length; i++) {
      var a = lw.slice(0, i),
        b = lw.slice(i);
      if (b) add(a + b.slice(1), 2);
      if (b.length > 1) add(a + b[1] + b[0] + b.slice(2), 1);
      for (var j = 0; j < ab.length; j++) {
        var ch = ab[j];
        if (b)
          add(
            a + ch + b.slice(1),
            NA(ch) === NA(b[0]) ? 0 : /[aeiou]/.test(NA(ch)) && /[aeiou]/.test(NA(b[0])) ? 1.5 : 2,
          );
        add(a + ch + b, 2);
      }
    }
    var r = Array.from(out)
      .sort(function (x, y) {
        return x[1] - y[1] || (x[0][0] === lw[0] ? 0 : 1) - (y[0][0] === lw[0] ? 0 : 1);
      })
      .slice(0, 4)
      .map(function (x) {
        return x[0];
      });
    if (c.size > 2e4) c.clear();
    c.set(k, r);
    return r;
  }
  function b64(s) {
    var bin = atob(s),
      u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  async function gunz(u) {
    var ds = new DecompressionStream("gzip");
    var st = new Blob([u]).stream().pipeThrough(ds);
    return await new Response(st).text();
  }
  async function load(lg) {
    if (L[lg]) return !0;
    if (P[lg]) return P[lg];
    P[lg] = (async function () {
      try {
        var ea = document.getElementById("qvdic-" + lg + "-aff"),
          ed = document.getElementById("qvdic-" + lg + "-dic");
        if (!ea || !ed || typeof DecompressionStream === "undefined") return !1;
        var aff = await gunz(b64(ea.textContent.trim())),
          dic = await gunz(b64(ed.textContent.trim()));
        L[lg] = build(aff, dic);
        C[lg] = new Map();
        Q && Q(lg);
        return !0;
      } catch (e) {
        return !1;
      }
    })();
    return P[lg];
  }
  var api = {
    budget: 20,
    pending: !1,
    ready: function (lg) {
      return !!L[lg];
    },
    load: load,
    check: check,
    sugg: sugg,
    isRoot: function (w, lg) {
      var d = L[lg];
      return !!d && root(d, w);
    },
    isVerb: function (w, lg) {
      var d = L[lg];
      if (!d) return !1;
      for (var i = 1; i <= w.length; i++) {
        var rs = d.s.get(w.slice(i));
        if (!rs) continue;
        for (var j = 0; j < rs.length; j++) {
          var r = rs[j],
            b = w.slice(0, i) + r.st;
          if (!/(?:ar|er|ir|ír)$/.test(b) || (r.re && !r.re.test(b))) continue;
          if (has(d.w.get(b), r.f, d.m)) return !0;
        }
      }
      return !1;
    },
    rootHas: function (w, f, lg) {
      var d = L[lg];
      return !!d && has(d.w.get(w), f, d.m);
    },
    onload: function (f) {
      Q = f;
    },
    _build: function (lg, aff, dic) {
      L[lg] = build(aff, dic);
      C[lg] = new Map();
    },
  };
  (typeof globalThis !== "undefined" ? globalThis : window).qvSp = api;
})();
