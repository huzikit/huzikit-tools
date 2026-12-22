(function () {
  "use strict";

  /* ========================================================================
     1. Navbar Dropdowns & Mobile Menu
     ======================================================================== */
  const header = document.querySelector(".site-header");
  const primaryNav = document.getElementById("primary-nav");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const dropdowns = Array.from(document.querySelectorAll(".nav-item.dropdown"));

  function closeAllDropdowns(exceptItem) {
    dropdowns.forEach(function (item) {
      if (item !== exceptItem) {
        item.classList.remove("active");
        const toggle = item.querySelector(".dropdown-toggle");
        if (toggle) {
          toggle.classList.remove("active");
          toggle.setAttribute("aria-expanded", "false");
        }
      }
    });
  }

  function openDropdown(item, focusFirstItem) {
    closeAllDropdowns(item);
    item.classList.add("active");
    const toggle = item.querySelector(".dropdown-toggle");
    if (toggle) {
      toggle.classList.add("active");
      toggle.setAttribute("aria-expanded", "true");
    }
    if (focusFirstItem) {
      const firstLink = item.querySelector(".dropdown-item");
      if (firstLink) {
        firstLink.focus();
      }
    }
  }

  function closeMobileMenu() {
    if (!primaryNav || !mobileToggle) {
      return;
    }
    primaryNav.classList.remove("is-open");
    mobileToggle.setAttribute("aria-expanded", "false");
    closeAllDropdowns(null);
  }

  if (mobileToggle && primaryNav) {
    mobileToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      if (!isOpen) {
        closeAllDropdowns(null);
      }
    });
  }

  if (header) {
    header.addEventListener("click", function (event) {
      const toggle = event.target.closest(".dropdown-toggle");
      if (!toggle) {
        return;
      }
      const item = toggle.closest(".nav-item.dropdown");
      if (!item) {
        return;
      }
      const isOpen = item.classList.contains("active");
      if (isOpen) {
        closeAllDropdowns(null);
      } else {
        openDropdown(item, false);
      }
    });

    header.addEventListener("keydown", function (event) {
      const toggle = event.target.closest(".dropdown-toggle");
      const menuLink = event.target.closest(".dropdown-item");

      if (toggle) {
        const item = toggle.closest(".nav-item.dropdown");
        if (!item) {
          return;
        }
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          const isOpen = item.classList.contains("active");
          if (isOpen) {
            closeAllDropdowns(null);
          } else {
            openDropdown(item, true);
          }
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          openDropdown(item, true);
        } else if (event.key === "Escape") {
          closeAllDropdowns(null);
          toggle.focus();
        }
        return;
      }

      if (menuLink) {
        const item = menuLink.closest(".nav-item.dropdown");
        if (!item) {
          return;
        }
        const links = Array.from(item.querySelectorAll(".dropdown-item"));
        const currentIndex = links.indexOf(menuLink);

        if (event.key === "ArrowDown") {
          event.preventDefault();
          const next = links[(currentIndex + 1) % links.length];
          if (next) {
            next.focus();
          }
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          const prev = links[(currentIndex - 1 + links.length) % links.length];
          if (prev) {
            prev.focus();
          }
        } else if (event.key === "Home") {
          event.preventDefault();
          if (links[0]) {
            links[0].focus();
          }
        } else if (event.key === "End") {
          event.preventDefault();
          if (links[links.length - 1]) {
            links[links.length - 1].focus();
          }
        } else if (event.key === "Escape") {
          event.preventDefault();
          const parentToggle = item.querySelector(".dropdown-toggle");
          closeAllDropdowns(null);
          if (parentToggle) {
            parentToggle.focus();
          }
        }
      }
    });
  }

  document.addEventListener("click", function (event) {
    if (header && !header.contains(event.target)) {
      closeAllDropdowns(null);
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 992) {
      closeMobileMenu();
    }
  });

  /* ========================================================================
     2. Search Modal (32 Navbar Items + Keyboard Navigation + Focus Trap)
     ======================================================================== */
  const NAV_ITEMS = [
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

  const searchTrigger = document.getElementById("search-trigger");
  const searchModal = document.getElementById("search-modal");
  const searchInput = document.getElementById("search-modal-input");
  const searchCloseBtn = document.getElementById("search-close-btn");
  const searchResultsList = document.getElementById("search-results-list");
  const searchEmptyState = document.getElementById("search-empty-state");

  let lastFocusedBeforeModal = null;
  let activeResultIndex = -1;
  let currentMatches = [];

  function renderSearchResults(query) {
    if (!searchResultsList || !searchEmptyState) {
      return;
    }

    const q = query.trim().toLowerCase();
    currentMatches = q
      ? NAV_ITEMS.filter(function (item) {
          return (
            item.name.toLowerCase().indexOf(q) !== -1 ||
            item.category.toLowerCase().indexOf(q) !== -1
          );
        })
      : NAV_ITEMS.slice();

    searchResultsList.innerHTML = "";
    activeResultIndex = currentMatches.length > 0 ? 0 : -1;

    if (currentMatches.length === 0) {
      searchResultsList.hidden = true;
      searchEmptyState.hidden = false;
      return;
    }

    searchEmptyState.hidden = true;
    searchResultsList.hidden = false;

    const fragment = document.createDocumentFragment();
    currentMatches.forEach(function (item, index) {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", String(index === activeResultIndex));

      const link = document.createElement("a");
      link.href = item.url;
      link.className =
        "search-result-link" +
        (index === activeResultIndex ? " is-active" : "");
      link.dataset.index = String(index);

      const nameSpan = document.createElement("span");
      nameSpan.className = "search-result-name";
      nameSpan.textContent = item.name;

      const catSpan = document.createElement("span");
      catSpan.className = "search-result-cat";
      catSpan.textContent = item.category;

      link.appendChild(nameSpan);
      link.appendChild(catSpan);
      li.appendChild(link);
      fragment.appendChild(li);
    });

    searchResultsList.appendChild(fragment);
  }

  function updateActiveSearchResult(newIndex) {
    if (!searchResultsList || currentMatches.length === 0) {
      return;
    }
    const links = Array.from(
      searchResultsList.querySelectorAll(".search-result-link"),
    );
    const options = Array.from(
      searchResultsList.querySelectorAll('[role="option"]'),
    );
    if (links.length === 0) {
      return;
    }

    activeResultIndex = (newIndex + links.length) % links.length;
    links.forEach(function (link, idx) {
      const active = idx === activeResultIndex;
      link.classList.toggle("is-active", active);
      if (options[idx]) {
        options[idx].setAttribute("aria-selected", String(active));
      }
      if (active) {
        link.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function openSearchModal(triggerElement) {
    if (!searchModal || !searchInput) {
      return;
    }
    lastFocusedBeforeModal = triggerElement || document.activeElement;
    closeAllDropdowns(null);
    closeMobileMenu();
    searchModal.hidden = false;
    searchInput.value = "";
    renderSearchResults("");
    searchInput.focus();
  }

  function closeSearchModal() {
    if (!searchModal || searchModal.hidden) {
      return;
    }
    searchModal.hidden = true;
    if (
      lastFocusedBeforeModal &&
      typeof lastFocusedBeforeModal.focus === "function"
    ) {
      lastFocusedBeforeModal.focus();
    }
    lastFocusedBeforeModal = null;
  }

  if (searchTrigger) {
    searchTrigger.addEventListener("click", function () {
      openSearchModal(searchTrigger);
    });
  }

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", closeSearchModal);
  }

  if (searchModal) {
    searchModal.addEventListener("click", function (event) {
      if (event.target === searchModal) {
        closeSearchModal();
      }
    });

    searchModal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSearchModal();
        return;
      }

      if (event.key === "Tab") {
        const focusable = Array.from(
          searchModal.querySelectorAll("input, button, a[href]"),
        ).filter(function (el) {
          return !el.hidden && el.offsetParent !== null;
        });
        if (focusable.length === 0) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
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

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearchResults(searchInput.value);
    });

    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        updateActiveSearchResult(activeResultIndex + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        updateActiveSearchResult(activeResultIndex - 1);
      } else if (event.key === "Enter") {
        if (activeResultIndex >= 0 && currentMatches[activeResultIndex]) {
          event.preventDefault();
          window.location.href = currentMatches[activeResultIndex].url;
        }
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (searchModal && !searchModal.hidden) {
        closeSearchModal();
      } else {
        openSearchModal(searchTrigger || document.activeElement);
      }
    }
  });

  /* ========================================================================
     3. Category Filter Bar (Progressive Enhancement)
     ======================================================================== */
  const filterBar = document.querySelector(".filter-bar");
  const filterChips = Array.from(document.querySelectorAll(".filter-chip"));
  const filterStatus = document.getElementById("filter-status");
  const featuredSection = document.getElementById("featured-section");
  const allCards = Array.from(
    document.querySelectorAll(".article-card[data-category]"),
  );

  if (filterBar && filterChips.length > 0 && allCards.length > 0) {
    filterBar.addEventListener("click", function (event) {
      const chip = event.target.closest(".filter-chip");
      if (!chip) {
        return;
      }

      const selectedCategory = chip.dataset.filter || "all";

      filterChips.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn === chip));
      });

      let visibleCount = 0;
      let featuredVisible = false;

      allCards.forEach(function (card) {
        const cardCategory = card.dataset.category || "";
        const matches =
          selectedCategory === "all" || cardCategory === selectedCategory;
        card.hidden = !matches;

        if (matches) {
          visibleCount += 1;
          if (card.classList.contains("article-card-featured")) {
            featuredVisible = true;
          }
        }
      });

      if (featuredSection) {
        featuredSection.hidden = !featuredVisible;
      }

      if (filterStatus) {
        if (selectedCategory === "all") {
          filterStatus.textContent =
            "Showing all " + visibleCount + " articles.";
        } else {
          filterStatus.textContent =
            "Showing " +
            visibleCount +
            " " +
            (visibleCount === 1 ? "article" : "articles") +
            " in " +
            selectedCategory +
            ".";
        }
      }
    });
  }

  /* ========================================================================
     4. Reveal-on-Scroll (IntersectionObserver, Opacity & Transform Only)
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const revealTargets = Array.from(
    document.querySelectorAll(".reveal-on-scroll"),
  );

  if (
    !prefersReducedMotion &&
    "IntersectionObserver" in window &&
    revealTargets.length > 0
  ) {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal-ready");
    });

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.08,
      },
    );

    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ========================================================================
     5. Optional Hero Blob Mouse Parallax (Desktop Fine Pointer Only)
     ======================================================================== */
  const heroSection = document.querySelector(".blog-hero");
  const parallaxBlobs = Array.from(
    document.querySelectorAll(".hero-blob[data-parallax]"),
  );
  const hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  if (
    !prefersReducedMotion &&
    hasFinePointer &&
    heroSection &&
    parallaxBlobs.length > 0
  ) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    function updateParallax() {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      parallaxBlobs.forEach(function (blob) {
        const depth = Number(blob.dataset.parallax) || 12;
        const offsetX = (currentX * depth).toFixed(2);
        const offsetY = (currentY * depth).toFixed(2);
        blob.style.transform =
          "translate3d(" + offsetX + "px, " + offsetY + "px, 0)";
      });

      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        rafId = window.requestAnimationFrame(updateParallax);
      } else {
        rafId = null;
      }
    }

    heroSection.addEventListener(
      "mousemove",
      function (event) {
        const rect = heroSection.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
          return;
        }
        targetX = (event.clientX - rect.left) / rect.width - 0.5;
        targetY = (event.clientY - rect.top) / rect.height - 0.5;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true },
    );

    heroSection.addEventListener(
      "mouseleave",
      function () {
        targetX = 0;
        targetY = 0;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true },
    );
  }
})();
