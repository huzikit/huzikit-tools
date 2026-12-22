/* =========================================================
   HuziKit Blog — article.js
   Navbar dropdowns, mobile menu, accessible search modal,
   and light scroll behaviour. No globals, no tracking.
   ========================================================= */
(function () {
  "use strict";

  var doc = document;

  /* ---------------------------------------------------------
     00. Helpers
     --------------------------------------------------------- */
  function qs(selector, scope) {
    return (scope || doc).querySelector(selector);
  }

  function qsa(selector, scope) {
    return Array.prototype.slice.call(
      (scope || doc).querySelectorAll(selector),
    );
  }

  function mediaMatches(query) {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia(query).matches
    );
  }

  function prefersReducedMotion() {
    return mediaMatches("(prefers-reduced-motion: reduce)");
  }

  /* ---------------------------------------------------------
     01. The 32-tool catalogue used by the search modal
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     02. Navbar — desktop dropdown menus
     --------------------------------------------------------- */
  (function initDropdowns() {
    var items = qsa(".has-dropdown");
    if (!items.length) {
      return;
    }

    function closeAll(except) {
      items.forEach(function (item) {
        if (item === except) {
          return;
        }
        item.classList.remove("open");
        var toggle = qs(".dropdown-toggle", item);
        if (toggle) {
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    items.forEach(function (item) {
      var toggle = qs(".dropdown-toggle", item);
      var menu = qs(".dropdown", item);
      if (!toggle || !menu) {
        return;
      }

      var links = qsa('[role="menuitem"]', menu);

      toggle.addEventListener("click", function () {
        var willOpen = !item.classList.contains("open");
        closeAll(item);
        item.classList.toggle("open", willOpen);
        toggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });

      toggle.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown" && links.length) {
          event.preventDefault();
          item.classList.add("open");
          toggle.setAttribute("aria-expanded", "true");
          links[0].focus();
        }
      });

      menu.addEventListener("keydown", function (event) {
        var index = links.indexOf(doc.activeElement);

        if (event.key === "ArrowDown") {
          event.preventDefault();
          links[(index + 1) % links.length].focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          links[(index - 1 + links.length) % links.length].focus();
        } else if (event.key === "Home") {
          event.preventDefault();
          links[0].focus();
        } else if (event.key === "End") {
          event.preventDefault();
          links[links.length - 1].focus();
        } else if (event.key === "Escape") {
          event.preventDefault();
          item.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        } else if (
          event.key === "Tab" &&
          !event.shiftKey &&
          index === links.length - 1
        ) {
          item.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });

      item.addEventListener("focusout", function (event) {
        if (!item.contains(event.relatedTarget)) {
          item.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    doc.addEventListener("click", function (event) {
      if (!event.target.closest(".has-dropdown")) {
        closeAll(null);
      }
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeAll(null);
      }
    });
  })();

  /* ---------------------------------------------------------
     03. Navbar — mobile menu toggle
     --------------------------------------------------------- */
  (function initMobileMenu() {
    var toggle = qs("#mobileMenuToggle");
    var menu = qs("#mobileMenu");
    if (!toggle || !menu) {
      return;
    }

    function setOpen(isOpen) {
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
      );
      if (isOpen) {
        menu.removeAttribute("hidden");
      } else {
        menu.setAttribute("hidden", "");
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    doc.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        toggle.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (
        window.innerWidth > 992 &&
        toggle.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
      }
    });
  })();

  /* ---------------------------------------------------------
     04. Accessible search modal
     --------------------------------------------------------- */
  (function initSearch() {
    var modal = qs("#searchModal");
    var trigger = qs("#searchTrigger");
    var input = qs("#searchInput");
    var resultsEl = qs("#searchResults");
    var emptyEl = qs("#searchEmpty");
    if (!modal || !trigger || !input || !resultsEl || !emptyEl) {
      return;
    }

    var closeControls = qsa("[data-close-search]", modal);
    var resultNodes = [];
    var activeIndex = -1;
    var lastFocused = null;

    function isOpen() {
      return !modal.hasAttribute("hidden");
    }

    function buildResults(list) {
      resultsEl.textContent = "";
      resultNodes = [];
      activeIndex = -1;

      if (!list.length) {
        emptyEl.removeAttribute("hidden");
        resultsEl.setAttribute("hidden", "");
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
        return;
      }

      emptyEl.setAttribute("hidden", "");
      resultsEl.removeAttribute("hidden");
      input.setAttribute("aria-expanded", "true");

      var fragment = doc.createDocumentFragment();

      list.forEach(function (tool, index) {
        var li = doc.createElement("li");
        li.className = "search-result";
        li.setAttribute("role", "option");
        li.id = "search-option-" + index;
        li.setAttribute("aria-selected", "false");

        var link = doc.createElement("a");
        link.className = "search-result-link";
        link.href = tool.url;

        var name = doc.createElement("span");
        name.className = "search-result-name";
        name.textContent = tool.name;

        var category = doc.createElement("span");
        category.className = "search-result-category";
        category.textContent = tool.category;

        link.appendChild(name);
        link.appendChild(category);
        li.appendChild(link);
        fragment.appendChild(li);
      });

      resultsEl.appendChild(fragment);
      resultNodes = qsa(".search-result", resultsEl);
      input.removeAttribute("aria-activedescendant");
    }

    function filter(query) {
      var term = query.trim().toLowerCase();

      if (!term) {
        return TOOLS.slice();
      }

      return TOOLS.filter(function (tool) {
        return (
          tool.name.toLowerCase().indexOf(term) !== -1 ||
          tool.category.toLowerCase().indexOf(term) !== -1
        );
      });
    }

    function setActive(index) {
      if (!resultNodes.length) {
        return;
      }

      var bounded = (index + resultNodes.length) % resultNodes.length;

      resultNodes.forEach(function (node, nodeIndex) {
        var selected = nodeIndex === bounded;
        node.classList.toggle("is-active", selected);
        node.setAttribute("aria-selected", selected ? "true" : "false");
      });

      activeIndex = bounded;
      input.setAttribute("aria-activedescendant", resultNodes[bounded].id);

      var activeNode = resultNodes[bounded];
      if (activeNode.scrollIntoView) {
        activeNode.scrollIntoView({ block: "nearest" });
      }
    }

    function activateCurrent() {
      if (activeIndex === -1 && resultNodes.length) {
        setActive(0);
      }
      var current = resultNodes[activeIndex];
      if (!current) {
        return;
      }
      var link = qs("a", current);
      if (link) {
        window.location.href = link.href;
      }
    }

    function openModal() {
      lastFocused = doc.activeElement;
      modal.removeAttribute("hidden");
      doc.body.style.overflow = "hidden";
      input.value = "";
      buildResults(TOOLS);
      input.focus();
    }

    function closeModal() {
      modal.setAttribute("hidden", "");
      doc.body.style.overflow = "";
      input.setAttribute("aria-expanded", "false");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      } else {
        trigger.focus();
      }
    }

    trigger.addEventListener("click", openModal);

    closeControls.forEach(function (control) {
      control.addEventListener("click", closeModal);
    });

    input.addEventListener("input", function () {
      buildResults(filter(input.value));
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive(activeIndex + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive(activeIndex - 1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        activateCurrent();
      } else if (event.key === "Home" && resultNodes.length) {
        event.preventDefault();
        setActive(0);
      } else if (event.key === "End" && resultNodes.length) {
        event.preventDefault();
        setActive(resultNodes.length - 1);
      }
    });

    doc.addEventListener("keydown", function (event) {
      var isShortcut =
        (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

      if (isShortcut) {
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

      if (event.key === "Tab") {
        var focusables = qsa(
          "a[href], button:not([disabled]), input:not([disabled])",
          modal,
        ).filter(function (element) {
          return element.offsetParent !== null;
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
    });
  })();

  /* ---------------------------------------------------------
     05. Scroll + reveal behaviour
     --------------------------------------------------------- */
  (function initScrollUI() {
    var header = qs("#navbar");

    if (header) {
      var updateHeader = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      updateHeader();
      window.addEventListener("scroll", updateHeader, { passive: true });
    }

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      return;
    }

    var targets = qsa(
      ".article-header, .lead-visual, .article-section, .callout",
    );
    if (!targets.length) {
      return;
    }

    targets.forEach(function (element) {
      element.classList.add("reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    targets.forEach(function (element) {
      observer.observe(element);
    });
  })();
})();
