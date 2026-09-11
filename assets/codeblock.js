// <tinox-code code="..."> custom element -- syntax-highlighted Tinox source
// code viewer, served as a companion static asset (see src/Main.tnx) and
// loaded by tinoxuidemo.ui.CodeBlock via Component::jsComponent.
(function () {
  var HLJS_JS = "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js";
  var HLJS_CSS = "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css";
  var loading = false;
  var loaded = false;
  var pending = [];

  function defineTinoxLanguage(hljs) {
    return {
      name: "Tinox",
      case_insensitive: false,
      keywords: {
        keyword:
          "class interface enum namespace module import export extends implements " +
          "fn fnc let var val if else while for in match return break continue " +
          "try catch finally throw defer async await spawn send recv channel select " +
          "new static this super true false null nothing",
        type: "Int64 Int32 Float64 Float32 Bool String Nothing Any List Map Component"
      },
      contains: [
        hljs.C_LINE_COMMENT_MODE,
        hljs.C_BLOCK_COMMENT_MODE,
        hljs.QUOTE_STRING_MODE,
        hljs.C_NUMBER_MODE,
        { className: "meta", begin: "@[A-Za-z_][A-Za-z0-9_]*" },
        { className: "title.function", begin: "[A-Za-z_][A-Za-z0-9_]*(?=\\()" }
      ]
    };
  }

  function highlightAll() {
    document.querySelectorAll(".tinox-code-pending").forEach(function (el) {
      el.classList.remove("tinox-code-pending");
      window.hljs.highlightElement(el);
    });
  }

  function ensureHljs(cb) {
    if (loaded) {
      cb();
      return;
    }
    pending.push(cb);
    if (loading) {
      return;
    }
    loading = true;

    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = HLJS_CSS;
    document.head.appendChild(link);

    var script = document.createElement("script");
    script.src = HLJS_JS;
    script.onload = function () {
      window.hljs.registerLanguage("tinox", defineTinoxLanguage);
      loaded = true;
      pending.forEach(function (fn) {
        fn();
      });
      pending = [];
    };
    document.head.appendChild(script);
  }

  class TinoxCode extends HTMLElement {
    static get observedAttributes() {
      return ["code"];
    }

    connectedCallback() {
      this.renderCode();
    }

    attributeChangedCallback() {
      this.renderCode();
    }

    renderCode() {
      var code = this.getAttribute("code") || "";
      this.innerHTML = "";
      var pre = document.createElement("pre");
      pre.style.margin = "0";
      pre.style.borderRadius = "8px";
      pre.style.overflow = "auto";
      pre.style.padding = "12px";
      var codeEl = document.createElement("code");
      codeEl.className = "language-tinox tinox-code-pending";
      codeEl.textContent = code;
      pre.appendChild(codeEl);
      this.appendChild(pre);
      ensureHljs(highlightAll);
    }
  }

  if (!customElements.get("tinox-code")) {
    customElements.define("tinox-code", TinoxCode);
  }
})();
