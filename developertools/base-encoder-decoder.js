(function () {
  "use strict";

  /* ========================================================================
     1. Constants & HUZIKIT_TOOLS Directory (All 30 Tools)
     ======================================================================== */

  const HUZIKIT_TOOLS = [
    // Text Tools (8)
    {
      name: "Word Counter",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/word-counter.html",
      keywords: "word count reading time essay text length",
    },
    {
      name: "Character Counter",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/character-counter.html",
      keywords: "characters letters limit twitter sms meta",
    },
    {
      name: "Case Converter",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/case-converter.html",
      keywords: "uppercase lowercase title case camel snake",
    },
    {
      name: "Remove Duplicate Lines",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/remove-duplicate-lines.html",
      keywords: "deduplicate unique lines list cleaner",
    },
    {
      name: "Lorem Ipsum Generator",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/loremipsumgenerator.html",
      keywords: "placeholder dummy text paragraphs design",
    },
    {
      name: "Password Generator",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/passwordgenerator.html",
      keywords: "strong random secure password entropy",
    },
    {
      name: "Text Reverser",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/text-reverser.html",
      keywords: "reverse flip backwards string mirror",
    },
    {
      name: "Online Notepad",
      category: "Text Tools",
      url: "https://www.huzikit.com/texttools/onlinenotepad.html",
      keywords: "notes scratchpad editor plain text autosave",
    },

    // Calculators (8)
    {
      name: "Age Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/agecalculator.html",
      keywords: "birthday chronological age years months days",
    },
    {
      name: "BMI Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/bmi-calculator.html",
      keywords: "body mass index weight height health",
    },
    {
      name: "Percentage Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/percentage-calculator.html",
      keywords: "percent increase decrease ratio math",
    },
    {
      name: "Calorie Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/Calorie-Calculator.html",
      keywords: "tdee bmr daily calories nutrition",
    },
    {
      name: "Discount Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com//calculator/discount-calculator.html",
      keywords: "sale price savings coupon percent off",
    },
    {
      name: "Savings & Goal Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/saving-goal-calculator.html",
      keywords: "compound interest finance monthly deposit goal",
    },
    {
      name: "Tip Calculator",
      category: "Calculators",
      url: "https://www.huzikit.com/calculator/tip-calculator.html",
      keywords: "restaurant bill split gratuity",
    },
    {
      name: "GPA Calculator",
      category: "Calculators",
      url: "/calculator/gpa-calculator.html",
      keywords: "grade point average college school credits",
    },

    // Image & PDF (6)
    {
      name: "Image Compressor",
      category: "Image & PDF",
      url: "https://www.huzikit.com/imagepdftools/imagecompressor.html",
      keywords: "compress shrink optimize jpg png webp size",
    },
    {
      name: "Image Resizer",
      category: "Image & PDF",
      url: "https://www.huzikit.com/imagepdftools/imageresizer.html",
      keywords: "resize dimensions width height aspect ratio",
    },
    {
      name: "PDF to Word",
      category: "Image & PDF",
      url: "https://www.huzikit.com/imagepdftools/pdftoword.html",
      keywords: "convert pdf docx document editable",
    },
    {
      name: "JPG to PNG",
      category: "Image & PDF",
      url: "https://www.huzikit.com/imagepdftools/jpgtopng.html",
      keywords: "convert jpeg png transparent format",
    },
    {
      name: "Color Picker / HEX",
      category: "Image & PDF",
      url: "https://www.huzikit.com/imagepdftools/colorpickerhex.html",
      keywords: "hex rgb hsl palette eyedropper css color",
    },
    {
      name: "QR Code Generator",
      category: "Image & PDF",
      url: "https://www.huzikit.com/imagepdftools/qrcodegenerator.html",
      keywords: "qr barcode url wifi svg png",
    },

    // Developer (8)
    {
      name: "JSON Formatter",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/jsonformatter.html",
      keywords: "json beautify validate minify lint api",
    },
    {
      name: "Base64 Encoder/Decoder",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/base64-encoder-decoder.html",
      keywords: "base64 encode decode utf8 data uri jwt base64url",
    },
    {
      name: "URL Encoder/Decoder",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/urlencoderdecoder.html",
      keywords: "percent encode uri query string component",
    },
    {
      name: "Meta Tag Generator",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/meta-tag-generator.html",
      keywords: "seo open graph twitter card html head",
    },
    {
      name: "Regex Tester",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/regextester.html",
      keywords: "regular expression match capture pattern javascript",
    },
    {
      name: "Markdown to HTML",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/markdown-to-html.html",
      keywords: "md html converter readme preview",
    },
    {
      name: "CSS Minifier",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/cssminifier.html",
      keywords: "minify compress stylesheet css performance",
    },
    {
      name: "Unix Timestamp",
      category: "Developer",
      url: "https://www.huzikit.com/developertools/unix-timestamp-converter.html",
      keywords: "epoch date time utc iso milliseconds jwt exp",
    },
  ];

  const FILE_WARNING_BYTES = 5 * 1024 * 1024; // 5 MB client-side warning threshold
  const MIME_EXTENSIONS = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/svg+xml": "svg",
    "image/gif": "gif",
    "application/pdf": "pdf",
    "application/json": "json",
    "text/plain": "txt",
    "application/octet-stream": "bin",
  };

  const SAMPLE_SVG_MARKUP =
    '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">' +
    '<defs><linearGradient id="hz" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#4F46E5"/><stop offset="100%" stop-color="#7C3AED"/>' +
    "</linearGradient></defs>" +
    '<rect width="128" height="128" rx="28" fill="url(#hz)"/>' +
    '<path d="M38 34h15v23h22V34h15v60H75V70H53v24H38z" fill="#fff"/>' +
    "</svg>";

  const TEXT_SAMPLES = {
    utf8: {
      mode: "encode",
      urlSafe: false,
      noPadding: false,
      mimeWrap: false,
      text: "Hello, Café 🚀 — HuziKit",
    },
    jwt: {
      mode: "encode",
      urlSafe: true,
      noPadding: true,
      mimeWrap: false,
      text: '{"sub":"dev_42","role":"admin","scope":"read/write+sync"}',
    },
    basicauth: {
      mode: "encode",
      urlSafe: false,
      noPadding: false,
      mimeWrap: false,
      text: "api_user:s3cr3t-t0ken!",
    },
    decodeSample: {
      mode: "decode",
      urlSafe: false,
      noPadding: false,
      mimeWrap: false,
      text: "SGVsbG8sIENhZsOpIPCfmoAg4oCUIEh1emlLaXQ=",
    },
  };

  /* ========================================================================
     2. Utility Functions (UTF-8 Safe Base64, Formatting, Debounce, Toast)
     ======================================================================== */

  const utf8Encoder = new TextEncoder();
  const utf8DecoderFatal = new TextDecoder("utf-8", { fatal: true });

  function getUtf8ByteLength(str) {
    if (!str) return 0;
    return utf8Encoder.encode(str).length;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function bytesToBase64(bytes) {
    const chunkSize = 0x8000;
    const chunks = [];
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const sub = bytes.subarray(i, i + chunkSize);
      chunks.push(String.fromCharCode.apply(null, sub));
    }
    return btoa(chunks.join(""));
  }

  function wrapMime76(str) {
    if (!str) return "";
    return str.replace(/(.{76})/g, "$1\n").replace(/\n$/, "");
  }

  function utf8ToBase64(text, options) {
    const opts = options || {};
    const bytes = utf8Encoder.encode(text);
    let encoded = bytesToBase64(bytes);

    if (opts.urlSafe) {
      encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_");
    }
    if (opts.removePadding) {
      encoded = encoded.replace(/=+$/g, "");
    }
    if (opts.mimeWrap) {
      encoded = wrapMime76(encoded);
    }
    return encoded;
  }

  function base64ToBytes(rawInput, options) {
    const opts = options || {};
    let cleaned = rawInput;

    if (opts.stripWhitespace !== false) {
      cleaned = cleaned.replace(/\s+/g, "");
    }

    if (!cleaned) {
      return new Uint8Array(0);
    }

    // Normalize URL-safe characters (- and _) to standard Base64 (+ and /)
    const normalized = cleaned.replace(/-/g, "+").replace(/_/g, "/");

    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
      throw new Error(
        "Contains invalid Base64 characters. Only A–Z, a–z, 0–9, +, /, -, _, and trailing = padding are allowed.",
      );
    }

    const withoutPad = normalized.replace(/=+$/g, "");
    if (withoutPad.length % 4 === 1) {
      throw new Error(
        "Invalid Base64 length (remainder 1). Check if characters were truncated when copying.",
      );
    }

    const padNeeded = (4 - (withoutPad.length % 4)) % 4;
    const padded = withoutPad + "=".repeat(padNeeded);

    let binaryStr;
    try {
      binaryStr = atob(padded);
    } catch (_err) {
      throw new Error(
        "Malformed Base64 sequence. Verify padding and character alignment.",
      );
    }

    const len = binaryStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryStr.charCodeAt(i);
    }
    return bytes;
  }

  function base64ToUtf8(rawInput, options) {
    const bytes = base64ToBytes(rawInput, options);
    try {
      return utf8DecoderFatal.decode(bytes);
    } catch (_err) {
      throw new Error(
        "Decoded bytes are not valid UTF-8 text. If this is an image, PDF, or binary file, use the File / Image Data URI tab.",
      );
    }
  }

  function debounce(fn, waitMs) {
    let timerId = null;
    return function debounced() {
      const ctx = this;
      const args = arguments;
      window.clearTimeout(timerId);
      timerId = window.setTimeout(function () {
        fn.apply(ctx, args);
      }, waitMs);
    };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.top = "-9999px";
      document.body.appendChild(helper);
      helper.select();
      try {
        const ok = document.execCommand("copy");
        document.body.removeChild(helper);
        if (ok) {
          resolve();
        } else {
          reject(new Error("Copy command rejected"));
        }
      } catch (err) {
        document.body.removeChild(helper);
        reject(err);
      }
    });
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  /* ========================================================================
     3. Module State & DOM Reference Cache (Populated Inside init() First)
     ======================================================================== */

  let els = {};

  const state = {
    activeTab: "text",
    textMode: "encode",
    sampleCursor: 0,
    fileEncode: {
      name: "",
      mime: "",
      size: 0,
      rawBase64: "",
      dataUri: "",
      format: "raw",
    },
    fileReverse: {
      blob: null,
      mime: "image/png",
      objectUrl: "",
    },
    search: {
      results: HUZIKIT_TOOLS.slice(),
      selectedIndex: 0,
    },
  };

  function cacheDomElements() {
    els = {
      // Header & Navigation
      siteHeader: document.getElementById("siteHeader"),
      dropdownItems: Array.prototype.slice.call(
        document.querySelectorAll("[data-dropdown]"),
      ),
      mobileMenuBtn: document.getElementById("mobileMenuBtn"),
      mobileDrawer: document.getElementById("mobileDrawer"),
      drawerOverlay: document.getElementById("drawerOverlay"),
      closeDrawerBtn: document.getElementById("closeDrawerBtn"),
      mobileAccordions: Array.prototype.slice.call(
        document.querySelectorAll("[data-mobile-accordion]"),
      ),

      // Search Modal
      openSearchBtn: document.getElementById("openSearchBtn"),
      searchModal: document.getElementById("searchModal"),
      closeSearchBtn: document.getElementById("closeSearchBtn"),
      globalSearchInput: document.getElementById("globalSearchInput"),
      searchResultsList: document.getElementById("searchResultsList"),

      // Hero Parallax
      heroSection: document.getElementById("heroSection"),
      parallaxNodes: Array.prototype.slice.call(
        document.querySelectorAll("[data-parallax]"),
      ),

      // Workspace Tabs
      tabBtns: Array.prototype.slice.call(
        document.querySelectorAll("[data-tab]"),
      ),
      tabPanelText: document.getElementById("tabPanelText"),
      tabPanelFile: document.getElementById("tabPanelFile"),

      // Tab 1: Text Tool
      modeEncodeBtn: document.getElementById("modeEncodeBtn"),
      modeDecodeBtn: document.getElementById("modeDecodeBtn"),
      convertActionBtn: document.getElementById("convertActionBtn"),
      convertActionLabel: document.getElementById("convertActionLabel"),
      swapBtn: document.getElementById("swapBtn"),
      optLiveMode: document.getElementById("optLiveMode"),
      optUrlSafe: document.getElementById("optUrlSafe"),
      optNoPadding: document.getElementById("optNoPadding"),
      optMimeWrap: document.getElementById("optMimeWrap"),
      optStripWhitespace: document.getElementById("optStripWhitespace"),
      textErrorBanner: document.getElementById("textErrorBanner"),
      textErrorTitle: document.getElementById("textErrorTitle"),
      textErrorMessage: document.getElementById("textErrorMessage"),
      inputPaneLabel: document.getElementById("inputPaneLabel"),
      outputPaneLabel: document.getElementById("outputPaneLabel"),
      textInput: document.getElementById("textInput"),
      textOutput: document.getElementById("textOutput"),
      pasteInputBtn: document.getElementById("pasteInputBtn"),
      sampleInputBtn: document.getElementById("sampleInputBtn"),
      clearInputBtn: document.getElementById("clearInputBtn"),
      copyOutputBtn: document.getElementById("copyOutputBtn"),
      copyOutputLabel: document.getElementById("copyOutputLabel"),
      downloadOutputBtn: document.getElementById("downloadOutputBtn"),
      statInputChars: document.getElementById("statInputChars"),
      statInputBytes: document.getElementById("statInputBytes"),
      statOutputChars: document.getElementById("statOutputChars"),
      statSizeDelta: document.getElementById("statSizeDelta"),

      // Tab 2: File Tool (Encode)
      fileDropZone: document.getElementById("fileDropZone"),
      fileInput: document.getElementById("fileInput"),
      resetFileEncodeBtn: document.getElementById("resetFileEncodeBtn"),
      fileSizeWarning: document.getElementById("fileSizeWarning"),
      fileWarningText: document.getElementById("fileWarningText"),
      fileResultPanel: document.getElementById("fileResultPanel"),
      filePreviewThumb: document.getElementById("filePreviewThumb"),
      filePreviewImg: document.getElementById("filePreviewImg"),
      fileMetaName: document.getElementById("fileMetaName"),
      fileMetaMime: document.getElementById("fileMetaMime"),
      fileMetaOriginalSize: document.getElementById("fileMetaOriginalSize"),
      fileMetaBase64Size: document.getElementById("fileMetaBase64Size"),
      fileFormatBtns: Array.prototype.slice.call(
        document.querySelectorAll("[data-file-format]"),
      ),
      fileBase64Output: document.getElementById("fileBase64Output"),
      copyFileOutputBtn: document.getElementById("copyFileOutputBtn"),
      copyFileOutputLabel: document.getElementById("copyFileOutputLabel"),
      downloadFileTextBtn: document.getElementById("downloadFileTextBtn"),

      // Tab 2: File Tool (Reverse Decode)
      sampleDataUriBtn: document.getElementById("sampleDataUriBtn"),
      clearReverseBtn: document.getElementById("clearReverseBtn"),
      reverseMimeSelect: document.getElementById("reverseMimeSelect"),
      downloadDecodedFileBtn: document.getElementById("downloadDecodedFileBtn"),
      reverseErrorBanner: document.getElementById("reverseErrorBanner"),
      reverseErrorText: document.getElementById("reverseErrorText"),
      reverseBase64Input: document.getElementById("reverseBase64Input"),
      reversePreviewEmpty: document.getElementById("reversePreviewEmpty"),
      reversePreviewReady: document.getElementById("reversePreviewReady"),
      reverseImgStage: document.getElementById("reverseImgStage"),
      reversePreviewImg: document.getElementById("reversePreviewImg"),
      reverseBinaryStage: document.getElementById("reverseBinaryStage"),
      reverseDetectedMime: document.getElementById("reverseDetectedMime"),
      reverseDecodedSize: document.getElementById("reverseDecodedSize"),

      // Examples, CTA, FAQ, Footer, Toast
      exampleBtns: Array.prototype.slice.call(
        document.querySelectorAll("[data-example]"),
      ),
      ctaTextBtn: document.getElementById("ctaTextBtn"),
      ctaFileBtn: document.getElementById("ctaFileBtn"),
      faqTriggers: Array.prototype.slice.call(
        document.querySelectorAll(".faq-trigger"),
      ),
      revealNodes: Array.prototype.slice.call(
        document.querySelectorAll(".reveal"),
      ),
      footerYear: document.getElementById("footerYear"),
      toastRegion: document.getElementById("toastRegion"),
    };
  }

  function showToast(message, type) {
    if (!els.toastRegion) return;
    const toast = document.createElement("div");
    toast.className = "toast" + (type ? " is-" + type : "");
    toast.setAttribute("role", "status");
    toast.textContent = message;

    // Cap visible toasts to 3
    while (els.toastRegion.children.length >= 3) {
      els.toastRegion.removeChild(els.toastRegion.firstChild);
    }

    els.toastRegion.appendChild(toast);
    window.requestAnimationFrame(function () {
      toast.classList.add("is-visible");
    });

    window.setTimeout(function () {
      toast.classList.remove("is-visible");
      window.setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 220);
    }, 2600);
  }

  /* ========================================================================
     4. Header Scroll, Desktop Dropdowns, Mobile Drawer, Global Search
     ======================================================================== */

  function initHeaderScroll() {
    if (!els.siteHeader) return;
    let ticking = false;

    function updateHeader() {
      const isScrolled = window.scrollY > 8;
      els.siteHeader.classList.toggle("scrolled", isScrolled);
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateHeader);
          ticking = true;
        }
      },
      { passive: true },
    );
    updateHeader();
  }

  function closeAllDesktopDropdowns(exceptItem) {
    els.dropdownItems.forEach(function (item) {
      if (item !== exceptItem) {
        item.classList.remove("is-open");
        const trigger = item.querySelector(".nav-trigger");
        if (trigger) {
          trigger.setAttribute("aria-expanded", "false");
        }
      }
    });
  }

  function initDesktopDropdowns() {
    els.dropdownItems.forEach(function (item) {
      const trigger = item.querySelector(".nav-trigger");
      if (!trigger) return;

      trigger.addEventListener("click", function (event) {
        event.stopPropagation();
        const willOpen = !item.classList.contains("is-open");
        closeAllDesktopDropdowns(willOpen ? item : null);
        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });

      trigger.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          closeAllDesktopDropdowns(item);
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          const firstLink = item.querySelector(".dropdown-link");
          if (firstLink) firstLink.focus();
        }
      });

      item.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          closeAllDesktopDropdowns(null);
          trigger.focus();
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest("[data-dropdown]")) {
        closeAllDesktopDropdowns(null);
      }
    });
  }

  let drawerCloseTimer = null;

  function openMobileDrawer() {
    if (!els.mobileDrawer || !els.drawerOverlay) return;
    window.clearTimeout(drawerCloseTimer);
    els.drawerOverlay.hidden = false;
    window.requestAnimationFrame(function () {
      els.drawerOverlay.classList.add("is-visible");
      els.mobileDrawer.classList.add("is-open");
    });
    els.mobileDrawer.setAttribute("aria-hidden", "false");
    els.mobileMenuBtn.classList.add("is-active");
    els.mobileMenuBtn.setAttribute("aria-expanded", "true");
    els.mobileMenuBtn.setAttribute("aria-label", "Close navigation menu");
    document.body.classList.add("nav-locked");
    if (els.closeDrawerBtn) {
      els.closeDrawerBtn.focus();
    }
  }

  function closeMobileDrawer(restoreFocus) {
    if (!els.mobileDrawer || !els.drawerOverlay) return;
    els.mobileDrawer.classList.remove("is-open");
    els.drawerOverlay.classList.remove("is-visible");
    els.mobileDrawer.setAttribute("aria-hidden", "true");
    els.mobileMenuBtn.classList.remove("is-active");
    els.mobileMenuBtn.setAttribute("aria-expanded", "false");
    els.mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("nav-locked");

    drawerCloseTimer = window.setTimeout(function () {
      els.drawerOverlay.hidden = true;
    }, 250);

    if (restoreFocus && els.mobileMenuBtn) {
      els.mobileMenuBtn.focus();
    }
  }

  function initMobileNav() {
    if (els.mobileMenuBtn) {
      els.mobileMenuBtn.addEventListener("click", function () {
        if (els.mobileDrawer.classList.contains("is-open")) {
          closeMobileDrawer(false);
        } else {
          openMobileDrawer();
        }
      });
    }

    if (els.closeDrawerBtn) {
      els.closeDrawerBtn.addEventListener("click", function () {
        closeMobileDrawer(true);
      });
    }

    if (els.drawerOverlay) {
      els.drawerOverlay.addEventListener("click", function () {
        closeMobileDrawer(true);
      });
    }

    els.mobileAccordions.forEach(function (acc) {
      const trigger = acc.querySelector(".mobile-acc-trigger");
      const panel = acc.querySelector(".mobile-acc-panel");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", function () {
        const isOpen = acc.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", String(isOpen));
        panel.hidden = !isOpen;
      });
    });

    if (els.mobileDrawer) {
      els.mobileDrawer.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          closeMobileDrawer(false);
        }
      });
    }
  }

  function renderSearchResults() {
    if (!els.searchResultsList) return;
    const items = state.search.results;

    if (!items.length) {
      els.searchResultsList.innerHTML =
        '<div class="search-empty-state">No matching HuziKit tools found. Try searching "JSON", "Image", "BMI", or "URL".</div>';
      return;
    }

    const html = items
      .map(function (tool, index) {
        const selectedClass =
          index === state.search.selectedIndex ? " is-selected" : "";
        return (
          '<a href="' +
          escapeHtml(tool.url) +
          '" class="search-result-item' +
          selectedClass +
          '" role="option" aria-selected="' +
          (index === state.search.selectedIndex ? "true" : "false") +
          '" data-result-index="' +
          index +
          '">' +
          '<span class="search-result-name">' +
          escapeHtml(tool.name) +
          "</span>" +
          '<span class="search-result-cat">' +
          escapeHtml(tool.category) +
          "</span>" +
          "</a>"
        );
      })
      .join("");

    els.searchResultsList.innerHTML = html;

    const selectedEl = els.searchResultsList.querySelector(
      ".search-result-item.is-selected",
    );
    if (selectedEl && typeof selectedEl.scrollIntoView === "function") {
      selectedEl.scrollIntoView({ block: "nearest" });
    }
  }

  function filterSearchTools(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      state.search.results = HUZIKIT_TOOLS.slice();
    } else {
      state.search.results = HUZIKIT_TOOLS.filter(function (tool) {
        return (
          tool.name.toLowerCase().indexOf(q) !== -1 ||
          tool.category.toLowerCase().indexOf(q) !== -1 ||
          tool.keywords.toLowerCase().indexOf(q) !== -1
        );
      });
    }
    state.search.selectedIndex = 0;
    renderSearchResults();
  }

  function openSearchModal() {
    if (!els.searchModal) return;
    closeAllDesktopDropdowns(null);
    if (els.mobileDrawer && els.mobileDrawer.classList.contains("is-open")) {
      closeMobileDrawer(false);
    }
    els.searchModal.hidden = false;
    document.body.classList.add("modal-locked");
    els.globalSearchInput.value = "";
    filterSearchTools("");
    window.requestAnimationFrame(function () {
      els.globalSearchInput.focus();
    });
  }

  function closeSearchModal(restoreFocus) {
    if (!els.searchModal || els.searchModal.hidden) return;
    els.searchModal.hidden = true;
    document.body.classList.remove("modal-locked");
    if (restoreFocus && els.openSearchBtn) {
      els.openSearchBtn.focus();
    }
  }

  function initSearchModal() {
    if (els.openSearchBtn) {
      els.openSearchBtn.addEventListener("click", openSearchModal);
    }
    if (els.closeSearchBtn) {
      els.closeSearchBtn.addEventListener("click", function () {
        closeSearchModal(true);
      });
    }
    if (els.searchModal) {
      els.searchModal.addEventListener("click", function (event) {
        if (event.target === els.searchModal) {
          closeSearchModal(true);
        }
      });
    }
    if (els.globalSearchInput) {
      els.globalSearchInput.addEventListener("input", function (event) {
        filterSearchTools(event.target.value);
      });

      els.globalSearchInput.addEventListener("keydown", function (event) {
        const count = state.search.results.length;
        if (!count) return;

        if (event.key === "ArrowDown") {
          event.preventDefault();
          state.search.selectedIndex = (state.search.selectedIndex + 1) % count;
          renderSearchResults();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          state.search.selectedIndex =
            (state.search.selectedIndex - 1 + count) % count;
          renderSearchResults();
        } else if (event.key === "Enter") {
          event.preventDefault();
          const chosen = state.search.results[state.search.selectedIndex];
          if (chosen) {
            window.location.href = chosen.url;
          }
        }
      });
    }

    if (els.searchResultsList) {
      els.searchResultsList.addEventListener("mousemove", function (event) {
        const item = event.target.closest("[data-result-index]");
        if (!item) return;
        const idx = Number(item.getAttribute("data-result-index"));
        if (!Number.isNaN(idx) && idx !== state.search.selectedIndex) {
          state.search.selectedIndex = idx;
          renderSearchResults();
        }
      });
    }
  }

  /* ========================================================================
     5. Subtle Hero Mouse Parallax (Respects prefers-reduced-motion)
     ======================================================================== */

  function initHeroParallax() {
    if (!els.heroSection || !els.parallaxNodes.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    let rafId = null;

    els.heroSection.addEventListener("mousemove", function (event) {
      if (rafId) return;
      const rect = els.heroSection.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;

      rafId = window.requestAnimationFrame(function () {
        els.parallaxNodes.forEach(function (node) {
          const factor = Number(node.getAttribute("data-parallax")) || 10;
          const tx = (relX * factor).toFixed(2);
          const ty = (relY * factor).toFixed(2);
          node.style.transform = "translate3d(" + tx + "px, " + ty + "px, 0)";
        });
        rafId = null;
      });
    });

    els.heroSection.addEventListener("mouseleave", function () {
      els.parallaxNodes.forEach(function (node) {
        node.style.transform = "";
      });
    });
  }

  /* ========================================================================
     6. Workspace Tab Switcher
     ======================================================================== */

  function switchWorkspaceTab(tabName) {
    state.activeTab = tabName;
    els.tabBtns.forEach(function (btn) {
      const isMatch = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    if (els.tabPanelText) {
      const showText = tabName === "text";
      els.tabPanelText.hidden = !showText;
      els.tabPanelText.classList.toggle("is-active", showText);
    }

    if (els.tabPanelFile) {
      const showFile = tabName === "file";
      els.tabPanelFile.hidden = !showFile;
      els.tabPanelFile.classList.toggle("is-active", showFile);
    }
  }

  function initTabs() {
    els.tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchWorkspaceTab(btn.getAttribute("data-tab"));
      });
    });
  }

  /* ========================================================================
     7. Tab 1: Text <-> Base64 Tool
     ======================================================================== */

  function setTextError(title, message) {
    if (!els.textErrorBanner) return;
    if (!message) {
      els.textErrorBanner.hidden = true;
      return;
    }
    els.textErrorTitle.textContent = title || "Conversion Error";
    els.textErrorMessage.textContent = message;
    els.textErrorBanner.hidden = false;
  }

  function updateTextStats(inputStr, outputStr) {
    const inChars = inputStr.length;
    const inBytes = getUtf8ByteLength(inputStr);
    const outChars = outputStr.length;
    const outBytes = getUtf8ByteLength(outputStr);

    els.statInputChars.textContent = inChars.toLocaleString();
    els.statInputBytes.textContent = formatBytes(inBytes);
    els.statOutputChars.textContent = outChars.toLocaleString();

    if (inBytes === 0) {
      els.statSizeDelta.textContent = "0.0%";
      return;
    }

    const deltaPct = ((outBytes - inBytes) / inBytes) * 100;
    const sign = deltaPct > 0 ? "+" : "";
    els.statSizeDelta.textContent = sign + deltaPct.toFixed(1) + "%";
  }

  function updateTextModeUI() {
    const isEncode = state.textMode === "encode";
    els.modeEncodeBtn.classList.toggle("is-active", isEncode);
    els.modeEncodeBtn.setAttribute("aria-pressed", String(isEncode));
    els.modeDecodeBtn.classList.toggle("is-active", !isEncode);
    els.modeDecodeBtn.setAttribute("aria-pressed", String(!isEncode));

    els.convertActionLabel.textContent = isEncode
      ? "Encode to Base64"
      : "Decode from Base64";
    els.inputPaneLabel.textContent = isEncode
      ? "Plain Text (UTF-8 Input)"
      : "Base64 Input";
    els.outputPaneLabel.textContent = isEncode
      ? "Base64 Output"
      : "Decoded Text (UTF-8 Output)";
    els.textInput.placeholder = isEncode
      ? "Type or paste UTF-8 text, JSON, emojis, or credentials to encode..."
      : "Paste standard or URL-safe Base64 string to decode...";
    els.textOutput.placeholder = isEncode
      ? "Encoded Base64 output will appear here instantly..."
      : "Decoded UTF-8 text will appear here instantly...";
  }

  function runTextConversion(announceSuccess) {
    const raw = els.textInput.value;
    setTextError("", "");

    if (!raw) {
      els.textOutput.value = "";
      updateTextStats("", "");
      return;
    }

    const options = {
      urlSafe: els.optUrlSafe.checked,
      removePadding: els.optNoPadding.checked,
      mimeWrap: els.optMimeWrap.checked,
      stripWhitespace: els.optStripWhitespace.checked,
    };

    try {
      const result =
        state.textMode === "encode"
          ? utf8ToBase64(raw, options)
          : base64ToUtf8(raw, options);

      els.textOutput.value = result;
      updateTextStats(raw, result);
      if (announceSuccess) {
        showToast(
          state.textMode === "encode"
            ? "Encoded to Base64"
            : "Decoded from Base64",
          "success",
        );
      }
    } catch (err) {
      els.textOutput.value = "";
      updateTextStats(raw, "");
      setTextError(
        state.textMode === "decode" ? "Invalid Base64 Input" : "Encoding Error",
        err && err.message ? err.message : "Unable to process input.",
      );
      if (announceSuccess) {
        showToast("Invalid Base64 input — check the error notice", "error");
      }
    }
  }

  function copyTextOutput() {
    const val = els.textOutput.value;
    if (!val) {
      showToast("Nothing to copy yet", "warning");
      return;
    }
    copyToClipboard(val)
      .then(function () {
        els.copyOutputBtn.classList.add("is-copied");
        els.copyOutputLabel.textContent = "Copied!";
        showToast("Output copied to clipboard", "success");
        window.setTimeout(function () {
          els.copyOutputBtn.classList.remove("is-copied");
          els.copyOutputLabel.textContent = "Copy";
        }, 1600);
      })
      .catch(function () {
        showToast(
          "Clipboard permission denied — select and copy manually",
          "error",
        );
      });
  }

  function initTextTool() {
    const debouncedConvert = debounce(function () {
      if (els.optLiveMode.checked) {
        runTextConversion(false);
      } else {
        updateTextStats(els.textInput.value, els.textOutput.value);
      }
    }, 90);

    els.modeEncodeBtn.addEventListener("click", function () {
      state.textMode = "encode";
      updateTextModeUI();
      if (els.optLiveMode.checked) runTextConversion(false);
    });

    els.modeDecodeBtn.addEventListener("click", function () {
      state.textMode = "decode";
      updateTextModeUI();
      if (els.optLiveMode.checked) runTextConversion(false);
    });

    els.convertActionBtn.addEventListener("click", function () {
      runTextConversion(true);
    });

    els.swapBtn.addEventListener("click", function () {
      const currentOut = els.textOutput.value;
      const currentIn = els.textInput.value;
      state.textMode = state.textMode === "encode" ? "decode" : "encode";
      updateTextModeUI();

      if (currentOut) {
        els.textInput.value = currentOut;
      } else if (currentIn) {
        els.textInput.value = currentIn;
      }

      runTextConversion(false);
      showToast(
        "Swapped to " +
          (state.textMode === "encode" ? "Encode" : "Decode") +
          " mode",
        "success",
      );
    });

    els.textInput.addEventListener("input", debouncedConvert);

    [
      els.optLiveMode,
      els.optUrlSafe,
      els.optNoPadding,
      els.optMimeWrap,
      els.optStripWhitespace,
    ].forEach(function (checkbox) {
      checkbox.addEventListener("change", function () {
        if (els.optLiveMode.checked && els.textInput.value) {
          runTextConversion(false);
        }
      });
    });

    els.pasteInputBtn.addEventListener("click", function () {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        showToast(
          "Use Ctrl+V / Cmd+V to paste directly into the box",
          "warning",
        );
        els.textInput.focus();
        return;
      }
      navigator.clipboard
        .readText()
        .then(function (clipText) {
          els.textInput.value = clipText;
          if (els.optLiveMode.checked) {
            runTextConversion(false);
          } else {
            updateTextStats(clipText, els.textOutput.value);
          }
          showToast("Pasted from clipboard", "success");
        })
        .catch(function () {
          showToast(
            "Browser blocked clipboard read — press Ctrl+V to paste",
            "warning",
          );
          els.textInput.focus();
        });
    });

    els.sampleInputBtn.addEventListener("click", function () {
      const encodeKeys = ["utf8", "jwt", "basicauth"];
      let preset;
      if (state.textMode === "decode") {
        preset = TEXT_SAMPLES.decodeSample;
      } else {
        preset =
          TEXT_SAMPLES[encodeKeys[state.sampleCursor % encodeKeys.length]];
        state.sampleCursor += 1;
      }
      els.optUrlSafe.checked = preset.urlSafe;
      els.optNoPadding.checked = preset.noPadding;
      els.optMimeWrap.checked = preset.mimeWrap;
      els.textInput.value = preset.text;
      runTextConversion(false);
      showToast("Sample loaded", "success");
    });

    els.clearInputBtn.addEventListener("click", function () {
      els.textInput.value = "";
      els.textOutput.value = "";
      setTextError("", "");
      updateTextStats("", "");
      els.textInput.focus();
      showToast("Workspace cleared", "success");
    });

    els.copyOutputBtn.addEventListener("click", copyTextOutput);

    els.downloadOutputBtn.addEventListener("click", function () {
      const val = els.textOutput.value;
      if (!val) {
        showToast("No output available to download", "warning");
        return;
      }
      const filename =
        state.textMode === "encode"
          ? "huzikit-base64-encoded.txt"
          : "huzikit-base64-decoded.txt";
      downloadBlob(
        new Blob([val], { type: "text/plain;charset=utf-8" }),
        filename,
      );
      showToast("Downloaded " + filename, "success");
    });

    updateTextModeUI();
    updateTextStats("", "");
  }

  /* ========================================================================
     8. Tab 2: File / Image <-> Base64 Data URI Tool
     ======================================================================== */

  function renderFileEncodedOutput() {
    const f = state.fileEncode;
    if (!f.dataUri) return;

    let snippet = f.rawBase64;
    if (f.format === "datauri") {
      snippet = f.dataUri;
    } else if (f.format === "html") {
      if (f.mime.indexOf("image/") === 0) {
        snippet =
          '<img src="' + f.dataUri + '" alt="' + escapeHtml(f.name) + '">';
      } else {
        snippet =
          '<a href="' +
          f.dataUri +
          '" download="' +
          escapeHtml(f.name) +
          '">Download ' +
          escapeHtml(f.name) +
          "</a>";
      }
    } else if (f.format === "css") {
      snippet = 'background-image: url("' + f.dataUri + '");';
    }

    els.fileBase64Output.value = snippet;
  }

  function handleUploadedFile(file) {
    if (!file) return;

    if (file.size > FILE_WARNING_BYTES) {
      els.fileSizeWarning.hidden = false;
      els.fileWarningText.textContent =
        "This file is " +
        formatBytes(file.size) +
        ". Encoding works locally, but very large Data URIs can slow down textarea rendering — use Copy or Download .txt.";
    } else {
      els.fileSizeWarning.hidden = true;
    }

    const reader = new FileReader();
    reader.onload = function () {
      const resultStr = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = resultStr.indexOf(",");
      if (commaIdx === -1) {
        showToast("Unable to read file as Base64", "error");
        return;
      }

      const detectedMime = file.type || "application/octet-stream";
      const rawBase64 = resultStr.slice(commaIdx + 1);
      const dataUri = "data:" + detectedMime + ";base64," + rawBase64;

      state.fileEncode.name = file.name || "file";
      state.fileEncode.mime = detectedMime;
      state.fileEncode.size = file.size;
      state.fileEncode.rawBase64 = rawBase64;
      state.fileEncode.dataUri = dataUri;

      els.fileMetaName.textContent = state.fileEncode.name;
      els.fileMetaMime.textContent = state.fileEncode.mime;
      els.fileMetaOriginalSize.textContent = formatBytes(file.size);
      els.fileMetaBase64Size.textContent =
        rawBase64.length.toLocaleString() + " chars Base64";

      if (detectedMime.indexOf("image/") === 0) {
        els.filePreviewImg.src = dataUri;
        els.filePreviewImg.alt = "Preview of " + state.fileEncode.name;
        els.filePreviewThumb.hidden = false;
      } else {
        els.filePreviewImg.src = "";
        els.filePreviewThumb.hidden = true;
      }

      els.fileResultPanel.hidden = false;
      els.resetFileEncodeBtn.hidden = false;
      renderFileEncodedOutput();
      showToast("Encoded " + state.fileEncode.name + " to Base64", "success");
    };

    reader.onerror = function () {
      showToast("Failed to read file locally", "error");
    };

    reader.readAsDataURL(file);
  }

  function resetFileEncoder() {
    state.fileEncode = {
      name: "",
      mime: "",
      size: 0,
      rawBase64: "",
      dataUri: "",
      format: "raw",
    };
    els.fileInput.value = "";
    els.fileBase64Output.value = "";
    els.filePreviewImg.src = "";
    els.filePreviewThumb.hidden = true;
    els.fileSizeWarning.hidden = true;
    els.fileResultPanel.hidden = true;
    els.resetFileEncodeBtn.hidden = true;
    els.fileFormatBtns.forEach(function (btn) {
      btn.classList.toggle(
        "is-active",
        btn.getAttribute("data-file-format") === "raw",
      );
    });
  }

  function clearReversePreviewUrl() {
    if (state.fileReverse.objectUrl) {
      URL.revokeObjectURL(state.fileReverse.objectUrl);
      state.fileReverse.objectUrl = "";
    }
  }

  function setReverseError(message) {
    if (!message) {
      els.reverseErrorBanner.hidden = true;
      return;
    }
    els.reverseErrorText.textContent = message;
    els.reverseErrorBanner.hidden = false;
  }

  function processReverseBase64() {
    const raw = els.reverseBase64Input.value.trim();
    clearReversePreviewUrl();
    setReverseError("");
    state.fileReverse.blob = null;

    if (!raw) {
      els.downloadDecodedFileBtn.disabled = true;
      els.reversePreviewEmpty.hidden = false;
      els.reversePreviewReady.hidden = true;
      return;
    }

    let mime = els.reverseMimeSelect.value;
    let payload = raw;

    const dataUriMatch = raw.match(
      /^data:([^;,]+)?(?:;charset=[^;,]+)?(;base64)?,([\s\S]*)$/i,
    );
    if (dataUriMatch) {
      if (dataUriMatch[1]) {
        mime = dataUriMatch[1].toLowerCase();
        // Sync dropdown if option exists
        for (let i = 0; i < els.reverseMimeSelect.options.length; i++) {
          if (els.reverseMimeSelect.options[i].value === mime) {
            els.reverseMimeSelect.value = mime;
            break;
          }
        }
      }
      if (!dataUriMatch[2]) {
        // Non-base64 URI (e.g., percent-encoded SVG)
        try {
          const decodedText = decodeURIComponent(dataUriMatch[3]);
          const textBytes = utf8Encoder.encode(decodedText);
          renderReverseSuccess(textBytes, mime);
          return;
        } catch (_err) {
          setReverseError("Malformed Data URI encoding.");
          els.downloadDecodedFileBtn.disabled = true;
          els.reversePreviewEmpty.hidden = false;
          els.reversePreviewReady.hidden = true;
          return;
        }
      }
      payload = dataUriMatch[3];
    }

    try {
      const bytes = base64ToBytes(payload, { stripWhitespace: true });
      if (!bytes.length) {
        throw new Error("Decoded payload is empty.");
      }
      renderReverseSuccess(bytes, mime);
    } catch (err) {
      setReverseError(
        err && err.message ? err.message : "Invalid Base64 file string.",
      );
      els.downloadDecodedFileBtn.disabled = true;
      els.reversePreviewEmpty.hidden = false;
      els.reversePreviewReady.hidden = true;
    }
  }

  function renderReverseSuccess(bytes, mime) {
    const blob = new Blob([bytes], { type: mime });
    const objectUrl = URL.createObjectURL(blob);

    state.fileReverse.blob = blob;
    state.fileReverse.mime = mime;
    state.fileReverse.objectUrl = objectUrl;

    els.downloadDecodedFileBtn.disabled = false;
    els.reversePreviewEmpty.hidden = true;
    els.reversePreviewReady.hidden = false;
    els.reverseDetectedMime.textContent = mime;
    els.reverseDecodedSize.textContent = formatBytes(bytes.length);

    if (mime.indexOf("image/") === 0) {
      els.reversePreviewImg.src = objectUrl;
      els.reverseImgStage.hidden = false;
      els.reverseBinaryStage.hidden = true;
    } else {
      els.reversePreviewImg.src = "";
      els.reverseImgStage.hidden = true;
      els.reverseBinaryStage.hidden = false;
    }
  }

  function loadSampleDataUri() {
    const b64 = utf8ToBase64(SAMPLE_SVG_MARKUP);
    els.reverseBase64Input.value = "data:image/svg+xml;base64," + b64;
    processReverseBase64();
    showToast("Sample SVG Data URI loaded", "success");
  }

  function initFileTool() {
    // Drag & Drop + File Picker
    els.fileDropZone.addEventListener("click", function () {
      els.fileInput.click();
    });

    els.fileDropZone.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        els.fileInput.click();
      }
    });

    els.fileInput.addEventListener("change", function (event) {
      if (event.target.files && event.target.files[0]) {
        handleUploadedFile(event.target.files[0]);
      }
    });

    ["dragenter", "dragover"].forEach(function (evtName) {
      els.fileDropZone.addEventListener(evtName, function (event) {
        event.preventDefault();
        event.stopPropagation();
        els.fileDropZone.classList.add("is-dragover");
      });
    });

    ["dragleave", "drop"].forEach(function (evtName) {
      els.fileDropZone.addEventListener(evtName, function (event) {
        event.preventDefault();
        event.stopPropagation();
        els.fileDropZone.classList.remove("is-dragover");
      });
    });

    els.fileDropZone.addEventListener("drop", function (event) {
      const dt = event.dataTransfer;
      if (dt && dt.files && dt.files[0]) {
        handleUploadedFile(dt.files[0]);
      }
    });

    els.resetFileEncodeBtn.addEventListener("click", function () {
      resetFileEncoder();
      showToast("File output cleared", "success");
    });

    els.fileFormatBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.fileEncode.format = btn.getAttribute("data-file-format");
        els.fileFormatBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderFileEncodedOutput();
      });
    });

    els.copyFileOutputBtn.addEventListener("click", function () {
      const val = els.fileBase64Output.value;
      if (!val) return;
      copyToClipboard(val)
        .then(function () {
          els.copyFileOutputBtn.classList.add("is-copied");
          els.copyFileOutputLabel.textContent = "Copied!";
          showToast("File Base64 output copied", "success");
          window.setTimeout(function () {
            els.copyFileOutputBtn.classList.remove("is-copied");
            els.copyFileOutputLabel.textContent = "Copy";
          }, 1600);
        })
        .catch(function () {
          showToast("Clipboard copy failed", "error");
        });
    });

    els.downloadFileTextBtn.addEventListener("click", function () {
      const val = els.fileBase64Output.value;
      if (!val) return;
      const baseName = (state.fileEncode.name || "file").replace(
        /\.[^.]+$/,
        "",
      );
      downloadBlob(
        new Blob([val], { type: "text/plain;charset=utf-8" }),
        baseName + "-" + state.fileEncode.format + ".txt",
      );
      showToast("Downloaded Base64 text file", "success");
    });

    // Reverse Decoder
    const debouncedReverse = debounce(processReverseBase64, 150);
    els.reverseBase64Input.addEventListener("input", debouncedReverse);

    els.reverseMimeSelect.addEventListener("change", function () {
      if (els.reverseBase64Input.value.trim()) {
        processReverseBase64();
      }
    });

    els.sampleDataUriBtn.addEventListener("click", loadSampleDataUri);

    els.clearReverseBtn.addEventListener("click", function () {
      els.reverseBase64Input.value = "";
      processReverseBase64();
      showToast("Reverse decoder cleared", "success");
    });

    els.downloadDecodedFileBtn.addEventListener("click", function () {
      if (!state.fileReverse.blob) return;
      const ext = MIME_EXTENSIONS[state.fileReverse.mime] || "bin";
      const filename = "huzikit-decoded." + ext;
      downloadBlob(state.fileReverse.blob, filename);
      showToast("Downloaded " + filename, "success");
    });
  }

  /* ========================================================================
     9. Interactive Examples & Final CTA Actions
     ======================================================================== */

  function scrollToWorkspace() {
    const target = document.getElementById("tool-workspace");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function initExamples() {
    els.exampleBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-example");
        if (key === "datauri") {
          switchWorkspaceTab("file");
          loadSampleDataUri();
          scrollToWorkspace();
          return;
        }

        const preset = TEXT_SAMPLES[key];
        if (!preset) return;
        switchWorkspaceTab("text");
        state.textMode = preset.mode;
        updateTextModeUI();
        els.optUrlSafe.checked = preset.urlSafe;
        els.optNoPadding.checked = preset.noPadding;
        els.optMimeWrap.checked = preset.mimeWrap;
        els.textInput.value = preset.text;
        runTextConversion(false);
        scrollToWorkspace();
        showToast("Example loaded into Base64 workspace", "success");
      });
    });

    if (els.ctaTextBtn) {
      els.ctaTextBtn.addEventListener("click", function () {
        switchWorkspaceTab("text");
      });
    }

    if (els.ctaFileBtn) {
      els.ctaFileBtn.addEventListener("click", function () {
        switchWorkspaceTab("file");
        scrollToWorkspace();
      });
    }
  }

  /* ========================================================================
     10. Global Keyboard Shortcuts
     ======================================================================== */

  function initKeyboardShortcuts() {
    document.addEventListener("keydown", function (event) {
      const mod = event.ctrlKey || event.metaKey;
      const lowerKey = event.key.toLowerCase();

      // Ctrl+K / Cmd+K -> Open Global Tool Search
      if (mod && lowerKey === "k") {
        event.preventDefault();
        if (els.searchModal && !els.searchModal.hidden) {
          closeSearchModal(true);
        } else {
          openSearchModal();
        }
        return;
      }

      // Ctrl+Enter / Cmd+Enter -> Convert
      if (mod && event.key === "Enter") {
        if (els.searchModal && !els.searchModal.hidden) return;
        event.preventDefault();
        if (state.activeTab === "text") {
          runTextConversion(true);
        } else {
          processReverseBase64();
        }
        return;
      }

      // Ctrl+Shift+C / Cmd+Shift+C -> Copy Active Output
      if (mod && event.shiftKey && lowerKey === "c") {
        event.preventDefault();
        if (state.activeTab === "text") {
          copyTextOutput();
        } else if (els.fileBase64Output && els.fileBase64Output.value) {
          els.copyFileOutputBtn.click();
        } else {
          showToast("No output available to copy", "warning");
        }
        return;
      }

      // Escape -> Close Modal, Drawer, Dropdowns
      if (event.key === "Escape") {
        if (els.searchModal && !els.searchModal.hidden) {
          closeSearchModal(true);
          return;
        }
        if (
          els.mobileDrawer &&
          els.mobileDrawer.classList.contains("is-open")
        ) {
          closeMobileDrawer(true);
          return;
        }
        closeAllDesktopDropdowns(null);
      }
    });
  }

  /* ========================================================================
     11. Interactive FAQ Accordion
     ======================================================================== */

  function initFAQ() {
    els.faqTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const item = trigger.closest(".faq-item");
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!item || !panel) return;

        const willOpen = trigger.getAttribute("aria-expanded") !== "true";
        trigger.setAttribute("aria-expanded", String(willOpen));
        item.classList.toggle("is-open", willOpen);
        panel.hidden = !willOpen;
      });
    });
  }

  /* ========================================================================
     12. Scroll Reveal Animations (IntersectionObserver)
     ======================================================================== */

  function initScrollAnimations() {
    if (!els.revealNodes.length) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      els.revealNodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }

    document.documentElement.classList.add("js-reveal-ready");

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    els.revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  /* ========================================================================
     13. Single Init Entry Point
     ======================================================================== */

  function init() {
    cacheDomElements();

    if (els.footerYear) {
      els.footerYear.textContent = String(new Date().getFullYear());
    }

    initHeaderScroll();
    initDesktopDropdowns();
    initMobileNav();
    initSearchModal();
    initHeroParallax();
    initTabs();
    initTextTool();
    initFileTool();
    initExamples();
    initKeyboardShortcuts();
    initFAQ();
    initScrollAnimations();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
