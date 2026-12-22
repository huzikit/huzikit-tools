/* ==========================================================================
   HuziKit Blog — article.js
   Handles: navbar dropdowns + mobile menu, search modal, subtle scroll UI.
   Everything is wrapped in one strict IIFE with no global variables.
   ========================================================================== */

(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     Tool directory (name + category + url) used by the search modal.
     ---------------------------------------------------------------------- */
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

  var header = document.getElementById("navbar");
  var dropdownItems = Array.prototype.slice.call(
    document.querySelectorAll(".nav-item.has-dropdown"),
  );
  var mobileToggle = document.getElementById("mobileMenuToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  var searchTrigger = document.getElementById("searchTrigger");
  var searchModal = document.getElementById("searchModal");
  var searchInput = document.getElementById("searchInput");
  var searchResults = document.getElementById("searchResults");
  var searchEmpty = document.getElementById("searchEmpty");
  var searchClose = document.getElementById("searchClose");

  /* ======================================================================
     Navbar dropdowns (click / keyboard) — hover is handled in CSS
     ====================================================================== */

  function closeAllDropdowns(except) {
    dropdownItems.forEach(function (item) {
      if (item === except) {
        return;
      }
      item.classList.remove("is-open");
      var toggle = item.querySelector(".nav-toggle");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function getMenuItems(item) {
    return Array.prototype.slice.call(
      item.querySelectorAll(".dropdown-menu a"),
    );
  }

  dropdownItems.forEach(function (item) {
    var toggle = item.querySelector(".nav-toggle");
    var menu = item.querySelector(".dropdown-menu");
    if (!toggle || !menu) {
      return;
    }

    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      var isOpen = item.classList.contains("is-open");
      closeAllDropdowns(item);
      item.classList.toggle("is-open", !isOpen);
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });

    toggle.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        var items = getMenuItems(item);
        item.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        if (items.length) {
          items[0].focus();
        }
      }
    });

    menu.addEventListener("keydown", function (event) {
      var items = getMenuItems(item);
      var index = items.indexOf(document.activeElement);

      if (event.key === "ArrowDown") {
        event.preventDefault();
        items[(index + 1) % items.length].focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (index <= 0) {
          toggle.focus();
        } else {
          items[index - 1].focus();
        }
      } else if (event.key === "Escape") {
        item.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-item.has-dropdown")) {
      closeAllDropdowns(null);
    }
  });

  /* ======================================================================
     Mobile menu
     ====================================================================== */

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileMenu) {
      return;
    }
    mobileToggle.setAttribute("aria-expanded", String(open));
    mobileToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      mobileMenu.removeAttribute("hidden");
    } else {
      mobileMenu.setAttribute("hidden", "");
    }
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", function () {
      setMobileMenu(!mobileToggle.classList.contains("is-open"));
      mobileToggle.classList.toggle("is-open");
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        mobileToggle.classList.remove("is-open");
        setMobileMenu(false);
      }
    });
  }

  /* ======================================================================
     Search modal
     ====================================================================== */

  var lastFocused = null;
  var activeIndex = -1;
  var currentResults = [];

  function matches(tool, query) {
    if (!query) {
      return true;
    }
    var q = query.toLowerCase();
    return (
      tool.name.toLowerCase().indexOf(q) !== -1 ||
      tool.category.toLowerCase().indexOf(q) !== -1
    );
  }

  function updateActive(index) {
    var nodes = searchResults.querySelectorAll(".search-result");
    if (!nodes.length) {
      activeIndex = -1;
      return;
    }
    activeIndex = (index + nodes.length) % nodes.length;
    nodes.forEach(function (node, i) {
      var selected = i === activeIndex;
      node.classList.toggle("is-active", selected);
      node.setAttribute("aria-selected", String(selected));
    });
    nodes[activeIndex].scrollIntoView({ block: "nearest" });
  }

  function renderResults(query) {
    currentResults = TOOLS.filter(function (tool) {
      return matches(tool, query);
    });

    searchResults.innerHTML = "";

    if (!currentResults.length) {
      searchEmpty.hidden = false;
      searchInput.setAttribute("aria-expanded", "false");
      activeIndex = -1;
      return;
    }

    searchEmpty.hidden = true;

    currentResults.forEach(function (tool, i) {
      var li = document.createElement("li");
      li.setAttribute("role", "presentation");

      var link = document.createElement("a");
      link.className = "search-result";
      link.href = tool.url;
      link.setAttribute("role", "option");
      link.setAttribute("aria-selected", "false");
      link.dataset.index = String(i);

      var name = document.createElement("span");
      name.className = "search-result-name";
      name.textContent = tool.name;

      var cat = document.createElement("span");
      cat.className = "search-result-cat";
      cat.textContent = tool.category;

      link.appendChild(name);
      link.appendChild(cat);
      link.addEventListener("mousemove", function () {
        updateActive(i);
      });

      li.appendChild(link);
      searchResults.appendChild(li);
    });

    searchInput.setAttribute("aria-expanded", "true");
    activeIndex = -1;

    if (query) {
      updateActive(0);
    }
  }

  function getFocusable() {
    return Array.prototype.slice
      .call(
        searchModal.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      .filter(function (el) {
        return el.offsetParent !== null;
      });
  }

  function openSearch() {
    if (!searchModal) {
      return;
    }
    lastFocused = document.activeElement;
    searchModal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    searchInput.value = "";
    renderResults("");
    searchInput.focus();
    setMobileMenu(false);
    if (mobileToggle) {
      mobileToggle.classList.remove("is-open");
    }
  }

  function closeSearch() {
    if (!searchModal) {
      return;
    }
    searchModal.setAttribute("hidden", "");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (searchTrigger) {
    searchTrigger.addEventListener("click", openSearch);
  }

  if (searchClose) {
    searchClose.addEventListener("click", closeSearch);
  }

  var backdrop = searchModal
    ? searchModal.querySelector("[data-close-search]")
    : null;
  if (backdrop) {
    backdrop.addEventListener("click", closeSearch);
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value.trim());
    });

    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        updateActive(activeIndex + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        updateActive(activeIndex - 1);
      } else if (event.key === "Enter") {
        var nodes = searchResults.querySelectorAll(".search-result");
        var target = activeIndex >= 0 ? nodes[activeIndex] : nodes[0];
        if (target) {
          event.preventDefault();
          window.location.href = target.href;
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeSearch();
      }
    });
  }

  /* Focus trap + global shortcuts */
  if (searchModal) {
    searchModal.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") {
        return;
      }
      var focusable = getFocusable();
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
    });
  }

  document.addEventListener("keydown", function (event) {
    var isOpen = searchModal && !searchModal.hasAttribute("hidden");

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (isOpen) {
        closeSearch();
      } else {
        openSearch();
      }
      return;
    }

    if (event.key === "Escape" && isOpen) {
      closeSearch();
    }
  });

  /* ======================================================================
     Subtle scroll / UI behavior
     ====================================================================== */

  var ticking = false;

  function onScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );

  onScroll();
})();
