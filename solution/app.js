(function () {
  "use strict";

  var PERIOD = 2400;
  var TAU = Math.PI * 2;
  var C = TAU * 30;

  var LOADERS = [
    { id: "orbit-dots", name: "轨道三点", family: "orbit", formula: "θᵢ = 360°·u + 120°·i，r = 30", elems: 4,
      desc: "三颗卫星绕核心匀速公转，相位各差 120°；u = (t mod 2400) / 2400。" },
    { id: "dash-ring", name: "半环扫描", family: "ring", formula: "rot = 720°·u，dashoffset = −C·u", elems: 2,
      desc: "半周长虚线环随 u 旋转两周并反向偏移；C = 2π·30 ≈ 188.496，dasharray = 94.25 94.25。" },
    { id: "pulse-rings", name: "脉冲涟漪", family: "pulse", formula: "r = 8 + 28·wrap(u + i/3)，o = 1 − wrap(u + i/3)", elems: 3,
      desc: "三圈涟漪依次自内向外扩散并线性淡出，相位各差 1/3。" },
    { id: "bars", name: "五柱律动", family: "bars", formula: "h = 14 + 38·|sin(π·(2u + 0.15i))|", elems: 5,
      desc: "五根圆角柱以两倍于 u 的频率起伏，相邻相位差 0.15，底边对齐 y = 82。" },
    { id: "comet", name: "彗星尾迹", family: "comet", formula: "phaseₖ = wrap(u − 0.03k)，rₖ = 3.5 − 0.3k", elems: 7,
      desc: "彗星头绕轨公转，尾迹 6 圆依次滞后 3% 相位并逐级缩小、变淡。" },
    { id: "grid-wave", name: "九宫波动", family: "grid", formula: "v = 0.5 + 0.5·sin(2π·(2u − 0.1(i+j)))", elems: 9,
      desc: "3×3 圆角方块按行列相位衰减波动：o = 0.25 + 0.75v，s = 0.8 + 0.3v。" }
  ];

  function loaderOf(id) {
    for (var i = 0; i < LOADERS.length; i++) if (LOADERS[i].id === id) return LOADERS[i];
    return LOADERS[0];
  }

  function q3(x) { return Math.round(x * 1000); }
  function wrap01(x) { return x - Math.floor(x); }
  function $(id) { return document.getElementById(id); }
  function fx(v, d) { return (v / 1000).toFixed(d); }

  // quantised state vector (integers, x1000) — identical ordering in tools/verify.py
  function paramsAt(id, t) {
    var u = wrap01(t / PERIOD);
    var out = [], i;
    if (id === "orbit-dots") {
      for (i = 0; i < 3; i++) {
        var a = TAU * (u + i / 3);
        out.push(q3(50 + 30 * Math.cos(a)), q3(50 + 30 * Math.sin(a)));
      }
    } else if (id === "dash-ring") {
      out.push(q3(720 * u), q3(-C * u));
    } else if (id === "pulse-rings") {
      for (i = 0; i < 3; i++) {
        var p = wrap01(u + i / 3);
        out.push(q3(8 + 28 * p), q3(1 - p));
      }
    } else if (id === "bars") {
      for (i = 0; i < 5; i++) {
        out.push(q3(14 + 38 * Math.abs(Math.sin(Math.PI * (2 * u + i * 0.15)))));
      }
    } else if (id === "comet") {
      for (i = 0; i <= 6; i++) {
        var ph = wrap01(u - i * 0.03);
        var an = TAU * ph;
        out.push(q3(50 + 30 * Math.cos(an)), q3(50 + 30 * Math.sin(an)));
      }
    } else if (id === "grid-wave") {
      for (i = 0; i < 9; i++) {
        var v = 0.5 + 0.5 * Math.sin(TAU * (2 * u - (Math.floor(i / 3) + (i % 3)) * 0.1));
        out.push(q3(0.25 + 0.75 * v), q3(0.8 + 0.3 * v));
      }
    }
    return out;
  }

  // inner SVG markup (no outer <svg>) for a loader at time t
  function bodyOf(id, t) {
    var v = paramsAt(id, t);
    var s = "", i;
    if (id === "orbit-dots") {
      s += '<circle class="guide" cx="50" cy="50" r="30"/>';
      s += '<circle class="core" cx="50" cy="50" r="5"/>';
      for (i = 0; i < 3; i++) {
        s += '<circle class="dot d' + i + '" cx="' + fx(v[2 * i], 2) + '" cy="' + fx(v[2 * i + 1], 2) + '" r="4.5"/>';
      }
    } else if (id === "dash-ring") {
      s += '<circle class="track" cx="50" cy="50" r="30"/>';
      s += '<circle class="ring" cx="50" cy="50" r="30" stroke-dasharray="94.25 94.25" stroke-dashoffset="' +
        fx(v[1], 2) + '" transform="rotate(' + fx(v[0], 1) + ' 50 50)"/>';
    } else if (id === "pulse-rings") {
      for (i = 0; i < 3; i++) {
        s += '<circle class="pulse p' + i + '" cx="50" cy="50" r="' + fx(v[2 * i], 2) + '" opacity="' + fx(v[2 * i + 1], 3) + '"/>';
      }
    } else if (id === "bars") {
      for (i = 0; i < 5; i++) {
        var h = v[i] / 1000;
        s += '<rect class="bar" x="' + (20 + i * 13) + '" y="' + (82 - h).toFixed(2) + '" width="8" height="' + fx(v[i], 2) + '" rx="4"/>';
      }
    } else if (id === "comet") {
      for (i = 0; i <= 6; i++) {
        var o = i === 0 ? 1 : (1 - i / 7) * 0.8;
        s += '<circle class="tail t' + i + '" cx="' + fx(v[2 * i], 2) + '" cy="' + fx(v[2 * i + 1], 2) + '" r="' + (3.5 - 0.3 * i).toFixed(2) + '" opacity="' + o.toFixed(3) + '"/>';
      }
    } else if (id === "grid-wave") {
      for (i = 0; i < 9; i++) {
        var col = i % 3, row = Math.floor(i / 3);
        var size = 16 * (v[2 * i + 1] / 1000);
        var cx = 26 + col * 24, cy = 26 + row * 24;
        s += '<rect class="cell" x="' + (cx - size / 2).toFixed(2) + '" y="' + (cy - size / 2).toFixed(2) +
          '" width="' + size.toFixed(2) + '" height="' + size.toFixed(2) + '" rx="4" opacity="' + fx(v[2 * i], 3) + '"/>';
      }
    }
    return s;
  }

  function svgOf(id, t) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" data-loader="' + id + '">' + bodyOf(id, t) + "</svg>";
  }

  function spriteSVG() {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n';
    for (var i = 0; i < LOADERS.length; i++) {
      var ld = LOADERS[i];
      s += '  <symbol id="ld-' + ld.id + '" viewBox="0 0 100 100">' + bodyOf(ld.id, 0) + "</symbol>\n";
    }
    return s + "</svg>\n";
  }

  function digestString() {
    var parts = [];
    for (var t = 0; t < PERIOD; t += 60) {
      for (var i = 0; i < LOADERS.length; i++) {
        parts.push(t + ":" + LOADERS[i].id + ":" + paramsAt(LOADERS[i].id, t).join(","));
      }
    }
    return parts.join(";");
  }

  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ("00000000" + h.toString(16)).slice(-8);
  }

  // ---------- state ----------
  var S = { t: 0, playing: true, speed: 1, loader: "orbit-dots", theme: "dark", reduce: false };

  var q = new URLSearchParams(location.search);
  if (q.get("loader") && loaderOf(q.get("loader")).id === q.get("loader")) S.loader = q.get("loader");
  var freezeT = q.has("t") ? parseFloat(q.get("t")) : null;
  if (freezeT !== null && isFinite(freezeT)) { S.t = ((freezeT % PERIOD) + PERIOD) % PERIOD; S.playing = false; }
  if (q.get("reduce") === "1") S.reduce = true;
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches && freezeT === null) S.reduce = true;
  } catch (e) {}

  function updateChrome() {
    var ld = loaderOf(S.loader);
    $("caption").textContent = ld.name;
    $("formula").textContent = ld.formula;
    $("loaderTag").textContent = ld.id;
    $("specFamily").textContent = ld.family;
    $("specCount").textContent = String(ld.elems);
    $("specDesc").textContent = ld.desc;
    $("timecode").textContent = "t = " + (S.t / 1000).toFixed(3) + " s";
    $("playState").textContent = S.reduce ? "减少动态：定格" : (S.playing ? "播放" : "暂停");
    $("btn-play").textContent = S.playing ? "⏸ 暂停" : "▶ 播放";
    $("scrub").value = String(Math.round(S.t));
    Array.prototype.forEach.call(document.querySelectorAll("#loaderTabs .tab"), function (b) {
      b.classList.toggle("active", b.getAttribute("data-loader") === S.loader);
    });
    Array.prototype.forEach.call(document.querySelectorAll("#speedRow button"), function (b) {
      b.classList.toggle("active", parseFloat(b.getAttribute("data-speed")) === S.speed);
    });
  }

  function render() {
    $("stage").innerHTML = svgOf(S.loader, S.t);
    updateChrome();
    syncDiag();
  }

  // ---------- loop ----------
  var lastTs = 0;
  function tick(ts) {
    if (S.playing && !S.reduce) {
      if (!lastTs) lastTs = ts;
      var dt = Math.min(80, ts - lastTs);
      lastTs = ts;
      S.t = (S.t + dt * S.speed) % PERIOD;
      $("stage").innerHTML = svgOf(S.loader, S.t);
      $("timecode").textContent = "t = " + (S.t / 1000).toFixed(3) + " s";
      $("scrub").value = String(Math.round(S.t));
    } else {
      lastTs = 0;
    }
    window.requestAnimationFrame(tick);
  }

  function togglePlay() {
    if (S.reduce) S.reduce = false, ($("chk-reduce").checked = false);
    S.playing = !S.playing;
    lastTs = 0;
    render();
  }

  function setLoader(id) {
    S.loader = loaderOf(id).id;
    render();
  }

  // ---------- wiring ----------
  Array.prototype.forEach.call(document.querySelectorAll("#loaderTabs .tab"), function (b) {
    b.addEventListener("click", function () { setLoader(b.getAttribute("data-loader")); });
  });
  $("btn-play").addEventListener("click", togglePlay);
  $("btn-reset").addEventListener("click", function () { S.t = 0; lastTs = 0; render(); });
  $("scrub").addEventListener("input", function () {
    S.t = Math.max(0, Math.min(PERIOD - 1, parseFloat($("scrub").value) || 0));
    S.playing = false;
    lastTs = 0;
    render();
  });
  Array.prototype.forEach.call(document.querySelectorAll("#speedRow button"), function (b) {
    b.addEventListener("click", function () {
      S.speed = parseFloat(b.getAttribute("data-speed"));
      updateChrome();
      syncDiag();
    });
  });
  $("chk-theme").addEventListener("change", function () {
    S.theme = $("chk-theme").checked ? "light" : "dark";
    document.body.setAttribute("data-theme", S.theme);
    syncDiag();
  });
  $("chk-reduce").addEventListener("change", function () {
    S.reduce = $("chk-reduce").checked;
    lastTs = 0;
    render();
  });
  $("btn-copy").addEventListener("click", function () {
    var svg = svgOf(S.loader, S.t);
    window.__app.lastCopy = svg;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        var pr = navigator.clipboard.writeText(svg);
        if (pr && pr.catch) pr.catch(function () {});
      }
    } catch (e) {}
    $("copyStatus").textContent = "已复制 " + svg.length + " 字符（" + S.loader + " @ " + Math.round(S.t) + " ms）";
  });
  $("btn-sprite").addEventListener("click", function () {
    var s = spriteSVG();
    window.__app.lastSprite = s;
    try {
      var blob = new Blob([s], { type: "image/svg+xml" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "loader-sprite.svg";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 800);
    } catch (e) {}
    $("copyStatus").textContent = "Sprite 已生成：" + LOADERS.length + " 个 symbol，" + s.length + " 字符";
  });

  window.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" && e.target.type !== "range" && e.target.type !== "checkbox") return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    else if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
      e.preventDefault();
      S.t = ((S.t + (e.code === "ArrowLeft" ? -30 : 30)) % PERIOD + PERIOD) % PERIOD;
      S.playing = false;
      lastTs = 0;
      render();
    }
  });

  function diag() {
    return {
      t: S.t, loader: S.loader, playing: S.playing, speed: S.speed, theme: S.theme, reduce: S.reduce,
      scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth,
      errors: window.__consoleErrors || 0
    };
  }

  function syncDiag() {
    if (q.get("diag") === "1") $("diagFlag").textContent = JSON.stringify(diag());
  }

  window.__app = {
    ready: true,
    PERIOD: PERIOD,
    loaders: function () { return LOADERS.map(function (l) { return l.id; }); },
    paramsAt: paramsAt,
    aggHash: function () { return fnv1a(digestString()); },
    svgOf: svgOf,
    spriteSVG: spriteSVG,
    state: function () { return { t: S.t, loader: S.loader, playing: S.playing, speed: S.speed, theme: S.theme, reduce: S.reduce }; },
    setLoader: setLoader,
    setTime: function (t) { S.t = ((t % PERIOD) + PERIOD) % PERIOD; S.playing = false; lastTs = 0; render(); },
    setSpeed: function (s) { S.speed = s; updateChrome(); },
    play: function () { if (!S.playing) togglePlay(); },
    pause: function () { if (S.playing) togglePlay(); },
    diag: diag,
    lastCopy: null,
    lastSprite: null
  };

  // boot
  $("chk-reduce").checked = S.reduce;
  document.body.setAttribute("data-theme", S.theme);
  render();
  window.requestAnimationFrame(tick);
})();
