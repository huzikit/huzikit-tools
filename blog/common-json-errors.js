/* ==========================================================================
   HuziKit Blog — shared behaviour (blog/article.js)
   Vanilla JavaScript. Single strict IIFE. No globals, no dependencies.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Shared helpers
     ------------------------------------------------------------------------ */
  var doc = document;

  function qs(selector, scope) {
    return (scope || doc).querySelector(selector);
  }

  function qsa(selector, scope) {
    return Array.prototype.slice.call(
      (scope || doc).querySelectorAll(selector),
    );
  }

  /* ------------------------------------------------------------------------
     1. Navbar dropdowns + mobile menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var header = qs("#siteHeader");
    var mobileToggle = qs("#mobileMenuToggle");
    var mobileMenu = qs("#mobileMenu");
    var dropdownToggles = qsa(".dropdown-toggle");

    function closeMenuById(id) {
      var menu = doc.getElementById(id);
      if (!menu) {
        return;
      }
      if (menu.classList.contains("mobile-submenu")) {
        menu.classList.remove("is-open");
      }
      var host = menu.closest ? menu.closest(".nav-item.has-dropdown") : null;
      if (host) {
        host.classList.remove("is-open");
      }
    }

    function setExpanded(toggle, open) {
      var menuId = toggle.getAttribute("aria-controls");
      var menu = menuId ? doc.getElementById(menuId) : null;
      var host = toggle.closest(".nav-item.has-dropdown");
      var isMobileSub = menu && menu.classList.contains("mobile-submenu");

      toggle.setAttribute("aria-expanded", open ? "true" : "false");

      if (isMobileSub) {
        menu.classList.toggle("is-open", open);
      }

      if (host) {
        if (open) {
          qsa(".nav-item.has-dropdown.is-open").forEach(function (item) {
            if (item !== host) {
              item.classList.remove("is-open");
              var siblingToggle = qs(".dropdown-toggle", item);
              if (siblingToggle) {
                siblingToggle.setAttribute("aria-expanded", "false");
              }
            }
          });
        }
        host.classList.toggle("is-open", open);
      }
    }

    function isOpen(toggle) {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    dropdownToggles.forEach(function (toggle) {
      toggle.addEventListener("click", function () {
        setExpanded(toggle, !isOpen(toggle));
      });

      toggle.addEventListener("keydown", function (event) {
        var menuId = toggle.getAttribute("aria-controls");
        var menu = menuId ? doc.getElementById(menuId) : null;
        var links = menu ? qsa("a", menu) : [];

        if (event.key === "ArrowDown") {
          event.preventDefault();
          setExpanded(toggle, true);
          if (links.length) {
            links[0].focus();
          }
        } else if (event.key === "Escape") {
          if (isOpen(toggle)) {
            event.preventDefault();
            setExpanded(toggle, false);
          }
        }
      });
    });

    // Arrow navigation inside an open dropdown, plus Escape to close.
    qsa(".dropdown-menu").forEach(function (menu) {
      menu.addEventListener("keydown", function (event) {
        var links = qsa("a", menu);
        var index = links.indexOf(doc.activeElement);
        var hostToggle = menu.parentElement
          ? qs(".dropdown-toggle", menu.parentElement)
          : null;

        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (index > -1 && index < links.length - 1) {
            links[index + 1].focus();
          } else if (links.length) {
            links[0].focus();
          }
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          if (index > 0) {
            links[index - 1].focus();
          } else if (links.length) {
            links[links.length - 1].focus();
          }
        } else if (event.key === "Escape" && hostToggle) {
          event.preventDefault();
          setExpanded(hostToggle, false);
          hostToggle.focus();
        }
      });
    });

    // Close dropdowns when clicking outside the navbar.
    doc.addEventListener("click", function (event) {
      if (header && !header.contains(event.target)) {
        qsa(".nav-item.has-dropdown.is-open").forEach(function (item) {
          item.classList.remove("is-open");
          var toggle = qs(".dropdown-toggle", item);
          if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
          }
        });
      }
    });

    // Mobile menu open / close.
    if (mobileToggle && mobileMenu) {
      mobileToggle.addEventListener("click", function () {
        var open = mobileToggle.getAttribute("aria-expanded") !== "true";
        mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
        mobileToggle.setAttribute(
          "aria-label",
          open ? "Close navigation menu" : "Open navigation menu",
        );
        mobileMenu.hidden = !open;
      });

      doc.addEventListener("keydown", function (event) {
        if (
          event.key === "Escape" &&
          mobileToggle.getAttribute("aria-expanded") === "true"
        ) {
          mobileToggle.setAttribute("aria-expanded", "false");
          mobileToggle.setAttribute("aria-label", "Open navigation menu");
          mobileMenu.hidden = true;
          mobileToggle.focus();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Search modal (Ctrl+K / Cmd+K and #searchTrigger)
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

  function initSearch() {
    var trigger = qs("#searchTrigger");
    var modal = qs("#searchModal");
    var dialog = qs(".search-dialog", modal || doc);
    var input = qs("#searchInput");
    var results = qs("#searchResults");
    var empty = qs("#searchEmpty");
    var closeBtn = qs("#searchClose");
    var lastFocused = null;
    var activeIndex = -1;

    if (!trigger || !modal || !dialog || !input || !results || !empty) {
      return;
    }

    function filter(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        return TOOLS.slice();
      }
      return TOOLS.filter(function (tool) {
        return (
          tool.name.toLowerCase().indexOf(q) > -1 ||
          tool.category.toLowerCase().indexOf(q) > -1
        );
      });
    }

    function setActive(index) {
      var items = qsa(".search-result", results);
      if (!items.length) {
        activeIndex = -1;
        return;
      }
      if (index < 0) {
        index = items.length - 1;
      }
      if (index >= items.length) {
        index = 0;
      }
      activeIndex = index;
      items.forEach(function (item, i) {
        var selected = i === activeIndex;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", selected ? "true" : "false");
      });
      var activeLink = qs("a", items[activeIndex]);
      if (activeLink) {
        activeLink.scrollIntoView({ block: "nearest" });
      }
    }

    function render(query) {
      var matches = filter(query);
      results.innerHTML = "";

      if (!matches.length) {
        empty.hidden = false;
        activeIndex = -1;
        return;
      }

      empty.hidden = true;
      matches.forEach(function (tool) {
        var li = doc.createElement("li");
        li.className = "search-result";
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");

        var link = doc.createElement("a");
        link.href = tool.url;

        var name = doc.createElement("span");
        name.className = "sr-name";
        name.textContent = tool.name;

        var cat = doc.createElement("span");
        cat.className = "sr-cat";
        cat.textContent = tool.category;

        link.appendChild(name);
        link.appendChild(cat);
        li.appendChild(link);
        results.appendChild(li);
      });

      activeIndex = matches.length ? 0 : -1;
      if (activeIndex === 0) {
        setActive(0);
      }
    }

    function openModal() {
      lastFocused = doc.activeElement;
      modal.hidden = false;
      doc.body.style.overflow = "hidden";
      input.value = "";
      render("");
      input.focus();
    }

    function closeModal() {
      modal.hidden = true;
      doc.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      } else if (trigger) {
        trigger.focus();
      }
    }

    // Focus trap while the dialog is open.
    function trapFocus(event) {
      if (event.key !== "Tab") {
        return;
      }
      var focusables = qsa(
        "a[href], button:not([disabled]), input, [tabindex]:not([tabindex='-1'])",
        dialog,
      ).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!focusables.length) {
        return;
      }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    trigger.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);

    qsa("[data-close-search]", modal).forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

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
        var items = qsa(".search-result", results);
        if (activeIndex > -1 && items[activeIndex]) {
          var link = qs("a", items[activeIndex]);
          if (link) {
            event.preventDefault();
            window.location.href = link.href;
          }
        }
      }
    });

    doc.addEventListener("keydown", function (event) {
      var isOpen = !modal.hidden;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isOpen) {
          closeModal();
        } else {
          openModal();
        }
        return;
      }

      if (!isOpen) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      trapFocus(event);
    });
  }

  /* ------------------------------------------------------------------------
     3. Subtle scroll / UI behaviour
     ------------------------------------------------------------------------ */
  function initScrollUi() {
    var header = qs("#siteHeader");
    if (!header) {
      return;
    }

    var ticking = false;

    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 4);
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true },
    );

    update();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function boot() {
    initNavigation();
    initSearch();
    initScrollUi();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
