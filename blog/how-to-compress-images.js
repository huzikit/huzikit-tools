/* ============================================================
   HuziKit Blog — Article Scripts
   Vanilla JavaScript (ES5-safe), single strict IIFE, no globals.
   ============================================================ */

(function () {
  "use strict";

  /* ============================================================
     1. HEADER: desktop dropdowns + mobile menu
     ============================================================ */
  var header = document.getElementById("navbar");
  var navItems = Array.prototype.slice.call(
    document.querySelectorAll(".nav-item.has-dropdown"),
  );
  var mobileToggle = document.getElementById("mobileMenuToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeAllDropdowns(except) {
    navItems.forEach(function (item) {
      if (item === except) {
        return;
      }
      item.classList.remove("is-open");
      var toggle = item.querySelector(".dropdown-toggle");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  navItems.forEach(function (item) {
    var toggle = item.querySelector(".dropdown-toggle");
    if (!toggle) {
      return;
    }

    // Touch / mouse tap toggles the dropdown.
    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      var isOpen = item.classList.contains("is-open");
      closeAllDropdowns(item);
      if (isOpen) {
        item.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      } else {
        item.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      }
    });

    // Keyboard support inside the open dropdown.
    item.addEventListener("keydown", function (event) {
      var links = Array.prototype.slice.call(
        item.querySelectorAll(".dropdown a"),
      );
      if (!links.length) {
        return;
      }
      var current = links.indexOf(document.activeElement);

      if (event.key === "Escape") {
        event.preventDefault();
        item.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (document.activeElement === toggle) {
          links[0].focus();
        } else {
          var next = current < 0 ? 0 : (current + 1) % links.length;
          links[next].focus();
        }
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        if (document.activeElement === toggle) {
          links[links.length - 1].focus();
        } else {
          var prev = current <= 0 ? links.length - 1 : current - 1;
          links[prev].focus();
        }
      }
    });
  });

  // Close dropdowns on outside click.
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-item.has-dropdown")) {
      closeAllDropdowns(null);
    }
  });

  // Mobile menu toggle.
  function closeMobileMenu() {
    if (!mobileMenu || !mobileToggle) {
      return;
    }
    mobileMenu.classList.remove("is-open");
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileToggle.setAttribute("aria-label", "Open menu");
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.contains("is-open");
      if (isOpen) {
        closeMobileMenu();
      } else {
        mobileMenu.classList.add("is-open");
        mobileToggle.setAttribute("aria-expanded", "true");
        mobileToggle.setAttribute("aria-label", "Close menu");
      }
    });
  }

  // Escape closes the mobile menu.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  // Reset menus when resizing back to desktop.
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 992) {
      closeMobileMenu();
      closeAllDropdowns(null);
    }
  });

  /* ============================================================
     2. SEARCH MODAL (Ctrl/Cmd + K)
     ============================================================ */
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

  var searchTrigger = document.getElementById("searchTrigger");
  var searchModal = document.getElementById("searchModal");
  var searchInput = document.getElementById("searchInput");
  var searchResults = document.getElementById("searchResults");
  var searchEmpty = document.getElementById("searchEmpty");
  var closeTriggers = Array.prototype.slice.call(
    document.querySelectorAll("[data-close-search]"),
  );
  var resultLinks = [];
  var activeIndex = -1;

  function renderResults(query) {
    if (!searchResults) {
      return;
    }

    var term = (query || "").trim().toLowerCase();
    var matches = TOOLS.filter(function (tool) {
      if (!term) {
        return true;
      }
      return (
        tool.name.toLowerCase().indexOf(term) !== -1 ||
        tool.category.toLowerCase().indexOf(term) !== -1
      );
    });

    searchResults.innerHTML = "";
    resultLinks = [];
    activeIndex = -1;

    if (!matches.length) {
      if (searchEmpty) {
        searchEmpty.hidden = false;
      }
      return;
    }

    if (searchEmpty) {
      searchEmpty.hidden = true;
    }

    matches.forEach(function (tool) {
      var li = document.createElement("li");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");

      var link = document.createElement("a");
      link.className = "search-result";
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
      searchResults.appendChild(li);
      resultLinks.push(link);
    });
  }

  function setActive(index) {
    if (!resultLinks.length) {
      return;
    }
    if (index < 0) {
      index = resultLinks.length - 1;
    }
    if (index >= resultLinks.length) {
      index = 0;
    }
    activeIndex = index;
    resultLinks.forEach(function (link, i) {
      var li = link.parentNode;
      if (li) {
        li.setAttribute("aria-selected", i === activeIndex ? "true" : "false");
      }
    });
    resultLinks[activeIndex].focus();
  }

  function openSearch() {
    if (!searchModal) {
      return;
    }
    searchModal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (searchInput) {
      searchInput.value = "";
      renderResults("");
      window.requestAnimationFrame(function () {
        searchInput.focus();
      });
    }
  }

  function closeSearch() {
    if (!searchModal) {
      return;
    }
    searchModal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (searchTrigger) {
      searchTrigger.focus();
    }
  }

  if (searchTrigger) {
    searchTrigger.addEventListener("click", openSearch);
  }

  closeTriggers.forEach(function (el) {
    el.addEventListener("click", closeSearch);
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
  }

  // Global shortcut: Ctrl/Cmd + K.
  document.addEventListener("keydown", function (event) {
    var isShortcut =
      (event.ctrlKey || event.metaKey) &&
      (event.key === "k" || event.key === "K");
    if (isShortcut) {
      event.preventDefault();
      if (searchModal && searchModal.classList.contains("is-open")) {
        closeSearch();
      } else {
        openSearch();
      }
    }
  });

  // Keyboard handling inside the modal (trap, arrows, escape).
  if (searchModal) {
    searchModal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSearch();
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

      // Typing while a result link is focused returns to the input.
      if (
        event.key.length === 1 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        document.activeElement !== searchInput
      ) {
        if (searchInput) {
          searchInput.focus();
        }
        return;
      }

      if (event.key === "Tab") {
        var focusable = Array.prototype.slice.call(
          searchModal.querySelectorAll(
            "a[href], button:not([disabled]), input:not([disabled])",
          ),
        );
        if (!focusable.length) {
          return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ============================================================
     3. SUBTLE SCROLL / UI BEHAVIOR
     ============================================================ */
  var ticking = false;

  function applyScrollState() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(applyScrollState);
        ticking = true;
      }
    },
    { passive: true },
  );

  applyScrollState();
})();
