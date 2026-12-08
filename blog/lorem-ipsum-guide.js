(function () {
  "use strict";
  var doc = document;
  var navList = doc.getElementById("nav-list");
  var menuToggle = doc.querySelector(".mobile-menu-toggle");
  var searchBtn = doc.querySelector(".search-trigger-btn");
  var dropdowns = Array.prototype.slice.call(doc.querySelectorAll(".dropdown"));
  var toggles = Array.prototype.slice.call(
    doc.querySelectorAll(".dropdown-toggle"),
  );
  function closeDropdowns() {
    dropdowns.forEach(function (li) {
      li.classList.remove("active");
      var t = li.querySelector(".dropdown-toggle");
      if (t) {
        t.classList.remove("active");
        t.setAttribute("aria-expanded", "false");
      }
    });
  }
  function closeNav() {
    if (navList) {
      navList.classList.remove("open");
    }
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
    }
  }
  doc.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest) return;
    var t = e.target.closest(".dropdown-toggle");
    if (t) {
      var li = t.closest(".dropdown");
      if (!li) return;
      var open = li.classList.contains("active");
      closeDropdowns();
      if (!open) {
        li.classList.add("active");
        t.classList.add("active");
        t.setAttribute("aria-expanded", "true");
      }
      return;
    }
    if (e.target.closest(".dropdown-item")) {
      closeDropdowns();
    } else if (!e.target.closest(".dropdown")) {
      closeDropdowns();
    }
  });
  toggles.forEach(function (t) {
    t.addEventListener("keydown", function (e) {
      var li = t.closest(".dropdown");
      if (!li) return;
      var items = li.querySelectorAll(".dropdown-item");
      if (e.key === "ArrowDown") {
        e.preventDefault();
        li.classList.add("active");
        t.classList.add("active");
        t.setAttribute("aria-expanded", "true");
        if (items[0]) items[0].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (items.length) items[items.length - 1].focus();
      } else if (e.key === "Escape") {
        closeDropdowns();
        t.focus();
      }
    });
  });
  doc.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (!e.target || !e.target.closest) return;
    var item = e.target.closest(".dropdown-item");
    if (!item) return;
    var li = item.closest(".dropdown");
    if (!li) return;
    var items = Array.prototype.slice.call(
      li.querySelectorAll(".dropdown-item"),
    );
    var i = items.indexOf(item);
    var n = e.key === "ArrowDown" ? i + 1 : i - 1;
    if (n < 0) n = items.length - 1;
    if (n >= items.length) n = 0;
    e.preventDefault();
    items[n].focus();
  });
  if (menuToggle && navList) {
    menuToggle.addEventListener("click", function () {
      var open = navList.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    navList.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("a")) closeNav();
    });
  }
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (window.innerWidth > 991) {
        closeNav();
        closeDropdowns();
      }
    }, 150);
  });
  var overlay = null,
    input = null,
    results = null,
    empty = null,
    activeIndex = 0,
    searchItems = [];
  function collectItems() {
    searchItems = [];
    dropdowns.forEach(function (li) {
      var t = li.querySelector(".dropdown-toggle");
      var cat = t ? (t.textContent || "").trim() : "Tools";
      Array.prototype.forEach.call(
        li.querySelectorAll(".dropdown-item"),
        function (a) {
          searchItems.push({
            name: (a.textContent || "").trim(),
            cat: cat,
            href: a.getAttribute("href") || "#",
          });
        },
      );
    });
  }
  function move(d) {
    if (!results) return;
    var opts = Array.prototype.slice.call(
      results.querySelectorAll(".ak-search-option"),
    );
    if (!opts.length) return;
    if (opts[activeIndex]) {
      opts[activeIndex].classList.remove("is-active");
      opts[activeIndex].setAttribute("aria-selected", "false");
    }
    activeIndex = (activeIndex + d + opts.length) % opts.length;
    opts[activeIndex].classList.add("is-active");
    opts[activeIndex].setAttribute("aria-selected", "true");
    if (opts[activeIndex].scrollIntoView)
      opts[activeIndex].scrollIntoView({ block: "nearest" });
  }
  function render(q) {
    if (!results) return;
    var term = (q || "").trim().toLowerCase();
    var list = searchItems.filter(function (it) {
      return (
        !term ||
        it.name.toLowerCase().indexOf(term) > -1 ||
        it.cat.toLowerCase().indexOf(term) > -1
      );
    });
    results.innerHTML = "";
    activeIndex = 0;
    if (empty) empty.style.display = list.length ? "none" : "block";
    var groups = [];
    list.forEach(function (it) {
      var g = null;
      for (var i = 0; i < groups.length; i++) {
        if (groups[i].cat === it.cat) {
          g = groups[i];
          break;
        }
      }
      if (!g) {
        g = { cat: it.cat, items: [] };
        groups.push(g);
      }
      g.items.push(it);
    });
    groups.forEach(function (g) {
      var h = doc.createElement("li");
      h.className = "ak-search-group";
      h.setAttribute("role", "presentation");
      h.textContent = g.cat;
      results.appendChild(h);
      g.items.forEach(function (it) {
        var li = doc.createElement("li");
        li.className = "ak-search-option";
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");
        li.setAttribute("data-href", it.href);
        li.tabIndex = -1;
        li.textContent = it.name;
        results.appendChild(li);
      });
    });
    var opts = results.querySelectorAll(".ak-search-option");
    if (opts.length) {
      opts[0].classList.add("is-active");
      opts[0].setAttribute("aria-selected", "true");
    }
  }
  function openSearch() {
    if (!overlay) return;
    overlay.classList.add("is-open");
    doc.body.style.overflow = "hidden";
    if (input) input.value = "";
    render("");
    if (input) input.focus();
  }
  function closeSearch() {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    doc.body.style.overflow = "";
    if (searchBtn) searchBtn.focus();
  }
  function buildSearch() {
    if (!doc.body) return;
    collectItems();
    overlay = doc.createElement("div");
    overlay.className = "ak-search-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Search tools");
    var card = doc.createElement("div");
    card.className = "ak-search-card";
    input = doc.createElement("input");
    input.type = "text";
    input.className = "ak-search-input";
    input.setAttribute("placeholder", "Search tools...");
    input.setAttribute("aria-label", "Search tools");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-controls", "ak-search-results");
    results = doc.createElement("ul");
    results.className = "ak-search-results";
    results.id = "ak-search-results";
    results.setAttribute("role", "listbox");
    empty = doc.createElement("p");
    empty.className = "ak-search-empty";
    empty.textContent = "No results found";
    card.appendChild(input);
    card.appendChild(results);
    card.appendChild(empty);
    overlay.appendChild(card);
    doc.body.appendChild(overlay);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeSearch();
    });
    overlay.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSearch();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        move(1);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        move(-1);
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        if (input) input.focus();
        return;
      }
      if (e.key === "Enter") {
        var o = results
          ? results.querySelector(".ak-search-option.is-active")
          : null;
        if (o) {
          e.preventDefault();
          var h = o.getAttribute("data-href");
          if (h) window.location.href = h;
        }
      }
    });
    input.addEventListener("input", function () {
      render(input.value);
    });
    results.addEventListener("click", function (e) {
      if (!e.target || !e.target.closest) return;
      var o = e.target.closest(".ak-search-option");
      if (o) {
        var h = o.getAttribute("data-href");
        if (h) window.location.href = h;
      }
    });
  }
  function copyFallback(text, done) {
    var ta = doc.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    doc.body.appendChild(ta);
    ta.select();
    try {
      doc.execCommand("copy");
      done();
    } catch (err) {}
    doc.body.removeChild(ta);
  }
  Array.prototype.forEach.call(
    doc.querySelectorAll(".code-block"),
    function (block) {
      var head = block.querySelector(".code-head");
      var code = block.querySelector("code");
      if (!head || !code) return;
      var btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy text to clipboard");
      head.appendChild(btn);
      btn.addEventListener("click", function () {
        var text = code.textContent || "";
        var done = function () {
          btn.textContent = "Copied";
          window.setTimeout(function () {
            btn.textContent = "Copy";
          }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            copyFallback(text, done);
          });
        } else {
          copyFallback(text, done);
        }
      });
    },
  );
  var tocLinks = Array.prototype.slice.call(
    doc.querySelectorAll("#toc-desktop a, #toc-mobile a"),
  );
  var headings = Array.prototype.slice.call(
    doc.querySelectorAll(".article-main h2[id]"),
  );
  function spy() {
    if (!headings.length) return;
    var y = window.pageYOffset + 140,
      cur = headings[0].id;
    headings.forEach(function (h) {
      if (h.offsetTop <= y) cur = h.id;
    });
    tocLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + cur;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", spy, { passive: true });
  window.addEventListener("resize", spy);
  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  doc.addEventListener("keydown", function (e) {
    var k = e.key ? e.key.toLowerCase() : "";
    if ((e.ctrlKey || e.metaKey) && k === "k") {
      e.preventDefault();
      if (overlay && overlay.classList.contains("is-open")) closeSearch();
      else openSearch();
      return;
    }
    if (k === "escape") {
      closeDropdowns();
      if (navList && navList.classList.contains("open")) {
        closeNav();
        if (menuToggle) menuToggle.focus();
      }
    }
  });
  buildSearch();
  spy();
})();
