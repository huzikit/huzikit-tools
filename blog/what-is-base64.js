/* =========================================================
   HuziKit — Blog Article Scripts
   Vanilla JS only. One strict IIFE, no globals.
   ========================================================= */
(function () {
  "use strict";

  /* -------------------------------------------------------
     Tool catalog (30 tools across four categories)
     ------------------------------------------------------- */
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

  /* -------------------------------------------------------
     Navbar dropdowns + mobile menu
     ------------------------------------------------------- */
  function initNavbar() {
    var header = document.getElementById("navbar");
    if (!header) {
      return;
    }

    var dropdownItems = Array.prototype.slice.call(
      header.querySelectorAll(".has-dropdown"),
    );

    /* Desktop dropdown toggles */
    dropdownItems.forEach(function (item) {
      var toggle = item.querySelector(".dropdown-toggle");
      if (!toggle) {
        return;
      }

      toggle.addEventListener("click", function (event) {
        event.preventDefault();
        var willOpen = !item.classList.contains("is-open");
        closeAllDropdowns();
        if (willOpen) {
          item.classList.add("is-open");
          toggle.setAttribute("aria-expanded", "true");
        }
      });

      toggle.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          item.classList.add("is-open");
          toggle.setAttribute("aria-expanded", "true");
          var first = item.querySelector(".dropdown-link");
          if (first) {
            first.focus();
          }
        }
      });

      item.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          item.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        }
      });

      item.addEventListener("focusout", function (event) {
        if (!item.contains(event.relatedTarget)) {
          item.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    function closeAllDropdowns() {
      dropdownItems.forEach(function (item) {
        item.classList.remove("is-open");
        var toggle = item.querySelector(".dropdown-toggle");
        if (toggle) {
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) {
        closeAllDropdowns();
      }
    });

    /* Mobile menu */
    var mobileToggle = document.getElementById("mobileMenuToggle");
    var mobileMenu = document.getElementById("mobileMenu");

    if (mobileToggle && mobileMenu) {
      mobileToggle.addEventListener("click", function () {
        var isOpen = mobileMenu.classList.toggle("is-open");
        mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        mobileToggle.setAttribute(
          "aria-label",
          isOpen ? "Close menu" : "Open menu",
        );
      });

      var groupToggles = Array.prototype.slice.call(
        mobileMenu.querySelectorAll(".m-toggle"),
      );

      groupToggles.forEach(function (groupToggle) {
        groupToggle.addEventListener("click", function () {
          var listId = groupToggle.getAttribute("aria-controls");
          var list = listId ? document.getElementById(listId) : null;
          if (!list) {
            return;
          }
          var willExpand = groupToggle.getAttribute("aria-expanded") !== "true";
          groupToggle.setAttribute(
            "aria-expanded",
            willExpand ? "true" : "false",
          );
          list.hidden = !willExpand;
        });
      });

      document.addEventListener("keydown", function (event) {
        if (
          event.key === "Escape" &&
          mobileMenu.classList.contains("is-open")
        ) {
          mobileMenu.classList.remove("is-open");
          mobileToggle.setAttribute("aria-expanded", "false");
          mobileToggle.setAttribute("aria-label", "Open menu");
          mobileToggle.focus();
        }
      });
    }
  }

  /* -------------------------------------------------------
     Search modal (Ctrl+K / Cmd+K and #searchTrigger)
     ------------------------------------------------------- */
  function initSearchModal() {
    var modal = document.getElementById("searchModal");
    var backdrop = document.getElementById("searchBackdrop");
    var trigger = document.getElementById("searchTrigger");
    var closeBtn = document.getElementById("searchClose");
    var input = document.getElementById("searchInput");
    var resultsList = document.getElementById("searchResults");
    var emptyState = document.getElementById("searchEmpty");
    var kbdHint = document.getElementById("searchKbd");

    if (!modal || !trigger || !input || !resultsList) {
      return;
    }

    var activeIndex = -1;
    var currentResults = [];

    var isMac = /Mac|iPhone|iPad|iPod/.test(
      navigator.platform || navigator.userAgent,
    );
    if (kbdHint && isMac) {
      kbdHint.textContent = "\u2318 K";
    }

    function openModal() {
      modal.hidden = false;
      input.value = "";
      renderResults("");
      input.focus();
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", onKeyDown, true);
    }

    function closeModal() {
      if (modal.hidden) {
        return;
      }
      modal.hidden = true;
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown, true);
      trigger.focus();
    }

    function renderResults(query) {
      var q = query.trim().toLowerCase();
      currentResults = TOOLS.filter(function (tool) {
        if (!q) {
          return true;
        }
        return (
          tool.name.toLowerCase().indexOf(q) !== -1 ||
          tool.category.toLowerCase().indexOf(q) !== -1
        );
      });

      resultsList.innerHTML = "";
      activeIndex = -1;

      if (currentResults.length === 0) {
        emptyState.hidden = false;
        resultsList.hidden = true;
        return;
      }

      emptyState.hidden = true;
      resultsList.hidden = false;

      currentResults.forEach(function (tool, index) {
        var li = document.createElement("li");
        li.className = "search-result";
        li.setAttribute("role", "option");
        li.id = "search-result-" + index;

        var link = document.createElement("a");
        link.className = "search-result-link";
        link.href = tool.url;

        var label = document.createElement("span");
        label.className = "search-result-name";
        label.textContent = tool.name;

        var cat = document.createElement("span");
        cat.className = "search-result-cat";
        cat.textContent = tool.category;

        link.appendChild(label);
        link.appendChild(cat);
        li.appendChild(link);

        li.addEventListener("mousemove", function () {
          setActive(index);
        });

        resultsList.appendChild(li);
      });

      setActive(0);
    }

    function setActive(index) {
      var items = resultsList.querySelectorAll(".search-result");
      if (items.length === 0) {
        activeIndex = -1;
        return;
      }
      if (index < 0) {
        index = items.length - 1;
      }
      if (index >= items.length) {
        index = 0;
      }

      Array.prototype.forEach.call(items, function (item) {
        item.classList.remove("is-active");
      });
      items[index].classList.add("is-active");
      input.setAttribute("aria-activedescendant", items[index].id);
      activeIndex = index;
    }

    function getActiveLink() {
      var items = resultsList.querySelectorAll(".search-result");
      if (activeIndex < 0 || !items[activeIndex]) {
        return null;
      }
      return items[activeIndex].querySelector(".search-result-link");
    }

    function onKeyDown(event) {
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
        var link = getActiveLink();
        if (link) {
          event.preventDefault();
          window.location.href = link.href;
        }
        return;
      }

      /* Focus trap while the dialog is open */
      if (event.key === "Tab") {
        var focusables = modal.querySelectorAll("input, button, a[href]");
        if (focusables.length === 0) {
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
    }

    input.addEventListener("input", function () {
      renderResults(input.value);
    });

    trigger.addEventListener("click", openModal);

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    if (backdrop) {
      backdrop.addEventListener("click", closeModal);
    }

    document.addEventListener("keydown", function (event) {
      var key = event.key ? event.key.toLowerCase() : "";
      if ((event.ctrlKey || event.metaKey) && key === "k") {
        event.preventDefault();
        if (modal.hidden) {
          openModal();
        } else {
          closeModal();
        }
      }
    });
  }

  /* -------------------------------------------------------
     Subtle scroll / UI behavior
     ------------------------------------------------------- */
  function initScrollBehavior() {
    var header = document.getElementById("navbar");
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

  /* -------------------------------------------------------
     Boot
     ------------------------------------------------------- */
  function init() {
    initNavbar();
    initSearchModal();
    initScrollBehavior();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
