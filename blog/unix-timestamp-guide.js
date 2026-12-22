(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Tools & Navigation Data (32 canonical HuziKit URLs)
     ------------------------------------------------------------------------ */
  var SEARCH_ITEMS = [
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

    { name: "Blog", category: "Pages", url: "https://www.huzikit.com/blog/" },
    {
      name: "About",
      category: "Pages",
      url: "https://www.huzikit.com/about.html",
    },
  ];

  var DESKTOP_BREAKPOINT = 992;

  /* ------------------------------------------------------------------------
     2. Navbar Dropdowns & Mobile Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var navList = document.getElementById("nav-list");
    var mobileToggle = document.querySelector(".mobile-menu-toggle");
    var dropdowns = Array.prototype.slice.call(
      document.querySelectorAll(".nav-item.dropdown"),
    );
    var finePointerQuery = window.matchMedia
      ? window.matchMedia("(pointer: fine)")
      : null;

    function isDesktopMode() {
      return window.innerWidth >= DESKTOP_BREAKPOINT;
    }

    function isDesktopHoverEnabled() {
      return isDesktopMode() && (!finePointerQuery || finePointerQuery.matches);
    }

    function closeDropdown(dropdown, restoreFocus) {
      if (!dropdown) return;
      var toggle = dropdown.querySelector(".dropdown-toggle");
      dropdown.classList.remove("active");
      if (toggle) {
        toggle.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
        if (restoreFocus) {
          toggle.focus();
        }
      }
    }

    function closeAllDropdowns(exceptDropdown, restoreFocus) {
      dropdowns.forEach(function (dropdown) {
        if (dropdown !== exceptDropdown) {
          closeDropdown(
            dropdown,
            restoreFocus && dropdown.classList.contains("active"),
          );
        }
      });
    }

    function openDropdown(dropdown) {
      if (!dropdown) return;
      closeAllDropdowns(dropdown, false);
      var toggle = dropdown.querySelector(".dropdown-toggle");
      dropdown.classList.add("active");
      if (toggle) {
        toggle.classList.add("active");
        toggle.setAttribute("aria-expanded", "true");
      }
    }

    function setMobileMenuOpen(open) {
      if (!navList || !mobileToggle) return;
      navList.classList.toggle("open", open);
      mobileToggle.classList.toggle("open", open);
      mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
      mobileToggle.setAttribute(
        "aria-label",
        open ? "Close menu" : "Open menu",
      );
      if (!open) {
        closeAllDropdowns(null, false);
      }
    }

    dropdowns.forEach(function (dropdown) {
      var toggle = dropdown.querySelector(".dropdown-toggle");
      var menu = dropdown.querySelector(".dropdown-menu");
      if (!toggle || !menu) return;

      var items = Array.prototype.slice.call(
        menu.querySelectorAll(".dropdown-item"),
      );

      toggle.addEventListener("click", function (event) {
        event.stopPropagation();
        var isOpen = dropdown.classList.contains("active");
        if (isOpen) {
          closeDropdown(dropdown, false);
        } else {
          openDropdown(dropdown);
        }
      });

      toggle.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          openDropdown(dropdown);
          if (items.length > 0) {
            items[0].focus();
          }
        } else if (event.key === "Escape") {
          if (dropdown.classList.contains("active")) {
            event.preventDefault();
            closeDropdown(dropdown, true);
          }
        }
      });

      items.forEach(function (item, index) {
        item.addEventListener("keydown", function (event) {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            items[(index + 1) % items.length].focus();
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            items[(index - 1 + items.length) % items.length].focus();
          } else if (event.key === "Escape") {
            event.preventDefault();
            closeDropdown(dropdown, true);
          }
        });
      });

      dropdown.addEventListener("mouseenter", function () {
        if (isDesktopHoverEnabled()) {
          openDropdown(dropdown);
        }
      });

      dropdown.addEventListener("mouseleave", function () {
        if (isDesktopHoverEnabled()) {
          closeDropdown(dropdown, false);
        }
      });

      dropdown.addEventListener("focusin", function () {
        if (isDesktopMode()) {
          openDropdown(dropdown);
        }
      });

      dropdown.addEventListener("focusout", function (event) {
        if (!isDesktopMode()) return;
        var nextTarget = event.relatedTarget;
        if (!nextTarget || !dropdown.contains(nextTarget)) {
          closeDropdown(dropdown, false);
        }
      });
    });

    if (mobileToggle && navList) {
      mobileToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        var nextState = !navList.classList.contains("open");
        setMobileMenuOpen(nextState);
      });

      var navLinks = Array.prototype.slice.call(navList.querySelectorAll("a"));
      navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          setMobileMenuOpen(false);
        });
      });
    }

    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target) return;
      var clickedInsideDropdown = dropdowns.some(function (dropdown) {
        return dropdown.contains(target);
      });
      if (!clickedInsideDropdown) {
        closeAllDropdowns(null, false);
      }
      if (navList && mobileToggle && navList.classList.contains("open")) {
        if (!navList.contains(target) && !mobileToggle.contains(target)) {
          setMobileMenuOpen(false);
        }
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      var activeDropdown = dropdowns.find(function (dropdown) {
        return dropdown.classList.contains("active");
      });
      if (activeDropdown) {
        var insideDropdown = activeDropdown.contains(document.activeElement);
        closeAllDropdowns(null, insideDropdown);
      }
      if (navList && navList.classList.contains("open")) {
        var insideMobileNav = navList.contains(document.activeElement);
        setMobileMenuOpen(false);
        if (insideMobileNav && mobileToggle) {
          mobileToggle.focus();
        }
      }
    });

    window.addEventListener("resize", function () {
      if (isDesktopMode()) {
        setMobileMenuOpen(false);
        closeAllDropdowns(null, false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Search Modal (created dynamically in JS)
     ------------------------------------------------------------------------ */
  function initSearchModal() {
    var triggerBtn = document.querySelector(".search-trigger-btn");
    var overlay = null;
    var dialog = null;
    var input = null;
    var closeBtn = null;
    var resultsList = null;
    var emptyMsg = null;
    var activeTrigger = null;
    var activeIndex = -1;
    var renderedOptions = [];

    function createSearchOverlay() {
      overlay = document.createElement("div");
      overlay.className = "ak-search-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Search tools");

      dialog = document.createElement("div");
      dialog.className = "ak-search-dialog";

      var header = document.createElement("div");
      header.className = "ak-search-header";

      var svgNS = "http://www.w3.org/2000/svg";
      var icon = document.createElementNS(svgNS, "svg");
      icon.setAttribute("class", "ak-search-icon");
      icon.setAttribute("width", "18");
      icon.setAttribute("height", "18");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("fill", "none");
      icon.setAttribute("stroke", "currentColor");
      icon.setAttribute("stroke-width", "2");
      icon.setAttribute("stroke-linecap", "round");
      icon.setAttribute("stroke-linejoin", "round");
      icon.setAttribute("aria-hidden", "true");

      var circle = document.createElementNS(svgNS, "circle");
      circle.setAttribute("cx", "11");
      circle.setAttribute("cy", "11");
      circle.setAttribute("r", "8");
      var line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", "21");
      line.setAttribute("y1", "21");
      line.setAttribute("x2", "16.65");
      line.setAttribute("y2", "16.65");
      icon.appendChild(circle);
      icon.appendChild(line);

      input = document.createElement("input");
      input.type = "text";
      input.className = "ak-search-input";
      input.placeholder = "Search HuziKit tools and pages...";
      input.setAttribute("aria-label", "Search tools");
      input.setAttribute("autocomplete", "off");
      input.setAttribute("aria-controls", "ak-search-results");

      closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "ak-search-close";
      closeBtn.textContent = "Esc";
      closeBtn.setAttribute("aria-label", "Close search");

      resultsList = document.createElement("ul");
      resultsList.id = "ak-search-results";
      resultsList.className = "ak-search-results";
      resultsList.setAttribute("role", "listbox");
      resultsList.setAttribute("aria-label", "Search results");

      emptyMsg = document.createElement("p");
      emptyMsg.className = "ak-search-empty";
      emptyMsg.textContent = "No results found.";
      emptyMsg.hidden = true;

      header.appendChild(icon);
      header.appendChild(input);
      header.appendChild(closeBtn);
      dialog.appendChild(header);
      dialog.appendChild(resultsList);
      dialog.appendChild(emptyMsg);
      overlay.appendChild(dialog);

      overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
          closeModal();
        }
      });

      closeBtn.addEventListener("click", function () {
        closeModal();
      });

      input.addEventListener("input", function () {
        renderResults(input.value);
      });

      overlay.addEventListener("keydown", handleModalKeydown);
    }

    function setActiveOption(nextIndex) {
      if (renderedOptions.length === 0) {
        activeIndex = -1;
        input.removeAttribute("aria-activedescendant");
        return;
      }

      if (nextIndex < 0) {
        nextIndex = renderedOptions.length - 1;
      } else if (nextIndex >= renderedOptions.length) {
        nextIndex = 0;
      }

      renderedOptions.forEach(function (entry, index) {
        var isCurrent = index === nextIndex;
        entry.element.classList.toggle("is-active", isCurrent);
        entry.element.setAttribute(
          "aria-selected",
          isCurrent ? "true" : "false",
        );
      });

      activeIndex = nextIndex;
      var activeEntry = renderedOptions[activeIndex];
      if (activeEntry) {
        input.setAttribute("aria-activedescendant", activeEntry.element.id);
        activeEntry.element.scrollIntoView({ block: "nearest" });
      }
    }

    function renderResults(rawQuery) {
      if (!resultsList || !emptyMsg) return;
      var query = (rawQuery || "").trim().toLowerCase();
      resultsList.innerHTML = "";
      renderedOptions = [];
      activeIndex = -1;

      var matches = SEARCH_ITEMS.filter(function (item) {
        if (!query) return true;
        return (
          item.name.toLowerCase().indexOf(query) !== -1 ||
          item.category.toLowerCase().indexOf(query) !== -1
        );
      });

      if (matches.length === 0) {
        resultsList.hidden = true;
        emptyMsg.hidden = false;
        input.removeAttribute("aria-activedescendant");
        return;
      }

      resultsList.hidden = false;
      emptyMsg.hidden = true;

      var groups = [];
      var groupMap = {};
      matches.forEach(function (item) {
        if (!groupMap[item.category]) {
          groupMap[item.category] = [];
          groups.push(item.category);
        }
        groupMap[item.category].push(item);
      });

      var optionCounter = 0;
      groups.forEach(function (categoryName) {
        var groupHeading = document.createElement("li");
        groupHeading.className = "ak-search-group";
        groupHeading.setAttribute("role", "presentation");
        groupHeading.textContent = categoryName;
        resultsList.appendChild(groupHeading);

        groupMap[categoryName].forEach(function (item) {
          var li = document.createElement("li");
          li.setAttribute("role", "presentation");

          var optionLink = document.createElement("a");
          optionLink.id = "ak-search-opt-" + optionCounter;
          optionLink.className = "ak-search-option";
          optionLink.href = item.url;
          optionLink.setAttribute("role", "option");
          optionLink.setAttribute("aria-selected", "false");

          var nameSpan = document.createElement("span");
          nameSpan.textContent = item.name;

          var catSpan = document.createElement("span");
          catSpan.className = "ak-search-option-cat";
          catSpan.textContent = item.category;

          optionLink.appendChild(nameSpan);
          optionLink.appendChild(catSpan);

          (function (optIndex) {
            optionLink.addEventListener("mouseenter", function () {
              setActiveOption(optIndex);
            });
          })(optionCounter);

          li.appendChild(optionLink);
          resultsList.appendChild(li);
          renderedOptions.push({ element: optionLink, item: item });
          optionCounter += 1;
        });
      });

      setActiveOption(0);
    }

    function getFocusableElements() {
      if (!dialog) return [];
      var candidates = dialog.querySelectorAll("input, button, a[href]");
      return Array.prototype.slice.call(candidates).filter(function (el) {
        return !el.hidden && el.offsetParent !== null;
      });
    }

    function handleModalKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveOption(activeIndex + 1);
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveOption(activeIndex - 1);
        return;
      }

      if (event.key === "Enter" && document.activeElement === input) {
        if (activeIndex >= 0 && renderedOptions[activeIndex]) {
          event.preventDefault();
          window.location.href = renderedOptions[activeIndex].item.url;
        }
        return;
      }

      if (event.key === "Tab") {
        var focusable = getFocusableElements();
        if (focusable.length === 0) return;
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
    }

    function openModal(sourceElement) {
      if (!overlay) {
        createSearchOverlay();
      }
      if (overlay.parentNode !== document.body) {
        document.body.appendChild(overlay);
      }
      activeTrigger = sourceElement || triggerBtn || document.activeElement;
      document.body.classList.add("ak-modal-open");
      input.value = "";
      renderResults("");
      input.focus();
    }

    function closeModal() {
      if (!overlay) return;
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
      document.body.classList.remove("ak-modal-open");
      if (activeTrigger && typeof activeTrigger.focus === "function") {
        activeTrigger.focus();
      }
      activeTrigger = null;
    }

    if (triggerBtn) {
      triggerBtn.addEventListener("click", function () {
        openModal(triggerBtn);
      });
    }

    document.addEventListener("keydown", function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (overlay && overlay.parentNode) {
          closeModal();
        } else {
          openModal(triggerBtn || document.activeElement);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Table of Contents Active Section Highlight
     ------------------------------------------------------------------------ */
  function initTableOfContents() {
    var headings = Array.prototype.slice.call(
      document.querySelectorAll(".article-body h2[id]"),
    );
    var tocLinks = Array.prototype.slice.call(
      document.querySelectorAll(
        '.toc-sidebar a[href^="#"], .toc-mobile a[href^="#"]',
      ),
    );
    var mobileToc = document.querySelector(".toc-mobile");

    if (headings.length === 0 || tocLinks.length === 0) return;

    function setActiveLink(id) {
      tocLinks.forEach(function (link) {
        var matches = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", matches);
      });
    }

    if (mobileToc) {
      var mobileLinks = Array.prototype.slice.call(
        mobileToc.querySelectorAll('a[href^="#"]'),
      );
      mobileLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          mobileToc.open = false;
        });
      });
    }

    if (!("IntersectionObserver" in window)) {
      setActiveLink(headings[0].id);
      return;
    }

    var visibleIds = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleIds[entry.target.id] = true;
          } else {
            delete visibleIds[entry.target.id];
          }
        });

        for (var i = 0; i < headings.length; i += 1) {
          if (visibleIds[headings[i].id]) {
            setActiveLink(headings[i].id);
            return;
          }
        }
      },
      {
        rootMargin: "-100px 0px -60% 0px",
        threshold: 0,
      },
    );

    headings.forEach(function (heading) {
      observer.observe(heading);
    });

    setActiveLink(headings[0].id);
  }

  /* ------------------------------------------------------------------------
     5. Code Block Copy Buttons
     ------------------------------------------------------------------------ */
  function fallbackCopyText(text, codeElement) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();

    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }

    document.body.removeChild(textarea);

    if (!copied && codeElement && window.getSelection && document.createRange) {
      var selection = window.getSelection();
      var range = document.createRange();
      range.selectNodeContents(codeElement);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }

  function initCodeCopyButtons() {
    var codeBlocks = Array.prototype.slice.call(
      document.querySelectorAll("figure.code-block"),
    );
    if (codeBlocks.length === 0) return;

    codeBlocks.forEach(function (block) {
      var codeElement = block.querySelector("pre code");
      if (!codeElement) return;

      var header = block.querySelector(".code-block-header");
      if (!header) {
        header = document.createElement("div");
        header.className = "code-block-header";
        var pre = block.querySelector("pre");
        if (pre) {
          block.insertBefore(header, pre);
        } else {
          block.appendChild(header);
        }
      }

      if (header.querySelector(".copy-btn")) return;

      var button = document.createElement("button");
      button.type = "button";
      button.className = "copy-btn";
      button.setAttribute("aria-label", "Copy code");
      button.textContent = "Copy";

      var resetTimer = null;

      button.addEventListener("click", function () {
        var text = codeElement.textContent || "";

        function markCopied() {
          button.textContent = "Copied";
          button.classList.add("is-copied");
          if (resetTimer) {
            window.clearTimeout(resetTimer);
          }
          resetTimer = window.setTimeout(function () {
            button.textContent = "Copy";
            button.classList.remove("is-copied");
          }, 2000);
        }

        if (
          navigator.clipboard &&
          typeof navigator.clipboard.writeText === "function"
        ) {
          try {
            navigator.clipboard.writeText(text).then(
              function () {
                markCopied();
              },
              function () {
                fallbackCopyText(text, codeElement);
                markCopied();
              },
            );
          } catch (err) {
            fallbackCopyText(text, codeElement);
            markCopied();
          }
        } else {
          fallbackCopyText(text, codeElement);
          markCopied();
        }
      });

      header.appendChild(button);
    });
  }

  /* ------------------------------------------------------------------------
     6. Initialize Modules
     ------------------------------------------------------------------------ */
  function init() {
    initNavigation();
    initSearchModal();
    initTableOfContents();
    initCodeCopyButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
