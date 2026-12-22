/* ============================================================
   HuziKit Blog — article.js
   Navbar dropdowns, mobile menu, accessible search modal,
   and subtle scroll behavior. No globals, no storage.
   ============================================================ */
(function () {
  "use strict";

  /* ============================================================
     1. Tool index (used by the search modal)
     ============================================================ */
  var TOOLS = [
    /* Text Tools */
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

    /* Calculators */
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

    /* Image & PDF */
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

    /* Developer */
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

  /* ============================================================
     2. Navbar dropdowns (click, keyboard, outside click)
     ============================================================ */
  var dropdowns = Array.prototype.slice.call(
    document.querySelectorAll(".nav-dropdown"),
  );

  function closeAllDropdowns(except) {
    dropdowns.forEach(function (dropdown) {
      if (dropdown === except) {
        return;
      }
      dropdown.classList.remove("is-open");
      var toggle = dropdown.querySelector(".dropdown-toggle");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  dropdowns.forEach(function (dropdown) {
    var toggle = dropdown.querySelector(".dropdown-toggle");
    var menu = dropdown.querySelector(".dropdown-menu");
    if (!toggle || !menu) {
      return;
    }

    var items = Array.prototype.slice.call(
      menu.querySelectorAll(".dropdown-item"),
    );

    toggle.addEventListener("click", function () {
      var isOpen = dropdown.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (isOpen) {
        closeAllDropdowns(dropdown);
      }
    });

    toggle.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown" && items.length) {
        event.preventDefault();
        dropdown.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        closeAllDropdowns(dropdown);
        items[0].focus();
      }
    });

    items.forEach(function (item, index) {
      item.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          var next = items[(index + 1) % items.length];
          next.focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          var prev = items[(index - 1 + items.length) % items.length];
          prev.focus();
        } else if (event.key === "Escape") {
          event.preventDefault();
          closeAllDropdowns(null);
          toggle.focus();
        }
      });
    });

    dropdown.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        dropdown.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-dropdown")) {
      closeAllDropdowns(null);
    }
  });

  /* ============================================================
     3. Mobile menu toggle
     ============================================================ */
  var mobileToggle = document.getElementById("mobileMenuToggle");
  var navMenu = document.getElementById("primaryNav");

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      mobileToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu",
      );
    });

    navMenu.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        navMenu.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileToggle.setAttribute("aria-label", "Open menu");
        mobileToggle.focus();
      }
    });
  }

  /* ============================================================
     4. Search modal
     ============================================================ */
  var searchModal = document.getElementById("searchModal");
  var searchTrigger = document.getElementById("searchTrigger");
  var searchInput = document.getElementById("searchInput");
  var searchResults = document.getElementById("searchResults");
  var lastFocused = null;
  var activeIndex = -1;
  var currentResults = [];

  function isModalOpen() {
    return searchModal && searchModal.classList.contains("is-open");
  }

  function buildResultItem(tool, index) {
    var li = document.createElement("li");
    li.className = "search-result-item";
    li.setAttribute("role", "option");
    li.setAttribute("id", "search-option-" + index);
    li.setAttribute("aria-selected", "false");
    li.dataset.url = tool.url;

    var name = document.createElement("span");
    name.className = "search-result-name";
    name.textContent = tool.name;

    var cat = document.createElement("span");
    cat.className = "search-result-cat";
    cat.textContent = tool.category;

    li.appendChild(name);
    li.appendChild(cat);
    return li;
  }

  function setActiveIndex(index) {
    var items = Array.prototype.slice.call(
      searchResults.querySelectorAll(".search-result-item"),
    );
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
      item.setAttribute("aria-selected", i === activeIndex ? "true" : "false");
    });
    searchInput.setAttribute("aria-activedescendant", items[activeIndex].id);
    items[activeIndex].scrollIntoView({ block: "nearest" });
  }

  function renderResults(query) {
    var term = query.trim().toLowerCase();
    searchResults.innerHTML = "";
    activeIndex = -1;
    searchInput.removeAttribute("aria-activedescendant");

    if (!term) {
      currentResults = TOOLS.slice();
    } else {
      currentResults = TOOLS.filter(function (tool) {
        return (
          tool.name.toLowerCase().indexOf(term) !== -1 ||
          tool.category.toLowerCase().indexOf(term) !== -1
        );
      });
    }

    if (!currentResults.length) {
      var empty = document.createElement("li");
      empty.className = "search-empty";
      empty.textContent = "No results";
      searchResults.appendChild(empty);
      return;
    }

    currentResults.forEach(function (tool, index) {
      searchResults.appendChild(buildResultItem(tool, index));
    });
  }

  function openModal() {
    if (!searchModal) {
      return;
    }
    lastFocused = document.activeElement;
    searchModal.classList.add("is-open");
    searchModal.setAttribute("aria-hidden", "false");
    renderResults("");
    searchInput.value = "";
    searchInput.focus();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!searchModal) {
      return;
    }
    searchModal.classList.remove("is-open");
    searchModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    } else if (searchTrigger) {
      searchTrigger.focus();
    }
  }

  function openResult(index) {
    var items = Array.prototype.slice.call(
      searchResults.querySelectorAll(".search-result-item"),
    );
    if (index < 0 || index >= items.length) {
      return;
    }
    var url = items[index].dataset.url;
    if (url) {
      window.location.href = url;
    }
  }

  if (searchModal && searchTrigger && searchInput && searchResults) {
    searchTrigger.addEventListener("click", openModal);

    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });

    searchResults.addEventListener("click", function (event) {
      var item = event.target.closest(".search-result-item");
      if (item && item.dataset.url) {
        window.location.href = item.dataset.url;
      }
    });

    searchModal.addEventListener("click", function (event) {
      if (event.target.hasAttribute("data-modal-close")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      var isK = event.key === "k" || event.key === "K";

      if ((event.ctrlKey || event.metaKey) && isK) {
        event.preventDefault();
        if (isModalOpen()) {
          closeModal();
        } else {
          openModal();
        }
        return;
      }

      if (!isModalOpen()) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex(activeIndex + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex(activeIndex - 1);
      } else if (event.key === "Enter") {
        if (activeIndex >= 0) {
          event.preventDefault();
          openResult(activeIndex);
        }
      } else if (event.key === "Tab") {
        var focusables = searchModal.querySelectorAll(
          'input, button, [href], [tabindex]:not([tabindex="-1"])',
        );
        var list = Array.prototype.slice.call(focusables);
        if (!list.length) {
          return;
        }
        var first = list[0];
        var last = list[list.length - 1];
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
     5. Subtle scroll / UI behavior
     ============================================================ */
  var header = document.getElementById("navbar");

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

  window.addEventListener("resize", function () {
    if (window.innerWidth > 992 && navMenu) {
      navMenu.classList.remove("is-open");
      if (mobileToggle) {
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileToggle.setAttribute("aria-label", "Open menu");
      }
    }
  });
})();
