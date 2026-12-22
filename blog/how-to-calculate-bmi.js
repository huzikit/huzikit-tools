/* ==========================================================================
   HuziKit Blog - Shared Article Behavior
   File: /blog/article.js
   Vanilla JavaScript only. One strict IIFE, zero globals.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Tool registry (32 tools used by the search modal)
     ------------------------------------------------------------------------ */
  var TOOLS = [
    {
      name: "Word Counter",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/word-counter.html",
    },
    {
      name: "Character Counter",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/character-counter.html",
    },
    {
      name: "Case Converter",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/case-converter.html",
    },
    {
      name: "Remove Duplicate Lines",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/remove-duplicate-lines.html",
    },
    {
      name: "Lorem Ipsum Generator",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/lorem-ipsum-genrator.html",
    },
    {
      name: "Password Generator",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/passwordgenerator.html",
    },
    {
      name: "Text Reverser",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/text-reverser.html",
    },
    {
      name: "Online Notepad",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/online-note-pad.html",
    },

    {
      name: "Age Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/agecalculator.html",
    },
    {
      name: "BMI Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/bmi-calculator.html",
    },
    {
      name: "Percentage Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/percentage-calculator.html",
    },
    {
      name: "Calorie Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/Calorie-Calculator.html",
    },
    {
      name: "Discount Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/discount-calculator.html",
    },
    {
      name: "Savings & Goal Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/saving-goal-calculator.html",
    },
    {
      name: "Tip Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/tip-calculator.html",
    },
    {
      name: "GPA Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/gpa-calculator.html",
    },

    {
      name: "Image Compressor",
      category: "Image & PDF",
      url: "https://www.huzikit.com/image-pdf/image-compressor.html",
    },
    {
      name: "Image Resizer",
      category: "Image & PDF",
      url: "https://www.huzikit.com/image-pdf/image-resizer.html",
    },
    {
      name: "PDF to Word",
      category: "Image & PDF",
      url: "https://www.huzikit.com/image-pdf/pdftowordconverter.html",
    },
    {
      name: "JPG to PNG",
      category: "Image & PDF",
      url: "https://www.huzikit.com/image-pdf/jpg-to-png.html",
    },
    {
      name: "Color Picker / HEX",
      category: "Image & PDF",
      url: "https://www.huzikit.com/image-pdf/colorpicker.html",
    },
    {
      name: "QR Code Generator",
      category: "Image & PDF",
      url: "https://www.huzikit.com/image-pdf/QRGenrator.html",
    },

    {
      name: "JSON Formatter",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/json-formatter.html",
    },
    {
      name: "Base64 Encoder/Decoder",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/base64-encoder-decoder.html",
    },
    {
      name: "URL Encoder/Decoder",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/urlencoderdecoder.html",
    },
    {
      name: "Meta Tag Generator",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/meta-tag-generator.html",
    },
    {
      name: "Regex Tester",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/regextester.html",
    },
    {
      name: "Markdown to HTML",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/markdown-to-html.html",
    },
    {
      name: "CSS Minifier",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/cssminifier.html",
    },
    {
      name: "Unix Timestamp",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/unix-timestamp-converter.html",
    },
  ];

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  var FOCUSABLE =
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function getFocusable(container) {
    return Array.prototype.slice
      .call(container.querySelectorAll(FOCUSABLE))
      .filter(function (el) {
        return el.offsetParent !== null || el === document.activeElement;
      });
  }

  /* ------------------------------------------------------------------------
     Section 1: Navbar dropdowns + mobile menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var header = document.querySelector(".site-header");
    var navItems = Array.prototype.slice.call(
      document.querySelectorAll(".nav-item.has-dropdown"),
    );
    var mobileToggle = document.getElementById("mobileMenuToggle");
    var mobileNav = document.getElementById("mobileNav");

    /* Desktop dropdowns: hover handled in CSS, JS manages keyboard + click. */
    navItems.forEach(function (item) {
      var toggle = item.querySelector(".dropdown-toggle");
      var menu = item.querySelector(".dropdown-menu");
      if (!toggle || !menu) {
        return;
      }

      function openItem() {
        closeAllItems(item);
        item.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      }

      function closeItem() {
        item.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }

      function closeAllItems(except) {
        navItems.forEach(function (other) {
          if (other !== except) {
            other.classList.remove("is-open");
            var t = other.querySelector(".dropdown-toggle");
            if (t) {
              t.setAttribute("aria-expanded", "false");
            }
          }
        });
      }

      toggle.addEventListener("click", function (event) {
        event.preventDefault();
        if (item.classList.contains("is-open")) {
          closeItem();
        } else {
          openItem();
        }
      });

      /* Keyboard: Enter / Space toggles, Escape closes, arrows move. */
      toggle.addEventListener("keydown", function (event) {
        var links = Array.prototype.slice.call(menu.querySelectorAll("a"));
        if (
          event.key === "Enter" ||
          event.key === " " ||
          event.key === "ArrowDown"
        ) {
          event.preventDefault();
          openItem();
          if (links.length) {
            links[0].focus();
          }
        } else if (event.key === "Escape") {
          closeItem();
          toggle.focus();
        }
      });

      menu.addEventListener("keydown", function (event) {
        var links = Array.prototype.slice.call(menu.querySelectorAll("a"));
        var index = links.indexOf(document.activeElement);
        if (event.key === "ArrowDown") {
          event.preventDefault();
          links[(index + 1) % links.length].focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          links[(index - 1 + links.length) % links.length].focus();
        } else if (event.key === "Escape") {
          closeItem();
          toggle.focus();
        } else if (
          event.key === "Tab" &&
          !event.shiftKey &&
          index === links.length - 1
        ) {
          closeItem();
        }
      });
    });

    /* Close desktop dropdowns when clicking outside the nav item. */
    document.addEventListener("click", function (event) {
      navItems.forEach(function (item) {
        if (!item.contains(event.target)) {
          item.classList.remove("is-open");
          var t = item.querySelector(".dropdown-toggle");
          if (t) {
            t.setAttribute("aria-expanded", "false");
          }
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        navItems.forEach(function (item) {
          item.classList.remove("is-open");
          var t = item.querySelector(".dropdown-toggle");
          if (t) {
            t.setAttribute("aria-expanded", "false");
          }
        });
      }
    });

    /* Mobile menu toggle + accordion groups. */
    if (mobileToggle && mobileNav) {
      mobileToggle.addEventListener("click", function () {
        var isOpen = mobileNav.classList.toggle("is-open");
        mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      Array.prototype.slice
        .call(mobileNav.querySelectorAll(".mobile-group-toggle"))
        .forEach(function (btn) {
          btn.addEventListener("click", function () {
            var sub = btn.nextElementSibling;
            if (!sub) {
              return;
            }
            var isOpen = sub.classList.toggle("is-open");
            btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
          });
        });
    }

    /* Header elevation on scroll. */
    if (header) {
      var onScroll = function () {
        if (window.scrollY > 8) {
          header.classList.add("is-scrolled");
        } else {
          header.classList.remove("is-scrolled");
        }
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     Section 2: Accessible search modal (Ctrl/Cmd + K, 32 tools)
     ------------------------------------------------------------------------ */
  function initSearch() {
    var trigger = document.getElementById("searchTrigger");
    var modal = document.getElementById("searchModal");
    var backdrop = modal ? modal.querySelector(".search-backdrop") : null;
    var panel = modal ? modal.querySelector(".search-panel") : null;
    var input = document.getElementById("searchInput");
    var results = document.getElementById("searchResults");

    if (!modal || !input || !results) {
      return;
    }

    var activeIndex = -1;
    var lastFocused = null;

    function matches(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        return TOOLS.slice();
      }
      return TOOLS.filter(function (tool) {
        return (
          tool.name.toLowerCase().indexOf(q) !== -1 ||
          tool.category.toLowerCase().indexOf(q) !== -1
        );
      });
    }

    function render(query) {
      var list = matches(query);
      results.innerHTML = "";
      activeIndex = -1;

      if (!list.length) {
        var empty = document.createElement("li");
        empty.className = "search-empty";
        empty.setAttribute("role", "presentation");
        empty.textContent = "No results found. Try a different keyword.";
        results.appendChild(empty);
        return;
      }

      list.forEach(function (tool, i) {
        var li = document.createElement("li");
        li.className = "search-result";
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");

        var link = document.createElement("a");
        link.href = tool.url;

        var name = document.createElement("span");
        name.className = "search-result-name";
        name.textContent = tool.name;

        var cat = document.createElement("span");
        cat.className = "search-result-cat";
        cat.textContent = tool.category;

        link.appendChild(name);
        link.appendChild(cat);
        li.appendChild(link);
        results.appendChild(li);

        li.addEventListener("mousemove", function () {
          setActive(i);
        });
      });
    }

    function setActive(index) {
      var items = Array.prototype.slice.call(
        results.querySelectorAll(".search-result"),
      );
      if (!items.length) {
        activeIndex = -1;
        return;
      }
      activeIndex = (index + items.length) % items.length;
      items.forEach(function (item, i) {
        var on = i === activeIndex;
        item.classList.toggle("is-active", on);
        item.setAttribute("aria-selected", on ? "true" : "false");
      });
    }

    function isOpen() {
      return !modal.hasAttribute("hidden");
    }

    function open() {
      lastFocused = document.activeElement;
      modal.removeAttribute("hidden");
      input.value = "";
      render("");
      input.focus();
    }

    function close() {
      if (!isOpen()) {
        return;
      }
      modal.setAttribute("hidden", "");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      } else if (trigger) {
        trigger.focus();
      }
    }

    if (trigger) {
      trigger.addEventListener("click", function () {
        open();
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", close);
    }

    input.addEventListener("input", function () {
      render(input.value);
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive(activeIndex + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive(activeIndex - 1);
      } else if (event.key === "Enter") {
        var active = results.querySelector(".search-result.is-active a");
        if (active) {
          event.preventDefault();
          active.click();
        }
      }
    });

    /* Focus trap + global shortcuts. */
    modal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "Tab" && panel) {
        var focusables = getFocusable(panel);
        if (!focusables.length) {
          return;
        }
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener("keydown", function (event) {
      var key = event.key ? event.key.toLowerCase() : "";
      if ((event.metaKey || event.ctrlKey) && key === "k") {
        event.preventDefault();
        if (isOpen()) {
          close();
        } else {
          open();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Section 3: Subtle scroll / UI behavior
     ------------------------------------------------------------------------ */
  function initScrollUI() {
    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Highlight anchors revealed by keyboard focus only; no global state kept. */
    if (!reduceMotion) {
      var reveals = Array.prototype.slice.call(
        document.querySelectorAll("[data-reveal]"),
      );
      if (!reveals.length) {
        return;
      }

      if (!("IntersectionObserver" in window)) {
        reveals.forEach(function (el) {
          el.classList.add("is-visible");
        });
        return;
      }

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
      );

      reveals.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  ready(function () {
    initNavigation();
    initSearch();
    initScrollUI();
  });
})();
