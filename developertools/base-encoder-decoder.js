/* ============================================================
   HuziKit — Base64 Encoder & Decoder
   script.js  (vanilla ES6+, no dependencies)
   ============================================================ */
(function () {
  "use strict";

  /* ============================================================
     1. CONSTANTS & TOOLS DATA
     ============================================================ */
  const BASE = "https://www.huzikit.com";

  const HUZIKIT_TOOLS = [
    /* Text Tools */
    {
      name: "Word Counter",
      category: "Text Tools",
      url: BASE + "/texttools/wordcounter.html",
      keywords: "words count letters essay",
    },
    {
      name: "Character Counter",
      category: "Text Tools",
      url: BASE + "/texttools/charcounter.html",
      keywords: "characters length twitter limit",
    },
    {
      name: "Case Converter",
      category: "Text Tools",
      url: BASE + "/texttools/caseconverter.html",
      keywords: "uppercase lowercase title sentence",
    },
    {
      name: "Remove Duplicate Lines",
      category: "Text Tools",
      url: BASE + "/texttools/removeduplicatelines.html",
      keywords: "dedupe unique lines clean list",
    },
    {
      name: "Lorem Ipsum Generator",
      category: "Text Tools",
      url: BASE + "/texttools/loremipsumgenerator.html",
      keywords: "placeholder dummy text ipsum",
    },
    {
      name: "Password Generator",
      category: "Text Tools",
      url: BASE + "/texttools/passwordgenerator.html",
      keywords: "secure random strong password",
    },
    {
      name: "Text Reverser",
      category: "Text Tools",
      url: BASE + "/texttools/textreverser.html",
      keywords: "reverse backwards mirror string",
    },
    {
      name: "Online Notepad",
      category: "Text Tools",
      url: BASE + "/texttools/online-note-pad.html",
      keywords: "notes scratchpad editor write",
    },
    /* Calculators */
    {
      name: "Age Calculator",
      category: "Calculators",
      url: BASE + "/calculators/agecalculator.html",
      keywords: "birthday date years old",
    },
    {
      name: "BMI Calculator",
      category: "Calculators",
      url: BASE + "/calculators/bmicalculator.html",
      keywords: "body mass index weight height health",
    },
    {
      name: "Percentage Calculator",
      category: "Calculators",
      url: BASE + "/calculators/percentagecalculator.html",
      keywords: "percent increase decrease of",
    },
    {
      name: "Calorie Calculator",
      category: "Calculators",
      url: BASE + "/calculators/caloriecalculator.html",
      keywords: "tdee bmr diet nutrition",
    },
    {
      name: "Discount Calculator",
      category: "Calculators",
      url: BASE + "/calculators/discountcalculator.html",
      keywords: "sale price off savings percent",
    },
    {
      name: "Savings & Goal Calculator",
      category: "Calculators",
      url: BASE + "/calculators/savingsgoalcalculator.html",
      keywords: "interest compound goal saving",
    },
    {
      name: "Tip Calculator",
      category: "Calculators",
      url: BASE + "/calculators/tipcalculator.html",
      keywords: "gratuity restaurant bill split",
    },
    {
      name: "GPA Calculator",
      category: "Calculators",
      url: BASE + "/calculators/gpacalculator.html",
      keywords: "grade point average school college",
    },
    /* Image & PDF */
    {
      name: "Image Compressor",
      category: "Image & PDF",
      url: BASE + "/imagepdf/imagecompressor.html",
      keywords: "compress reduce photo size jpg png",
    },
    {
      name: "Image Resizer",
      category: "Image & PDF",
      url: BASE + "/imagepdf/imageresizer.html",
      keywords: "resize scale dimensions width height",
    },
    {
      name: "PDF to Word",
      category: "Image & PDF",
      url: BASE + "/imagepdf/pdftoword.html",
      keywords: "convert pdf docx document",
    },
    {
      name: "JPG to PNG",
      category: "Image & PDF",
      url: BASE + "/imagepdf/jpgtopng.html",
      keywords: "convert jpeg png image format",
    },
    {
      name: "Color Picker / HEX",
      category: "Image & PDF",
      url: BASE + "/imagepdf/colorpicker.html",
      keywords: "color hex rgb palette eyedropper",
    },
    {
      name: "QR Code Generator",
      category: "Image & PDF",
      url: BASE + "/imagepdf/qrcodegenerator.html",
      keywords: "qr code barcode scan url",
    },
    /* Developer */
    {
      name: "JSON Formatter",
      category: "Developer",
      url: BASE + "/developertools/jsonformatter.html",
      keywords: "json beautify validate minify pretty",
    },
    {
      name: "Base64 Encoder/Decoder",
      category: "Developer",
      url: BASE + "/developertools/base64-encoder-decoder.html",
      keywords: "base64 encode decode utf-8 data uri btoa",
    },
    {
      name: "URL Encoder/Decoder",
      category: "Developer",
      url: BASE + "/developertools/urlencoderdecoder.html",
      keywords: "url percent encode decode uri query",
    },
    {
      name: "Meta Tag Generator",
      category: "Developer",
      url: BASE + "/developertools/metataggenerator.html",
      keywords: "meta tags seo open graph twitter",
    },
    {
      name: "Regex Tester",
      category: "Developer",
      url: BASE + "/developertools/regextester.html",
      keywords: "regular expression regex match pattern",
    },
    {
      name: "Markdown to HTML",
      category: "Developer",
      url: BASE + "/developertools/markdowntohtml.html",
      keywords: "markdown md html convert render",
    },
    {
      name: "CSS Minifier",
      category: "Developer",
      url: BASE + "/developertools/cssminifier.html",
      keywords: "css minify compress optimize stylesheet",
    },
    {
      name: "Unix Timestamp",
      category: "Developer",
      url: BASE + "/developertools/unix-timestamp-converter.html",
      keywords: "epoch time unix date convert timestamp",
    },
  ];

  const SAMPLE_TEXT =
    "HuziKit makes Base64 easy — even with emojis 😀 and accents like café.";

  /* ============================================================
     2. UTILITY FUNCTIONS
     ============================================================ */

  /* UTF-8 safe encode: string -> Base64 (standard alphabet) */
  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    const CHUNK = 0x8000;
    for (let i = 0; i < bytes.length; i += CHUNK) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
    }
    return btoa(binary);
  }

  /* UTF-8 safe decode: Base64 (standard alphabet) -> string */
  function base64ToUtf8(b64) {
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
  }

  /* Byte length in UTF-8 */
  function byteLength(str) {
    return new TextEncoder().encode(str).length;
  }

  /* URL-safe (Base64url) converters */
  function toUrlSafe(b64) {
    return b64.replace(/\+/g, "-").replace(/\//g, "_");
  }
  function fromUrlSafe(s) {
    return s.replace(/-/g, "+").replace(/_/g, "/");
  }

  /* Padding helpers */
  function stripPadding(b64) {
    return b64.replace(/=+$/, "");
  }
  function addPadding(b64) {
    const rem = b64.length % 4;
    if (rem === 0) return b64;
    if (rem === 1) throw new Error("Invalid Base64 length.");
    return b64 + "=".repeat(4 - rem);
  }

  /* Wrap into 76-char MIME lines */
  function wrapMime(s) {
    const out = [];
    for (let i = 0; i < s.length; i += 76) out.push(s.slice(i, i + 76));
    return out.join("\n");
  }

  /* Validate a standard-alphabet Base64 string */
  function isValidBase64(s) {
    if (!s) return false;
    if (s.length % 4 !== 0) return false;
    return /^[A-Za-z0-9+/]*={0,2}$/.test(s);
  }

  /* Debounce */
  function debounce(fn, wait) {
    let t = null;
    return function () {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(function () {
        fn.apply(null, args);
      }, wait);
    };
  }

  /* Escape HTML for safe snippet insertion */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Format a number with thousands separators */
  function fmt(n) {
    return Number(n).toLocaleString("en-US");
  }

  /* Download a string as a text file */
  function downloadText(filename, text) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  /* Download a Blob */
  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  /* Copy text with clipboard fallback */
  function copyText(text) {
    if (!text) return Promise.reject(new Error("Nothing to copy."));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (e) {
        reject(e);
      }
    });
  }

  /* ============================================================
     3. DOM CACHE (populated before any init*() runs)
     ============================================================ */
  const els = {
    byId: function (id) {
      return document.getElementById(id);
    },
  };

  function cacheDom() {
    els.header = els.byId("siteHeader");
    els.hamburger = els.byId("hamburger");
    els.drawer = els.byId("mobileDrawer");
    els.drawerClose = els.byId("drawerClose");
    els.drawerOverlay = els.byId("drawerOverlay");
    els.searchBtn = els.byId("searchBtn");
    els.searchModal = els.byId("searchModal");
    els.searchClose = els.byId("searchClose");
    els.searchOverlay = els.byId("searchOverlay");
    els.searchInput = els.byId("searchInput");
    els.searchResults = els.byId("searchResults");
    els.toastStack = els.byId("toastStack");
    els.particles = els.byId("particles");
    els.year = els.byId("year");

    /* Tabs */
    els.tabText = els.byId("tab-text");
    els.tabFile = els.byId("tab-file");
    els.panelText = els.byId("panel-text");
    els.panelFile = els.byId("panel-file");

    /* Text tool */
    els.modeEncode = els.byId("modeEncode");
    els.modeDecode = els.byId("modeDecode");
    els.optUrlSafe = els.byId("optUrlSafe");
    els.optNoPad = els.byId("optNoPad");
    els.optWrap = els.byId("optWrap");
    els.optStrip = els.byId("optStrip");
    els.optLive = els.byId("optLive");
    els.textInput = els.byId("textInput");
    els.textOutput = els.byId("textOutput");
    els.btnPaste = els.byId("btnPaste");
    els.btnSample = els.byId("btnSample");
    els.btnClearIn = els.byId("btnClearIn");
    els.btnCopy = els.byId("btnCopy");
    els.btnDownload = els.byId("btnDownload");
    els.btnConvert = els.byId("btnConvert");
    els.btnSwap = els.byId("btnSwap");
    els.errorBanner = els.byId("errorBanner");
    els.errorText = els.byId("errorText");
    els.statInChars = els.byId("statInChars");
    els.statInBytes = els.byId("statInBytes");
    els.statOutChars = els.byId("statOutChars");
    els.statOverhead = els.byId("statOverhead");

    /* File tool */
    els.dropzone = els.byId("dropzone");
    els.fileInput = els.byId("fileInput");
    els.fileRawOutput = els.byId("fileRawOutput");
    els.fileUriOutput = els.byId("fileUriOutput");
    els.fileSnippetOutput = els.byId("fileSnippetOutput");
    els.filePreview = els.byId("filePreview");
    els.filePreviewImg = els.byId("filePreviewImg");
    els.btnCopyRaw = els.byId("btnCopyRaw");
    els.btnCopyUri = els.byId("btnCopyUri");
    els.btnCopySnippet = els.byId("btnCopySnippet");
    els.decodeInput = els.byId("decodeInput");
    els.mimeSelect = els.byId("mimeSelect");
    els.btnDecodeFile = els.byId("btnDecodeFile");
    els.btnDownloadFile = els.byId("btnDownloadFile");
    els.fileErrorBanner = els.byId("fileErrorBanner");
    els.fileErrorText = els.byId("fileErrorText");
    els.decodePreview = els.byId("decodePreview");
    els.decodePreviewImg = els.byId("decodePreviewImg");
  }

  /* ============================================================
     4. TOAST SYSTEM
     ============================================================ */
  function toast(message, type) {
    if (!els.toastStack) return;
    const node = document.createElement("div");
    node.className = "toast" + (type ? " toast--" + type : "");
    node.setAttribute("role", "status");
    node.textContent = message;
    els.toastStack.appendChild(node);
    requestAnimationFrame(function () {
      node.classList.add("is-in");
    });
    setTimeout(function () {
      node.classList.remove("is-in");
      setTimeout(function () {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 300);
    }, 2400);
  }

  /* ============================================================
     5. INIT MODULES
     ============================================================ */

  function initHeaderScroll() {
    if (!els.header) return;
    const onScroll = function () {
      if (window.scrollY > 8) els.header.classList.add("scrolled");
      else els.header.classList.remove("scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initDesktopDropdowns() {
    const items = document.querySelectorAll(".nav__item.has-dropdown");
    if (!items.length) return;

    function closeAll(except) {
      items.forEach(function (item) {
        if (item === except) return;
        const trigger = item.querySelector(".nav__trigger");
        const panel = item.querySelector(".dropdown");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
        if (panel) panel.classList.remove("is-open");
      });
    }

    items.forEach(function (item) {
      const trigger = item.querySelector(".nav__trigger");
      const panel = item.querySelector(".dropdown");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", function (e) {
        e.stopPropagation();
        const open = trigger.getAttribute("aria-expanded") === "true";
        closeAll(item);
        trigger.setAttribute("aria-expanded", open ? "false" : "true");
        panel.classList.toggle("is-open", !open);
      });

      /* Keyboard support */
      trigger.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
          e.preventDefault();
          closeAll(item);
          trigger.setAttribute("aria-expanded", "true");
          panel.classList.add("is-open");
          const first = panel.querySelector("a");
          if (first) first.focus();
        }
      });

      panel.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          trigger.setAttribute("aria-expanded", "false");
          panel.classList.remove("is-open");
          trigger.focus();
        }
      });
    });

    document.addEventListener("click", function () {
      closeAll(null);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll(null);
    });
  }

  function initMobileNav() {
    if (!els.hamburger || !els.drawer) return;

    function openDrawer() {
      els.drawer.classList.add("is-open");
      els.drawer.setAttribute("aria-hidden", "false");
      els.hamburger.classList.add("is-active");
      els.hamburger.setAttribute("aria-expanded", "true");
      els.hamburger.setAttribute("aria-label", "Close menu");
      document.body.classList.add("no-scroll");
      if (els.drawerClose) els.drawerClose.focus();
    }
    function closeDrawer() {
      els.drawer.classList.remove("is-open");
      els.drawer.setAttribute("aria-hidden", "true");
      els.hamburger.classList.remove("is-active");
      els.hamburger.setAttribute("aria-expanded", "false");
      els.hamburger.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("no-scroll");
    }

    els.hamburger.addEventListener("click", function () {
      if (els.drawer.classList.contains("is-open")) closeDrawer();
      else openDrawer();
    });
    if (els.drawerClose) els.drawerClose.addEventListener("click", closeDrawer);
    if (els.drawerOverlay)
      els.drawerOverlay.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && els.drawer.classList.contains("is-open"))
        closeDrawer();
    });
    els.drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeDrawer);
    });

    /* Accordion behaviour */
    els.drawer.querySelectorAll("[data-acc]").forEach(function (acc) {
      const head = acc.querySelector(".acc__head");
      const panel = acc.querySelector(".acc__panel");
      if (!head || !panel) return;
      head.addEventListener("click", function () {
        const expanded = head.getAttribute("aria-expanded") === "true";
        head.setAttribute("aria-expanded", expanded ? "false" : "true");
        panel.style.maxHeight = expanded ? "0px" : panel.scrollHeight + "px";
      });
    });
  }

  function initSearchModal() {
    if (!els.searchModal || !els.searchInput || !els.searchResults) return;
    let activeIndex = -1;
    let current = [];

    function render(list) {
      current = list;
      activeIndex = list.length ? 0 : -1;
      els.searchResults.innerHTML = "";
      if (!list.length) {
        const li = document.createElement("li");
        li.className = "search-empty";
        li.textContent = "No tools found. Try another keyword.";
        els.searchResults.appendChild(li);
        return;
      }
      list.forEach(function (tool, i) {
        const li = document.createElement("li");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", i === activeIndex ? "true" : "false");
        const a = document.createElement("a");
        a.className = "search-result" + (i === activeIndex ? " is-active" : "");
        a.href = tool.url;
        a.innerHTML =
          "<span>" +
          escapeHtml(tool.name) +
          '</span><span class="search-result__cat">' +
          escapeHtml(tool.category) +
          "</span>";
        li.appendChild(a);
        els.searchResults.appendChild(li);
      });
    }

    function filter(q) {
      const query = q.trim().toLowerCase();
      if (!query) return HUZIKIT_TOOLS.slice();
      return HUZIKIT_TOOLS.filter(function (t) {
        return (
          (t.name + " " + t.category + " " + t.keywords)
            .toLowerCase()
            .indexOf(query) !== -1
        );
      });
    }

    function setActive(next) {
      const opts = els.searchResults.querySelectorAll(".search-result");
      if (!opts.length) return;
      if (activeIndex >= 0 && opts[activeIndex]) {
        opts[activeIndex].classList.remove("is-active");
        opts[activeIndex].parentNode.setAttribute("aria-selected", "false");
      }
      activeIndex = (next + opts.length) % opts.length;
      opts[activeIndex].classList.add("is-active");
      opts[activeIndex].parentNode.setAttribute("aria-selected", "true");
      opts[activeIndex].scrollIntoView({ block: "nearest" });
    }

    function open() {
      els.searchModal.classList.add("is-open");
      els.searchModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      els.searchInput.value = "";
      render(filter(""));
      els.searchInput.focus();
      els.searchInput.setAttribute("aria-expanded", "true");
    }
    function close() {
      els.searchModal.classList.remove("is-open");
      els.searchModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      els.searchInput.setAttribute("aria-expanded", "false");
    }

    if (els.searchBtn) els.searchBtn.addEventListener("click", open);
    if (els.searchClose) els.searchClose.addEventListener("click", close);
    if (els.searchOverlay) els.searchOverlay.addEventListener("click", close);
    els.searchInput.addEventListener("input", function () {
      render(filter(els.searchInput.value));
    });
    els.searchInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive(activeIndex + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(activeIndex - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const opts = els.searchResults.querySelectorAll(".search-result");
        if (opts[activeIndex]) opts[activeIndex].click();
      } else if (e.key === "Escape") {
        close();
      }
    });
    els.searchModal.addEventListener("click", function (e) {
      if (
        e.target &&
        e.target.classList &&
        e.target.classList.contains("search-result")
      )
        close();
    });
  }

  function initTabs() {
    const tabs = [
      { tab: els.tabText, panel: els.panelText },
      { tab: els.tabFile, panel: els.panelFile },
    ].filter(function (t) {
      return t.tab && t.panel;
    });
    if (!tabs.length) return;

    function activate(index) {
      tabs.forEach(function (t, i) {
        const on = i === index;
        t.tab.classList.toggle("is-active", on);
        t.tab.setAttribute("aria-selected", on ? "true" : "false");
        t.tab.tabIndex = on ? 0 : -1;
        t.panel.hidden = !on;
      });
    }

    tabs.forEach(function (t, i) {
      t.tab.addEventListener("click", function () {
        activate(i);
      });
      t.tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next =
            e.key === "ArrowRight"
              ? (i + 1) % tabs.length
              : (i - 1 + tabs.length) % tabs.length;
          activate(next);
          tabs[next].tab.focus();
        }
      });
    });
  }

  function initTextTool() {
    if (!els.textInput || !els.textOutput) return;
    let mode = "encode";

    function setMode(next) {
      mode = next;
      const enc = next === "encode";
      els.modeEncode.classList.toggle("is-active", enc);
      els.modeEncode.setAttribute("aria-pressed", enc ? "true" : "false");
      els.modeDecode.classList.toggle("is-active", !enc);
      els.modeDecode.setAttribute("aria-pressed", !enc ? "true" : "false");
      els.btnConvert.textContent = enc
        ? "Encode to Base64"
        : "Decode from Base64";
      els.textInput.setAttribute(
        "placeholder",
        enc
          ? "Type or paste text to encode into Base64…"
          : "Paste a Base64 string to decode…",
      );
    }

    function showError(msg) {
      if (!els.errorBanner) return;
      if (msg) {
        els.errorText.textContent = msg;
        els.errorBanner.hidden = false;
      } else {
        els.errorBanner.hidden = true;
      }
    }

    function updateStats(inputText, outputText) {
      els.statInChars.textContent = fmt(inputText.length);
      els.statInBytes.textContent = fmt(byteLength(inputText));
      els.statOutChars.textContent = fmt(outputText.length);
      const inBytes = byteLength(inputText);
      const outBytes = byteLength(outputText);
      if (!inBytes) {
        els.statOverhead.textContent = "0%";
        els.statOverhead.className = "";
        return;
      }
      const pct = ((outBytes - inBytes) / inBytes) * 100;
      const sign = pct > 0 ? "+" : "";
      els.statOverhead.textContent = sign + pct.toFixed(1) + "%";
      els.statOverhead.className = pct > 0 ? "is-up" : pct < 0 ? "is-down" : "";
    }

    function doEncode() {
      const input = els.textInput.value;
      let out = utf8ToBase64(input);
      if (els.optUrlSafe.checked) out = toUrlSafe(out);
      if (els.optNoPad.checked) out = stripPadding(out);
      if (els.optWrap.checked && !els.optNoPad.checked) out = wrapMime(out);
      els.textOutput.value = out;
      showError("");
      updateStats(input, out);
      return true;
    }

    function doDecode() {
      const raw = els.textInput.value;
      let cleaned = raw;
      if (els.optStrip.checked) cleaned = cleaned.replace(/\s+/g, "");
      if (!cleaned) {
        els.textOutput.value = "";
        showError("");
        updateStats(raw, "");
        return true;
      }
      try {
        const normalized = fromUrlSafe(cleaned);
        const padded = addPadding(normalized);
        if (!isValidBase64(padded))
          throw new Error("Invalid Base64 characters.");
        const out = base64ToUtf8(padded);
        els.textOutput.value = out;
        showError("");
        updateStats(raw, out);
        return true;
      } catch (err) {
        els.textOutput.value = "";
        showError(
          "That does not look like valid Base64. Check for stray characters, or enable “Strip Whitespace”.",
        );
        updateStats(raw, "");
        return false;
      }
    }

    function convert() {
      return mode === "encode" ? doEncode() : doDecode();
    }

    const liveConvert = debounce(function () {
      if (els.optLive.checked) convert();
    }, 220);

    els.modeEncode.addEventListener("click", function () {
      setMode("encode");
    });
    els.modeDecode.addEventListener("click", function () {
      setMode("decode");
    });
    els.btnConvert.addEventListener("click", function () {
      const ok = convert();
      toast(
        ok
          ? mode === "encode"
            ? "Encoded to Base64."
            : "Decoded from Base64."
          : "Decode failed — check your input.",
        ok ? "success" : "error",
      );
    });

    els.btnPaste.addEventListener("click", function () {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        toast(
          "Clipboard read is not available — please paste manually.",
          "info",
        );
        return;
      }
      navigator.clipboard
        .readText()
        .then(function (text) {
          els.textInput.value = text;
          toast("Pasted from clipboard.", "success");
          convert();
        })
        .catch(function () {
          toast(
            "Unable to read the clipboard. Paste manually instead.",
            "error",
          );
        });
    });

    els.btnSample.addEventListener("click", function () {
      els.textInput.value =
        mode === "encode" ? SAMPLE_TEXT : utf8ToBase64(SAMPLE_TEXT);
      convert();
      toast("Sample loaded.", "info");
    });

    els.btnClearIn.addEventListener("click", function () {
      els.textInput.value = "";
      els.textOutput.value = "";
      showError("");
      updateStats("", "");
      toast("Input cleared.", "info");
    });

    els.btnCopy.addEventListener("click", function () {
      copyText(els.textOutput.value)
        .then(function () {
          const prev = els.btnCopy.textContent;
          els.btnCopy.textContent = "Copied!";
          setTimeout(function () {
            els.btnCopy.textContent = prev;
          }, 1400);
          toast("Output copied to clipboard.", "success");
        })
        .catch(function () {
          toast("Nothing to copy yet.", "error");
        });
    });

    els.btnDownload.addEventListener("click", function () {
      if (!els.textOutput.value) {
        toast("No output to download.", "error");
        return;
      }
      downloadText("huzikit-base64-output.txt", els.textOutput.value);
      toast("Text file downloaded.", "success");
    });

    els.btnSwap.addEventListener("click", function () {
      const out = els.textOutput.value;
      if (!out) {
        toast("Nothing to swap yet.", "error");
        return;
      }
      els.textInput.value = out;
      els.textOutput.value = "";
      setMode(mode === "encode" ? "decode" : "encode");
      convert();
      toast("Swapped input and output.", "info");
    });

    els.optLive.addEventListener("change", function () {
      if (els.optLive.checked) convert();
      toast(els.optLive.checked ? "Live mode on." : "Live mode off.", "info");
    });

    els.textInput.addEventListener("input", liveConvert);

    /* Option toggles re-run conversion */
    [els.optUrlSafe, els.optNoPad, els.optWrap, els.optStrip].forEach(
      function (opt) {
        if (opt) opt.addEventListener("change", convert);
      },
    );

    setMode("encode");
    updateStats("", "");
  }

  function initFileTool() {
    if (!els.dropzone || !els.fileInput) return;
    let decodedBlob = null;
    let decodedName = "huzikit-decoded-file";

    function isImageMime(mime) {
      return /^image\//.test(mime);
    }

    function buildSnippet(mime, uri) {
      if (isImageMime(mime) && mime !== "image/svg+xml") {
        return '<img src="' + uri + '" alt="Embedded image">';
      }
      if (mime === "image/svg+xml") {
        return 'background-image: url("' + uri + '");';
      }
      return '<a href="' + uri + '" download="file">Download file</a>';
    }

    function handleFile(file) {
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) {
        toast(
          "Large file (" +
            (file.size / 1048576).toFixed(1) +
            " MB) — conversion may be slow.",
          "info",
        );
      }
      const reader = new FileReader();
      reader.onload = function () {
        const dataUri = String(reader.result);
        const comma = dataUri.indexOf(",");
        const meta = dataUri.slice(0, comma);
        const b64 = dataUri.slice(comma + 1);
        const mimeMatch = /^data:([^;]+);/.exec(meta);
        const mime = mimeMatch
          ? mimeMatch[1]
          : file.type || "application/octet-stream";

        els.fileRawOutput.value = b64;
        els.fileUriOutput.value = dataUri;
        els.fileSnippetOutput.value = buildSnippet(mime, dataUri);

        if (isImageMime(mime)) {
          els.filePreviewImg.src = dataUri;
          els.filePreview.hidden = false;
        } else {
          els.filePreview.hidden = true;
        }
        toast("Converted “" + file.name + "” to Base64.", "success");
      };
      reader.onerror = function () {
        toast("Could not read that file.", "error");
      };
      reader.readAsDataURL(file);
    }

    els.dropzone.addEventListener("click", function () {
      els.fileInput.click();
    });
    els.dropzone.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        els.fileInput.click();
      }
    });
    els.fileInput.addEventListener("change", function () {
      if (els.fileInput.files && els.fileInput.files[0])
        handleFile(els.fileInput.files[0]);
      els.fileInput.value = "";
    });

    ["dragenter", "dragover"].forEach(function (evt) {
      els.dropzone.addEventListener(evt, function (e) {
        e.preventDefault();
        els.dropzone.classList.add("is-drag");
      });
    });
    ["dragleave", "drop"].forEach(function (evt) {
      els.dropzone.addEventListener(evt, function (e) {
        e.preventDefault();
        els.dropzone.classList.remove("is-drag");
      });
    });
    els.dropzone.addEventListener("drop", function (e) {
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files[0]) handleFile(dt.files[0]);
    });

    function copyField(field, label) {
      return function () {
        copyText(field.value)
          .then(function () {
            toast(label + " copied.", "success");
          })
          .catch(function () {
            toast("Nothing to copy yet.", "error");
          });
      };
    }
    els.btnCopyRaw.addEventListener(
      "click",
      copyField(els.fileRawOutput, "Raw Base64"),
    );
    els.btnCopyUri.addEventListener(
      "click",
      copyField(els.fileUriOutput, "Data URI"),
    );
    els.btnCopySnippet.addEventListener(
      "click",
      copyField(els.fileSnippetOutput, "Snippet"),
    );

    function showFileError(msg) {
      if (!els.fileErrorBanner) return;
      if (msg) {
        els.fileErrorText.textContent = msg;
        els.fileErrorBanner.hidden = false;
      } else {
        els.fileErrorBanner.hidden = true;
      }
    }

    els.btnDecodeFile.addEventListener("click", function () {
      let value = els.decodeInput.value.trim();
      if (!value) {
        showFileError("Paste a Data URI or raw Base64 first.");
        toast("Nothing to decode.", "error");
        return;
      }

      let mime = els.mimeSelect.value;
      let b64 = value;

      const dataUriMatch = /^data:([^;,]+)?(;base64)?,(.*)$/s.exec(value);
      if (dataUriMatch) {
        if (dataUriMatch[1]) mime = dataUriMatch[1];
        b64 = dataUriMatch[3];
      }
      b64 = b64.replace(/\s+/g, "");

      try {
        const normalized = fromUrlSafe(b64);
        const padded = addPadding(normalized);
        if (!isValidBase64(padded)) throw new Error("Invalid Base64");
        const binary = atob(padded);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        decodedBlob = new Blob([bytes], { type: mime });
        const ext = (mime.split("/")[1] || "bin").split("+")[0];
        decodedName = "huzikit-decoded-file." + ext;
        const objUrl = URL.createObjectURL(decodedBlob);
        if (isImageMime(mime)) {
          els.decodePreviewImg.src = objUrl;
          els.decodePreview.hidden = false;
        } else {
          els.decodePreview.hidden = true;
        }
        els.btnDownloadFile.disabled = false;
        showFileError("");
        toast("Decoded successfully — preview ready.", "success");
      } catch (err) {
        decodedBlob = null;
        els.btnDownloadFile.disabled = true;
        els.decodePreview.hidden = true;
        showFileError(
          "Could not decode this input. Verify it is valid Base64 or a proper Data URI.",
        );
        toast("Decode failed.", "error");
      }
    });

    els.btnDownloadFile.addEventListener("click", function () {
      if (!decodedBlob) {
        toast("Decode something first.", "error");
        return;
      }
      downloadBlob(decodedName, decodedBlob);
      toast("File downloaded.", "success");
    });
  }

  function initKeyboardShortcuts() {
    document.addEventListener("keydown", function (e) {
      const ctrl = e.ctrlKey || e.metaKey;

      if (ctrl && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        if (els.searchBtn) els.searchBtn.click();
        return;
      }
      if (ctrl && e.shiftKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        if (els.textOutput) {
          copyText(els.textOutput.value)
            .then(function () {
              toast("Output copied to clipboard.", "success");
            })
            .catch(function () {
              toast("Nothing to copy yet.", "error");
            });
        }
        return;
      }
      if (ctrl && e.key === "Enter") {
        e.preventDefault();
        if (els.btnConvert) els.btnConvert.click();
      }
    });
  }

  function initFAQ() {
    /* Native <details> handles toggling; ensure only one open at a time (optional polish) */
    const items = document.querySelectorAll(".faq__item");
    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  }

  function initScrollAnimations() {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    nodes.forEach(function (n) {
      io.observe(n);
    });
  }

  function initHeroEffects() {
    /* Particles */
    if (
      els.particles &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const count = 14;
      for (let i = 0; i < count; i++) {
        const p = document.createElement("span");
        p.className = "particle";
        p.style.left = Math.random() * 100 + "%";
        p.style.top = Math.random() * 100 + "%";
        p.style.animationDuration = 6 + Math.random() * 8 + "s";
        p.style.animationDelay = Math.random() * 6 + "s";
        els.particles.appendChild(p);
      }
    }

    /* Mouse parallax on the hero cube */
    const cube = document.querySelector("[data-parallax]");
    if (
      cube &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const hero = document.querySelector(".hero");
      if (hero) {
        hero.addEventListener("mousemove", function (e) {
          const rect = hero.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          cube.style.transform =
            "translate3d(" +
            (x * 14).toFixed(2) +
            "px," +
            (y * 14).toFixed(2) +
            "px,0)";
        });
        hero.addEventListener("mouseleave", function () {
          cube.style.transform = "";
        });
      }
    }
  }

  function initCardSpotlight() {
    document.querySelectorAll(".feature-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  function initFooter() {
    if (els.year) els.year.textContent = String(new Date().getFullYear());
  }

  /* ============================================================
     6. INIT — single entry point
     ============================================================ */
  function init() {
    cacheDom();
    initHeaderScroll();
    initDesktopDropdowns();
    initMobileNav();
    initSearchModal();
    initTabs();
    initTextTool();
    initFileTool();
    initKeyboardShortcuts();
    initFAQ();
    initScrollAnimations();
    initHeroEffects();
    initCardSpotlight();
    initFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
