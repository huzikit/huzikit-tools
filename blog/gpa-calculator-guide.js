/* ==========================================================================
   HuziKit Blog — article.js
   Behavior for blog article pages:
     1) Navbar dropdowns + mobile menu
     2) Search modal (32-tool index, keyboard + focus handling)
     3) Subtle scroll / UI behavior
   All code lives inside one strict IIFE with no global variables.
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

  /* ========================================================================
     SECTION 1 — Navbar dropdowns + mobile menu
     ======================================================================== */
  function initNav() {
    var header = qs("#navbar");
    var nav = qs("#primaryNav");
    var toggle = qs("#mobileMenuToggle");
    var dropdownItems = qsa(".has-dropdown");

    if (!nav) {
      return;
    }

    /* --- Mobile menu toggle --- */
    if (toggle) {
      toggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");

        if (!isOpen) {
          // Collapse any open dropdowns when the menu closes.
          closeAllDropdowns();
        }
      });
    }

    /* --- Dropdown open / close --- */
    function closeAllDropdowns() {
      dropdownItems.forEach(function (item) {
        item.classList.remove("open");
        var trigger = qs(".dropdown-toggle", item);
        if (trigger) {
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    }

    function openDropdown(item) {
      closeAllDropdowns();
      item.classList.add("open");
      var trigger = qs(".dropdown-toggle", item);
      if (trigger) {
        trigger.setAttribute("aria-expanded", "true");
      }
    }

    dropdownItems.forEach(function (item) {
      var trigger = qs(".dropdown-toggle", item);
      if (!trigger) {
        return;
      }

      // Toggle on click / tap / Enter / Space (buttons already handle Enter/Space).
      trigger.addEventListener("click", function (event) {
        event.preventDefault();
        var isOpen = item.classList.contains("open");
        if (isOpen) {
          closeAllDropdowns();
        } else {
          openDropdown(item);
        }
      });

      // Arrow key navigation inside the menu.
      trigger.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowDown") {
          return;
        }
        var links = qsa(".dropdown-menu a", item);
        if (links.length) {
          event.preventDefault();
          if (!item.classList.contains("open")) {
            openDropdown(item);
          }
          links[0].focus();
        }
      });

      item.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
          return;
        }
        var links = qsa(".dropdown-menu a", item);
        var index = links.indexOf(doc.activeElement);
        if (index === -1) {
          return;
        }
        event.preventDefault();
        var next = event.key === "ArrowDown" ? index + 1 : index - 1;
        if (next < 0) {
          next = links.length - 1;
        }
        if (next >= links.length) {
          next = 0;
        }
        links[next].focus();
      });
    });

    /* --- Close on outside click --- */
    doc.addEventListener("click", function (event) {
      if (!event.target.closest(".has-dropdown")) {
        closeAllDropdowns();
      }
    });

    /* --- Escape closes dropdowns / mobile menu --- */
    doc.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") {
        return;
      }
      closeAllDropdowns();
      if (nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        if (toggle) {
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        }
      }
    });

    // Reset menu state when resizing back to desktop widths.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 992) {
        nav.classList.remove("is-open");
        if (toggle) {
          toggle.setAttribute("aria-expanded", "false");
        }
        closeAllDropdowns();
      }
    });

    if (header) {
      header.addEventListener("mouseleave", closeAllDropdowns);
    }
  }

  /* ========================================================================
     SECTION 2 — Search modal (32-tool index)
     ======================================================================== */
  var TOOLS = [
    // Text Tools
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

    // Calculators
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

    // Image & PDF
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

    // Developer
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
    var modal = qs("#searchModal");
    var trigger = qs("#searchTrigger");
    var input = qs("#searchInput");
    var results = qs("#searchResults");

    if (!modal || !trigger || !input || !results) {
      return;
    }

    var lastFocused = null;
    var activeIndex = -1;
    var currentItems = [];

    /* --- Rendering --- */
    function render(items) {
      currentItems = items;
      activeIndex = items.length ? 0 : -1;
      results.innerHTML = "";

      if (!items.length) {
        var empty = doc.createElement("li");
        empty.className = "search-empty";
        empty.textContent = "No results";
        results.appendChild(empty);
        input.setAttribute("aria-expanded", "false");
        return;
      }

      items.forEach(function (tool, index) {
        var li = doc.createElement("li");
        var link = doc.createElement("a");
        var name = doc.createElement("span");
        var cat = doc.createElement("span");

        link.className = "search-result";
        link.href = tool.url;
        link.setAttribute("role", "option");
        link.setAttribute("data-index", String(index));
        if (index === activeIndex) {
          link.classList.add("is-active");
        }

        name.className = "search-result-name";
        name.textContent = tool.name;
        cat.className = "search-result-cat";
        cat.textContent = tool.category;

        link.appendChild(name);
        link.appendChild(cat);
        li.appendChild(link);
        results.appendChild(li);
      });

      input.setAttribute("aria-expanded", "true");
    }

    function filter(query) {
      var term = query.trim().toLowerCase();
      if (!term) {
        render(TOOLS.slice(0, 8));
        return;
      }
      var matches = TOOLS.filter(function (tool) {
        return (
          tool.name.toLowerCase().indexOf(term) !== -1 ||
          tool.category.toLowerCase().indexOf(term) !== -1
        );
      });
      render(matches);
    }

    function setActive(index) {
      var links = qsa(".search-result", results);
      if (!links.length) {
        return;
      }
      if (index < 0) {
        index = links.length - 1;
      }
      if (index >= links.length) {
        index = 0;
      }
      links.forEach(function (link, i) {
        link.classList.toggle("is-active", i === index);
      });
      activeIndex = index;
      links[index].scrollIntoView({ block: "nearest" });
    }

    /* --- Open / close --- */
    function openModal() {
      lastFocused = doc.activeElement;
      modal.hidden = false;
      filter(input.value);
      input.focus();
    }

    function closeModal() {
      modal.hidden = true;
      input.value = "";
      results.innerHTML = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      } else {
        trigger.focus();
      }
    }

    function isOpen() {
      return !modal.hidden;
    }

    /* --- Triggers --- */
    trigger.addEventListener("click", openModal);

    qsa("[data-close-search]", modal).forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

    doc.addEventListener("keydown", function (event) {
      var key = event.key ? event.key.toLowerCase() : "";
      if ((event.ctrlKey || event.metaKey) && key === "k") {
        event.preventDefault();
        if (isOpen()) {
          closeModal();
        } else {
          openModal();
        }
        return;
      }

      if (!isOpen()) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive(activeIndex + 1);
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive(activeIndex - 1);
        return;
      }

      if (event.key === "Enter") {
        var active = qs(".search-result.is-active", results);
        if (active) {
          event.preventDefault();
          window.location.href = active.getAttribute("href");
        }
        return;
      }

      if (event.key === "Tab") {
        trapFocus(event);
      }
    });

    /* --- Focus trap --- */
    function trapFocus(event) {
      var focusables = qsa(
        "a[href], button:not([disabled]), input, [tabindex]:not([tabindex='-1'])",
        modal,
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

    /* --- Input typing --- */
    input.addEventListener("input", function () {
      filter(input.value);
    });

    /* --- Mouse hover keeps active state in sync --- */
    results.addEventListener("mousemove", function (event) {
      var link = event.target.closest(".search-result");
      if (!link) {
        return;
      }
      var index = parseInt(link.getAttribute("data-index"), 10);
      if (!isNaN(index) && index !== activeIndex) {
        setActive(index);
      }
    });
  }

  /* ========================================================================
     SECTION 3 — Subtle scroll / UI behavior
     ======================================================================== */
  function initScrollUI() {
    var header = qs("#navbar");
    if (!header) {
      return;
    }

    var ticking = false;

    function update() {
      if (window.scrollY > 8) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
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

  /* ========================================================================
     Boot
     ======================================================================== */
  function boot() {
    initNav();
    initSearch();
    initScrollUI();
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
