(function () {
  var D = window.PORTFOLIO_DATA;
  if (!D) return;

  var P = D.projects;
  var S = D.services;
  var X = D.experience;
  var M = D.motionItems;
  var T = D.thumbnails;

  // --- Display name auto-fit ---
  (function () {
    var n = document.querySelector(".name");
    if (!n) return;
    function fit() {
      n.style.fontSize = "";
      n.style.display = "inline-block";
      var max = n.parentNode.clientWidth;
      for (var i = 0; i < 3; i++) {
        var fs = parseFloat(getComputedStyle(n).fontSize);
        var w = n.offsetWidth - 0.02 * fs;
        if (w > 0) n.style.fontSize = (fs * max / w).toFixed(2) + "px";
      }
      n.style.display = "";
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
    addEventListener("resize", fit);
  })();

  // --- Project card helper ---
  function projectCardHTML(p, i) {
    var bgStyle = p.coverImg
      ? "url('" + p.coverImg + "') " + (p.coverBg.indexOf("top center") !== -1 ? "top center" : "center") + "/cover no-repeat"
      : p.coverBg;
    return (
      '<a class="card" href="#case-' + i + '" data-k="' + p.category + '">' +
        '<div class="thumb" style="background:' + bgStyle + '">' +
          (p.category === "real" ? '<span class="badge">Real project</span>' : "") +
          (p.hasCover ? "" : p.title.split(" – ")[0]) +
        "</div>" +
        "<h4>" + p.title + "</h4>" +
        '<div class="tags"><span>' + p.type + "</span><span>" + p.tag + "</span></div>" +
      "</a>"
    );
  }

  var g = document.getElementById("grid");
  if (g) g.innerHTML = P.map(projectCardHTML).join("");

  var hgrid = document.getElementById("hgrid");
  if (hgrid) {
    hgrid.innerHTML = D.homeProjectIndices
      .filter(function (i) { return P[i]; })
      .map(function (i) { return projectCardHTML(P[i], i); })
      .join("");
  }

  var tabs = document.getElementById("tabs");
  if (tabs && g) {
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      [].forEach.call(tabs.children, function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      [].forEach.call(g.children, function (c) {
        c.hidden = !(b.dataset.f === "all" || c.dataset.k === b.dataset.f);
      });
    });
  }

  // --- Skills Accordion ---
  var a = document.getElementById("acc");
  if (a) {
    a.innerHTML = S.map(function (s, i) {
      return (
        '<div class="row' + (i ? "" : " open") + '">' +
          '<button class="acc" aria-expanded="' + (!i) + '">' +
            '<div class="t"><span>' + s.title + '</span><span class="x" aria-hidden="true"></span></div>' +
            '<div class="d">' + s.desc + "</div>" +
            '<i class="pv" style="background:' + s.bg + '">' + s.preview + "</i>" +
          "</button>" +
        "</div>"
      );
    }).join("");

    a.addEventListener("click", function (e) {
      var b = e.target.closest(".acc");
      if (!b) return;
      var r = b.parentNode;
      var o = r.classList.contains("open");
      [].forEach.call(a.children, function (c) {
        c.classList.remove("open");
        c.firstChild.setAttribute("aria-expanded", "false");
      });
      if (!o) {
        r.classList.add("open");
        b.setAttribute("aria-expanded", "true");
      }
    });

    a.addEventListener("mousemove", function (e) {
      var r = e.target.closest(".row");
      if (!r) return;
      var b = r.getBoundingClientRect();
      var x = e.clientX - b.left;
      var y = e.clientY - b.top;
      r.style.setProperty("--mx", x + "px");
      r.style.setProperty("--my", y + "px");
      r.style.setProperty("--px", ((x / b.width - 0.5) * 36).toFixed(1) + "px");
      r.style.setProperty("--py2", ((y / b.height - 0.5) * 18).toFixed(1) + "px");
    });
  }

  // --- Experience ---
  var xp = document.getElementById("xp");
  var pk = document.getElementById("peek");
  if (xp) {
    xp.innerHTML = X.map(function (x, i) {
      return '<div class="xp" data-i="' + i + '"><div><b>' + x.company + "</b><span>" + x.role + "</span></div><em>" + x.period + "</em></div>";
    }).join("");
    if (pk) {
      xp.addEventListener("mousemove", function (e) {
        var r = e.target.closest(".xp");
        if (!r) { pk.style.opacity = 0; return; }
        var x = X[r.dataset.i];
        pk.style.background = x.bg;
        pk.textContent = x.badge;
        pk.style.left = (e.clientX - 85) + "px";
        pk.style.top = (e.clientY - 130) + "px";
        pk.style.opacity = 1;
      });
      xp.addEventListener("mouseleave", function () { pk.style.opacity = 0; });
    }
  }

  // --- Mobile Nav & Scroll Spy ---
  var nl = document.querySelectorAll("nav ul a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          [].forEach.call(nl, function (l) {
            l.setAttribute("aria-current", l.getAttribute("href") === "#" + e.target.id);
          });
        }
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    ["service", "tools", "experience", "contact"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  var nv = document.getElementById("nav");
  var mb = nv ? nv.querySelector(".menu") : null;
  function cm(o) {
    if (!nv || !mb) return;
    nv.classList.toggle("open", o);
    mb.setAttribute("aria-expanded", o);
    mb.setAttribute("aria-label", o ? "Close menu" : "Open menu");
  }
  if (mb) mb.addEventListener("click", function () { cm(!nv.classList.contains("open")); });
  if (nv) {
    nv.querySelector("ul").addEventListener("click", function (e) {
      if (e.target.closest("a")) cm(false);
    });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") cm(false); });

  // --- Lightbox Focus Management Helper ---
  function setupModal(modalEl, closeBtn, onClose) {
    var lastFocus = null;
    function open(triggerEl) {
      lastFocus = triggerEl || document.activeElement;
      modalEl.hidden = false;
      closeBtn.focus();
    }
    function close() {
      if (modalEl.hidden) return;
      modalEl.hidden = true;
      if (onClose) onClose();
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
      lastFocus = null;
    }
    closeBtn.addEventListener("click", close);
    modalEl.addEventListener("click", function (e) { if (e.target === modalEl) close(); });
    modalEl.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") {
        var focusables = modalEl.querySelectorAll('button, [href], video[controls], [tabindex]:not([tabindex="-1"])');
        var list = [].filter.call(focusables, function (el) { return !el.hidden && el.offsetParent !== null; });
        if (!list.length) return;
        var first = list[0], last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    return { open: open, close: close };
  }

  // --- Video / Motion Lightbox ---
  var lb = document.getElementById("lb");
  var lv = document.getElementById("lbv");
  var lbf = document.getElementById("lbf");
  var lbfImg = document.getElementById("lbf-img");
  var lbfTitle = document.getElementById("lbf-title");

  var videoModal = setupModal(lb, document.getElementById("lbx"), function () {
    lv.pause();
    lv.removeAttribute("src");
    lv.load();
    lv.hidden = false;
    if (lbf) lbf.hidden = true;
  });

  function openMedia(item, triggerEl) {
    if (item.videoUrl) {
      if (lbf) lbf.hidden = true;
      lv.hidden = false;
      lv.src = item.videoUrl;
      lv.poster = item.poster;
      videoModal.open(triggerEl);
      lv.play().catch(function () {});
    } else {
      lv.hidden = true;
      lv.pause();
      lv.removeAttribute("src");
      if (lbf && lbfImg && lbfTitle) {
        lbfImg.src = item.poster;
        lbfImg.alt = item.title;
        lbfTitle.textContent = item.title + " (" + item.duration + ") — Video asset unavailable in static preview";
        lbf.hidden = false;
      }
      videoModal.open(triggerEl);
    }
  }

  // --- Unified Video Grid Renderer (replaces 4 duplicated blocks) ---
  function renderVideoGrid(el, indices) {
    if (!el) return;
    el.innerHTML = indices.map(function (i) {
      var m = M[i];
      if (!m) return "";
      return (
        '<button class="card vcard" type="button" data-i="' + i + '" aria-label="Play ' + m.title + '">' +
          '<span class="vthumb" style="--r:' + m.aspect + '">' +
            '<img alt="" src="' + m.poster + '" loading="lazy">' +
            (m.videoUrl ? '<video muted loop playsinline preload="none" poster="' + m.poster + '"></video>' : "") +
            '<span class="play" aria-hidden="true">▶</span>' +
          "</span>" +
          '<span class="tt">' + m.title + "</span>" +
          '<span class="tags"><span>' + m.type + "</span>" + (m.duration ? "<span>" + m.duration + "</span>" : "") + "</span>" +
        "</button>"
      );
    }).join("");

    el.addEventListener("click", function (e) {
      var c = e.target.closest(".vcard");
      if (!c) return;
      var v = c.querySelector("video");
      if (v) v.pause();
      openMedia(M[c.dataset.i], c);
    });

    el.addEventListener("mouseenter", function (e) {
      var c = e.target.closest(".vcard");
      if (!c) return;
      var m = M[c.dataset.i];
      var v = c.querySelector("video");
      if (v && m && m.videoUrl) {
        if (!v.getAttribute("src")) v.src = m.videoUrl;
        v.play().catch(function () {});
      }
    }, true);

    el.addEventListener("mouseleave", function (e) {
      var c = e.target.closest(".vcard");
      if (!c) return;
      var v = c.querySelector("video");
      if (v) v.pause();
    }, true);
  }

  var motionIndices = [];
  M.forEach(function (m, i) { if (m.section === "motion") motionIndices.push(i); });

  renderVideoGrid(document.getElementById("vgrid"), motionIndices);
  renderVideoGrid(document.getElementById("hvgrid"), D.homeMotionIndices);
  renderVideoGrid(document.getElementById("hvegrid"), D.homeVeIndices);
  renderVideoGrid(document.getElementById("vegrid"), D.allVeIndices);

  // --- Image Lightbox ---
  var l2 = document.getElementById("lb2");
  var l2i = document.getElementById("lb2i");
  var imgModal = setupModal(l2, document.getElementById("lb2x"), function () {
    l2i.removeAttribute("src");
  });

  // --- Thumbnails Carousel & Grid ---
  function tc(t, i) {
    return (
      '<article class="tc">' +
        '<div class="tch"><div><h4>' + t.title + "</h4><p>" + t.category + "</p></div>" +
        '<button class="tgo" type="button" data-t="' + i + '" aria-label="View ' + t.title + ' full size">↗</button></div>' +
        '<div class="tci"><img alt="' + t.title + '" src="' + t.src + '" data-t="' + i + '" loading="lazy"></div>' +
      "</article>"
    );
  }

  function tcard(t, i) {
    return (
      '<button class="card tcard" type="button" data-t="' + i + '" aria-label="View ' + t.title + '">' +
        '<span class="thumb" style="padding:0;aspect-ratio:' + t.aspect + '">' +
          '<img alt="" src="' + t.src + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">' +
        "</span>" +
        '<span class="tt">' + t.title + "</span>" +
        '<span class="tags"><span>' + t.category + "</span></span>" +
      "</button>"
    );
  }

  if (T.length) {
    document.getElementById("thumb-home").hidden = false;
    document.getElementById("nav-thumb").hidden = false;
    var trk = document.getElementById("htgrid");
    trk.innerHTML = T.slice(0, 4).map(tc).join("");

    var pv = document.getElementById("tprev");
    var nx = document.getElementById("tnext");
    var paused = false;

    function stp() { return trk.children[0].offsetWidth + 24; }
    pv.addEventListener("click", function () { trk.scrollBy({ left: -stp(), behavior: "smooth" }); });
    nx.addEventListener("click", function () {
      var end = trk.scrollLeft + trk.clientWidth >= trk.scrollWidth - 4;
      end ? trk.scrollTo({ left: 0, behavior: "smooth" }) : trk.scrollBy({ left: stp(), behavior: "smooth" });
    });
    ["mouseenter", "focusin", "touchstart"].forEach(function (v) {
      trk.parentNode.addEventListener(v, function () { paused = true; });
    });
    ["mouseleave", "focusout", "touchend"].forEach(function (v) {
      trk.parentNode.addEventListener(v, function () { setTimeout(function () { paused = false; }, 2500); });
    });
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
      setInterval(function () {
        if (!paused && !document.hidden && !document.getElementById("thumb-home").hidden) nx.click();
      }, 3200);
    }
    document.getElementById("tgrid").innerHTML = T.map(tcard).join("");
  }

  ["htgrid", "tgrid"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", function (e) {
      var c = e.target.closest("[data-t]");
      if (!c) return;
      var t = T[c.dataset.t];
      if (!t) return;
      l2i.src = t.src;
      l2i.alt = t.title;
      imgModal.open(c);
    });
  });

  // --- Case Study Renderer ---
  function flowchart(a) {
    var n = a.length;
    var h = '<div class="fc">';
    a.forEach(function (t, j) {
      var e = j === 0 || j === n - 1;
      var d = 'style="--d:' + (j * 0.1) + 's"';
      var p = t.split(" or ");
      var node;
      if (p.length === 2 && !e) {
        node = '<div class="fg">' + p.map(function (q, k) {
          q = q.charAt(0).toUpperCase() + q.slice(1);
          return (k ? "<i>or</i>" : "") + '<div class="fn" ' + d + ">" + q + "</div>";
        }).join("") + "</div>";
      } else {
        node = '<div class="fn' + (e ? " fe" : "") + '" ' + d + ">" + (e ? "" : "<b>" + j + "</b>") + t + "</div>";
      }
      h += (j ? '<div class="fa"></div>' : "") + node;
    });
    return h + "</div>";
  }

  function renderCase(i) {
    if (isNaN(i) || i < 0 || i >= P.length) {
      location.hash = "#ui-design";
      return;
    }
    var p = P[i];
    var x = p.caseStudy || {};
    var n = p.title.split(" – ")[0];
    function H(t) { return '<h3 class="ch">' + t + "</h3>"; }
    function pills(a) { return '<div class="pl">' + a.map(function (t) { return '<span class="pill">' + t + "</span>"; }).join("") + "</div>"; }

    var h =
      '<h2 class="ct">' + n + "</h2>" +
      '<p class="cs">' + p.type + (p.category === "real" ? " · Real project" : "") + "</p>" +
      '<div class="cm"><div><span>Role</span>' + p.role + "</div><div><span>Tools</span>" + p.tools + "</div><div><span>Type</span>" + p.type + "</div></div>" +
      (p.coverImg
        ? '<img class="chero" alt="' + n + ' designs" src="' + p.coverImg + '">'
        : '<div class="chero" style="background:' + p.coverBg + '">' + n + "</div>") +
      H("Project overview") + '<p class="cp">' + p.overview + "</p>";

    if (x.brief) {
      h += H("Design brief and goals") + '<p class="cp">' + x.brief + '</p><ul class="gl">' +
        x.goals.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>";
    }

    h += H("My design process") + '<div class="steps">' +
      p.process.map(function (s, j) {
        return '<div class="st"><b>0' + (j + 1) + "</b><div><h4>" + s.title + "</h4><p>" + s.desc + "</p></div></div>";
      }).join("") + "</div>";

    if (x.ia) h += H("Information architecture") + pills(x.ia) + H("User flow") + flowchart(x.flow);

    if (x.decisions) {
      h += H("Key design decisions") + '<div class="steps">' +
        x.decisions.map(function (s, j) {
          return '<div class="st"><b>0' + (j + 1) + "</b><div><h4>" + s[0] + "</h4><p>" + s[1] + "</p></div></div>";
        }).join("") + "</div>";
    }

    if (x.palette) {
      h += H("Design system") + '<div class="pl">' +
        x.palette.map(function (c) { return '<span class="sw"><i style="background:' + c + '"></i>' + c + "</span>"; }).join("") +
        '</div><p class="cp" style="margin-top:14px">' + x.typography + "</p>";
    }

    if (x.screens && x.screens.length) {
      h += H("Final screens") + (x.note ? '<p class="cp" style="margin-bottom:18px">' + x.note + "</p>" : "") +
        '<div class="gal ' + x.layout + '">' +
        x.screens.map(function (s) {
          return '<figure class="shot"><div class="sf"><img alt="' + s.caption + '" src="' + s.src + '" loading="lazy"></div><figcaption>' + s.caption + "</figcaption></figure>";
        }).join("") + "</div>";
    }

    h += '<div class="cn">' +
      (i > 0 ? '<a class="pill" href="#case-' + (i - 1) + '">← Previous</a>' : "<span></span>") +
      (i < P.length - 1 ? '<a class="pill btn" href="#case-' + (i + 1) + '">Next project →</a>' : "") +
      "</div>";

    document.getElementById("case").innerHTML = h;
  }

  var caseEl = document.getElementById("case");
  if (caseEl) {
    caseEl.addEventListener("click", function (e) {
      var m = e.target.closest(".sf img");
      if (!m) return;
      l2i.src = m.src;
      l2i.alt = m.alt;
      imgModal.open(m);
    });
  }

  // --- Hash Router ---
  function route(first) {
    var h = location.hash.slice(1);
    var r = h.indexOf("case-") === 0 ? "case"
      : h === "contact-me" ? "contact"
      : h === "video-editing" ? "ve"
      : h === "ui-design" ? "ui"
      : h === "motion-design" ? "motion"
      : h === "thumbnail-design" ? "thumb"
      : "home";

    ["home", "ui", "motion", "thumb", "case", "contact", "ve"].forEach(function (k) {
      document.getElementById("v-" + k).hidden = k !== r;
    });

    [].forEach.call(nl, function (l) {
      var t = l.getAttribute("href");
      l.setAttribute(
        "aria-current",
        ((r === "ui" || r === "case") && t === "#ui-design") ||
        (r === "motion" && t === "#motion-design") ||
        (r === "thumb" && t === "#thumbnail-design") ||
        (r === "ve" && t === "#video-editing")
      );
    });

    if (r === "case") renderCase(parseInt(h.slice(5), 10));
    if (r !== "home") {
      window.scrollTo(0, 0);
    } else if (h) {
      var el = document.getElementById(h);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (!first) {
      window.scrollTo(0, 0);
    }
  }

  window.addEventListener("hashchange", function () { route(false); });
  route(true);

  // --- Scroll Reveal & Parallax ---
  (function () {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          o.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    [].forEach.call(document.querySelectorAll(".frame:not(#top),.plain,.glass"), function (el) {
      el.classList.add("rv");
      o.observe(el);
    });
  })();

  (function () {
    var rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    var bar = document.getElementById("sp");
    var tk = false;
    function upd() {
      tk = false;
      var y = window.scrollY;
      var h = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
      if (nv) nv.classList.toggle("sc", y > 20);
      if (rm) return;
      var vh = innerHeight;
      [].forEach.call(document.querySelectorAll(".h-sec b,.portrait"), function (el) {
        var r = el.parentNode.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        el.style.setProperty("--py", ((r.top + r.height / 2 - vh / 2) * -0.06).toFixed(1) + "px");
      });
    }
    addEventListener("scroll", function () { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener("resize", upd);
    upd();

    if (!rm && "IntersectionObserver" in window) {
      var o = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            var t = e.target;
            t.classList.add("in");
            o.unobserve(t);
            setTimeout(function () { t.classList.remove("rc", "in"); }, 1300);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".grid,.vgrid,.steps").forEach(function (gr) {
        [].forEach.call(gr.children, function (c, i) {
          c.style.setProperty("--i", i % 6);
          c.classList.add("rc");
          o.observe(c);
        });
      });
    }
  })();

  // --- Interactive Tool Pills ---
  [].forEach.call(document.querySelectorAll(".tp .pill"), function (p) {
    p.tabIndex = 0;
    p.setAttribute("role", "button");
    p.setAttribute("aria-pressed", "false");
    p.addEventListener("mousemove", function (e) {
      var b = p.getBoundingClientRect();
      p.style.setProperty("--tx", ((e.clientX - b.left - b.width / 2) * 0.18).toFixed(1) + "px");
      p.style.setProperty("--ty", ((e.clientY - b.top - b.height / 2) * 0.3).toFixed(1) + "px");
    });
    p.addEventListener("mouseleave", function () {
      p.style.setProperty("--tx", "0px");
      p.style.setProperty("--ty", "0px");
    });
    function tg() {
      var on = p.classList.toggle("sel");
      p.setAttribute("aria-pressed", on);
    }
    p.addEventListener("click", tg);
    p.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tg(); }
    });
  });

  // --- Copy to Clipboard ---
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (!b) return;
    var t = b.dataset.copy;
    function done() {
      var o = b.textContent;
      b.textContent = "Copied ✓";
      setTimeout(function () { b.textContent = o; }, 1600);
    }
    function fb() {
      var a = document.createElement("textarea");
      a.value = t;
      a.style.position = "fixed";
      a.style.opacity = "0";
      document.body.appendChild(a);
      a.select();
      try { document.execCommand("copy"); } catch (x) {}
      document.body.removeChild(a);
      done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(done, fb);
    } else {
      fb();
    }
  });
})();
