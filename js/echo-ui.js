/* =========================================================
   ECHO — Stage 2 chat interface
   Depends on js/chatbot-data.js and js/echo-engine.js.
   Adds a floating launcher and chat panel on every page.
   ========================================================= */

(function (window, document) {
  "use strict";

  var WIDGET_ID = "echo-widget";
  var MAX_INPUT_LENGTH = 1000;
  var TYPING_DELAY_MS = 360;
  var TYPING_DELAY_REDUCED_MS = 140;
  var MASCOT_IMAGES = {
    standing: "images/ECHO_stading_mascot.png",
    compact: "images/ECHO_floating_button.png"
  };

  /* -------------------------------------------------------
     Interface copy and initial suggestions
     Edit the three suggestions here to change the welcome prompts.
     ------------------------------------------------------- */
  var INITIAL_SUGGESTIONS = [
    "What subjects can I study here?",
    "What upcoming events are available?",
    "How can I register?"
  ];

  var COPY = {
    welcome:
      "Hey there! I'm ECHO. I can help you explore courses, discover learning " +
      "resources, find upcoming events, and navigate Let's Learn. What would " +
      "you like to know?",
    betaLead: "ECHO is in beta!",
    betaBody:
      "I'm still learning. I can currently help with information about our " +
      "courses, resources, events, registration, and website. Some questions " +
      "may not be understood yet.",
    tryAsking: "Try asking",
    launcher: "Ask ECHO",
    inputLabel: "Ask ECHO a question",
    placeholder: "Ask ECHO a question...",
    sendLabel: "Send question",
    closeLabel: "Close ECHO chat",
    resetLabel: "Start a new conversation",
    optionsLabel: "Choose an option",
    followUpsLabel: "Suggested follow-up questions",
    linksLabel: "Related links",
    typing: "ECHO is typing",
    opensNewTab: "(opens in a new tab)",
    error:
      "I couldn't put together an answer just now. Please try asking again."
  };

  var SVG_NS = "http://www.w3.org/2000/svg";
  var ICONS = {
    arrowRight: ["M5 12h14", "m13 6 6 6-6 6"],
    arrowUpRight: ["M7 17 17 7", "M8 7h9v9"],
    close: ["M6 6l12 12", "M18 6 6 18"],
    plus: ["M12 5v14", "M5 12h14"],
    reset: [
      "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
      "M3 3v5h5"
    ],
    send: ["M12 19V5", "m5 12 7-7 7 7"]
  };

  var refs = null;
  var isOpen = false;
  var isProcessing = false;
  var pendingTimer = null;
  var hasConversation = false;

  /* -------------------------------------------------------
     Small DOM helpers (text only; no innerHTML)
     ------------------------------------------------------- */

  function el(tagName, className, text) {
    var node = document.createElement(tagName);

    if (className) {
      node.className = className;
    }

    if (text !== undefined && text !== null) {
      node.textContent = text;
    }

    return node;
  }

  function appendAll(parent) {
    for (var i = 1; i < arguments.length; i += 1) {
      var child = arguments[i];

      if (typeof child === "string") {
        child = document.createTextNode(child);
      }

      parent.appendChild(child);
    }

    return parent;
  }

  function createIcon(name, extraClass) {
    var svg = document.createElementNS(SVG_NS, "svg");
    var paths = ICONS[name] || [];

    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    if (extraClass) {
      svg.setAttribute("class", extraClass);
    }

    paths.forEach(function (d) {
      var path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });

    return svg;
  }

  function getKnowledgeMeta() {
    var knowledge = null;

    try {
      if (window.ECHO && typeof window.ECHO.getKnowledge === "function") {
        knowledge = window.ECHO.getKnowledge();
      }
    } catch (error) {
      knowledge = null;
    }

    return knowledge && knowledge.meta ? knowledge.meta : {};
  }

  var knowledgeMeta = getKnowledgeMeta();
  var echoName = knowledgeMeta.name || "ECHO";
  var echoFullName =
    knowledgeMeta.fullName || "Educational Companion for Help & Orientation";

  /* Standing mascot for the chat panel; compact mascot for the launcher. */
  function createMascot(modifier) {
    var isLauncher = modifier === "echo-mascot--launcher";
    var mascot = el("span", "echo-mascot" + (modifier ? " " + modifier : ""));
    var image = el("img");

    mascot.setAttribute("data-echo-mascot", isLauncher ? "compact" : "standing");
    mascot.setAttribute("aria-hidden", "true");

    image.src = isLauncher ? MASCOT_IMAGES.compact : MASCOT_IMAGES.standing;
    image.alt = "";
    image.width = 1024;
    image.height = 1024;
    mascot.appendChild(image);

    return mascot;
  }

  function createIconButton(iconName, label, action) {
    var button = el("button", "echo-icon-btn");

    button.type = "button";
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.setAttribute("data-echo-action", action);
    button.appendChild(createIcon(iconName));
    return button;
  }

  /* -------------------------------------------------------
     Widget construction
     ------------------------------------------------------- */

  function buildWidget() {
    var root = el("div", "echo-widget");
    root.id = WIDGET_ID;

    var panel = el("section", "echo-panel");
    panel.id = "echo-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-labelledby", "echo-panel-title");
    panel.setAttribute("aria-describedby", "echo-panel-tagline");

    var header = el("header", "echo-header");
    var identity = el("div", "echo-header__identity");
    var titles = el("div", "echo-header__titles");
    var nameRow = el("div", "echo-header__name-row");
    var title = el("h2", "echo-header__name", echoName);
    var betaBadge = el("span", "echo-beta-badge", "Beta");
    var tagline = el("p", "echo-header__tagline", echoFullName);

    title.id = "echo-panel-title";
    tagline.id = "echo-panel-tagline";
    appendAll(nameRow, title, betaBadge);
    appendAll(titles, nameRow, tagline);
    appendAll(identity, createMascot("echo-mascot--header"), titles);

    var resetBtn = createIconButton("reset", COPY.resetLabel, "reset");
    var closeBtn = createIconButton("close", COPY.closeLabel, "close");
    var actions = el("div", "echo-header__actions");
    resetBtn.disabled = true;
    appendAll(actions, resetBtn, closeBtn);
    appendAll(header, identity, actions);

    var messages = el("div", "echo-messages");
    messages.id = "echo-messages";
    messages.setAttribute("role", "log");
    messages.setAttribute("aria-live", "polite");
    messages.setAttribute("aria-relevant", "additions");
    messages.setAttribute("aria-label", "Conversation with " + echoName);
    messages.setAttribute("tabindex", "0");

    var composerWrap = el("div", "echo-composer-wrap");
    var form = el("form", "echo-composer");
    var inputLabel = el("label", "echo-sr-only", COPY.inputLabel);
    var input = el("textarea", "echo-composer__input");
    var sendBtn = el("button", "echo-send-btn");

    inputLabel.htmlFor = "echo-input";
    input.id = "echo-input";
    input.name = "question";
    input.rows = 1;
    input.placeholder = COPY.placeholder;
    input.maxLength = MAX_INPUT_LENGTH;
    input.setAttribute("autocomplete", "off");
    input.setAttribute("enterkeyhint", "send");
    input.setAttribute("spellcheck", "true");

    sendBtn.type = "submit";
    sendBtn.disabled = true;
    sendBtn.setAttribute("aria-label", COPY.sendLabel);
    sendBtn.setAttribute("title", COPY.sendLabel);
    sendBtn.appendChild(createIcon("send"));

    appendAll(form, inputLabel, input, sendBtn);
    composerWrap.appendChild(form);
    appendAll(panel, header, messages, composerWrap);

    var launcher = el("button", "echo-launcher");
    launcher.type = "button";
    launcher.setAttribute("aria-controls", "echo-panel");
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-haspopup", "dialog");
    appendAll(
      launcher,
      createMascot("echo-mascot--launcher"),
      el("span", "echo-launcher__label", COPY.launcher)
    );

    appendAll(root, panel, launcher);

    return {
      root: root,
      panel: panel,
      resetBtn: resetBtn,
      closeBtn: closeBtn,
      messages: messages,
      form: form,
      input: input,
      sendBtn: sendBtn,
      launcher: launcher
    };
  }

  /* -------------------------------------------------------
     State helpers
     ------------------------------------------------------- */

  function prefersReducedMotion() {
    return !!(
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function focusWithoutScroll(element) {
    if (!element) {
      return;
    }

    try {
      element.focus({ preventScroll: true });
    } catch (error) {
      element.focus();
    }
  }

  function addEntryAnimation(row) {
    if (prefersReducedMotion() || !row) {
      return;
    }

    row.classList.add("echo-message--enter");
    row.addEventListener("animationend", function handleEnd() {
      row.classList.remove("echo-message--enter");
      row.removeEventListener("animationend", handleEnd);
    });
  }

  function clearChildren(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function syncResetState() {
    if (!refs) {
      return;
    }

    refs.resetBtn.disabled = !hasConversation;
  }

  function updateComposer() {
    if (!refs) {
      return;
    }

    var hasText = refs.input.value.trim().length > 0;
    refs.sendBtn.disabled = isProcessing || !hasText;
  }

  function autoGrowInput() {
    if (!refs) {
      return;
    }

    var input = refs.input;
    var maxHeight = 104;
    var nextHeight;

    input.style.height = "auto";
    nextHeight = input.scrollHeight;

    if (!nextHeight) {
      input.style.height = "";
      input.style.overflowY = "hidden";
      return;
    }

    input.style.height = Math.min(nextHeight, maxHeight) + "px";
    input.style.overflowY = nextHeight > maxHeight ? "auto" : "hidden";
  }

  function scrollConversationToBottom() {
    if (!refs) {
      return;
    }

    refs.messages.scrollTop = refs.messages.scrollHeight;
  }

  function clearFollowUps() {
    if (!refs) {
      return;
    }

    var oldPrompts = refs.messages.querySelectorAll(".echo-followups");

    for (var i = 0; i < oldPrompts.length; i += 1) {
      if (oldPrompts[i].parentNode) {
        oldPrompts[i].parentNode.removeChild(oldPrompts[i]);
      }
    }
  }

  /* -------------------------------------------------------
     Message builders
     ------------------------------------------------------- */

  function makeEchoMessage() {
    var row = el("div", "echo-message echo-message--echo");
    var body = el("div", "echo-message__body");
    var bubble = el("div", "echo-message__bubble");

    row.setAttribute("data-echo-message", "echo");
    row.appendChild(createMascot("echo-mascot--message"));
    appendAll(body, bubble);
    row.appendChild(body);

    return { row: row, body: body, bubble: bubble };
  }

  function appendEchoBubbleText(bubble, text) {
    bubble.appendChild(el("span", "echo-sr-only", "ECHO says: "));
    bubble.appendChild(el("div", "echo-message__text", text));
  }

  function appendUserMessage(text) {
    var row = el("div", "echo-message echo-message--user");
    var body = el("div", "echo-message__body");
    var bubble = el("div", "echo-message__bubble");

    row.setAttribute("data-echo-message", "user");
    bubble.appendChild(el("span", "echo-sr-only", "You asked: "));
    bubble.appendChild(el("div", "echo-message__text", text));
    body.appendChild(bubble);
    row.appendChild(body);
    refs.messages.appendChild(row);
    addEntryAnimation(row);
  }

  function createPromptButton(label, variant, query) {
    var button = el("button", "echo-prompt echo-prompt--" + variant);
    var iconBox = el("span", "echo-prompt__icon");
    var iconName = variant === "followup" ? "plus" : "arrowRight";

    button.type = "button";
    iconBox.setAttribute("aria-hidden", "true");
    iconBox.appendChild(createIcon(iconName));
    appendAll(button, iconBox, el("span", "echo-prompt__label", label));

    button.addEventListener("click", function () {
      submitQuestion(query, { focusInput: true, source: variant });
    });

    return button;
  }

  function normalizeLinks(result) {
    var links = result && Array.isArray(result.links) ? result.links : [];

    return links.filter(function (link) {
      return link && typeof link.url === "string" && link.url.trim() &&
        typeof link.label === "string" && link.label.trim();
    });
  }

  function buildLinks(links) {
    var list = el("ul", "echo-links");
    list.setAttribute("aria-label", COPY.linksLabel);

    links.forEach(function (link) {
      var item = el("li");
      var anchor = el("a", "echo-link");
      var isExternal =
        link.external === true || /^https?:\/\//i.test(link.url);

      anchor.href = link.url;

      if (isExternal) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }

      appendAll(
        anchor,
        el("span", "echo-link__label", link.label),
        createIcon(
          isExternal ? "arrowUpRight" : "arrowRight",
          "echo-link__icon"
        )
      );

      if (isExternal) {
        anchor.appendChild(el("span", "echo-sr-only", " " + COPY.opensNewTab));
      }

      item.appendChild(anchor);
      list.appendChild(item);
    });

    return list;
  }

  function normalizeOptions(result) {
    var options = result && Array.isArray(result.options) ? result.options : [];

    return options.filter(function (option) {
      var label = option && typeof option.label === "string" ? option.label.trim() : "";
      var query = option && typeof option.query === "string" ? option.query.trim() : label;
      return label.length > 0 && query.length > 0;
    });
  }

  function buildOptions(options) {
    var group = el("div", "echo-options");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", COPY.optionsLabel);

    options.forEach(function (option) {
      var label = option.label.trim();
      var query =
        typeof option.query === "string" && option.query.trim()
          ? option.query.trim()
          : label;

      group.appendChild(createPromptButton(label, "option", query));
    });

    return group;
  }

  function normalizeSuggestions(result) {
    var raw = result && Array.isArray(result.suggestions) ? result.suggestions : [];
    var seen = {};

    return raw.filter(function (suggestion) {
      var text = typeof suggestion === "string" ? suggestion.trim() : "";
      var key = text.toLowerCase();

      if (!text || seen[key]) {
        return false;
      }

      seen[key] = true;
      return true;
    });
  }

  function buildFollowUps(suggestions) {
    var group = el("div", "echo-followups");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", COPY.followUpsLabel);

    suggestions.forEach(function (suggestion) {
      group.appendChild(createPromptButton(suggestion, "followup", suggestion));
    });

    return group;
  }

  function appendTypingIndicator() {
    var row = el("div", "echo-message echo-message--echo echo-typing");
    var body = el("div", "echo-message__body");
    var bubble = el("div", "echo-message__bubble echo-typing__bubble");
    var dots = el("span", "echo-typing__dots");

    row.setAttribute("data-echo-typing", "true");
    bubble.appendChild(el("span", "echo-sr-only", COPY.typing));
    dots.setAttribute("aria-hidden", "true");

    for (var i = 0; i < 3; i += 1) {
      dots.appendChild(el("span", "echo-typing__dot"));
    }

    bubble.appendChild(dots);
    body.appendChild(bubble);
    appendAll(row, createMascot("echo-mascot--message"), body);
    refs.messages.appendChild(row);
    return row;
  }

  function appendEngineError() {
    var parts = makeEchoMessage();
    appendEchoBubbleText(parts.bubble, COPY.error);
    refs.messages.appendChild(parts.row);
  }

  function appendEchoResponse(result) {
    var parts = makeEchoMessage();
    var answer =
      result && typeof result.answer === "string" && result.answer.trim()
        ? result.answer
        : COPY.error;
    var links = normalizeLinks(result);
    var options = normalizeOptions(result);
    var suggestions = normalizeSuggestions(result);

    appendEchoBubbleText(parts.bubble, answer);
    refs.messages.appendChild(parts.row);
    addEntryAnimation(parts.row);

    if (links.length) {
      parts.body.appendChild(buildLinks(links));
    }

    if (options.length) {
      parts.body.appendChild(buildOptions(options));
    }

    if (suggestions.length) {
      parts.body.appendChild(buildFollowUps(suggestions));
    }
  }

  function renderWelcome() {
    clearChildren(refs.messages);

    var welcome = el("div", "echo-welcome");
    var intro = makeEchoMessage();
    var betaNote = el("div", "echo-beta-note");
    var betaIcon = el("span", "echo-beta-note__icon", "i");
    var betaText = el("p", "echo-beta-note__text");
    var prompts = el("div", "echo-welcome__prompts");
    var promptsLabel = el("p", "echo-welcome__prompts-label", COPY.tryAsking);
    var suggestions = el("div", "echo-welcome__suggestions");

    appendEchoBubbleText(intro.bubble, COPY.welcome);

    betaNote.setAttribute("role", "note");
    betaIcon.setAttribute("aria-hidden", "true");
    appendAll(betaText, el("strong", null, COPY.betaLead), " " + COPY.betaBody);
    appendAll(betaNote, betaIcon, betaText);

    promptsLabel.id = "echo-initial-prompts-label";
    suggestions.setAttribute("role", "group");
    suggestions.setAttribute("aria-labelledby", "echo-initial-prompts-label");

    INITIAL_SUGGESTIONS.forEach(function (question) {
      suggestions.appendChild(createPromptButton(question, "welcome", question));
    });

    appendAll(prompts, promptsLabel, suggestions);
    appendAll(welcome, intro.row, betaNote, prompts);
    refs.messages.appendChild(welcome);
    refs.messages.scrollTop = 0;
  }

  /* -------------------------------------------------------
     Open, close, reset, and submit
     ------------------------------------------------------- */

  function openPanel() {
    if (isOpen || !refs) {
      return;
    }

    isOpen = true;
    refs.panel.hidden = false;
    refs.root.classList.add("echo-widget--open");
    refs.launcher.setAttribute("aria-expanded", "true");

    if (hasConversation) {
      scrollConversationToBottom();
    } else {
      refs.messages.scrollTop = 0;
    }

    focusWithoutScroll(refs.input);
  }

  function closePanel(returnFocus) {
    if (!isOpen || !refs) {
      return;
    }

    isOpen = false;
    refs.panel.hidden = true;
    refs.root.classList.remove("echo-widget--open");
    refs.launcher.setAttribute("aria-expanded", "false");

    if (returnFocus) {
      focusWithoutScroll(refs.launcher);
    }
  }

  function resetConversation(options) {
    if (!refs) {
      return;
    }

    options = options || {};

    if (pendingTimer !== null) {
      window.clearTimeout(pendingTimer);
      pendingTimer = null;
    }

    isProcessing = false;
    hasConversation = false;
    refs.messages.removeAttribute("aria-busy");
    refs.input.value = "";
    autoGrowInput();
    renderWelcome();
    updateComposer();
    syncResetState();

    if (isOpen && options.focusInput !== false) {
      focusWithoutScroll(refs.input);
    }
  }

  function submitFromComposer() {
    if (!refs) {
      return;
    }

    submitQuestion(refs.input.value, { focusInput: true, source: "composer" });
  }

  function submitQuestion(rawText, options) {
    options = options || {};

    if (!refs || isProcessing) {
      return;
    }

    var text = String(rawText === undefined || rawText === null ? "" : rawText)
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n")
      .trim();

    if (!text) {
      updateComposer();
      return;
    }

    if (text.length > MAX_INPUT_LENGTH) {
      text = text.slice(0, MAX_INPUT_LENGTH);
    }

    var welcome = refs.messages.querySelector(".echo-welcome");

    if (welcome && welcome.parentNode) {
      welcome.parentNode.removeChild(welcome);
    }

    clearFollowUps();
    hasConversation = true;
    syncResetState();
    isProcessing = true;
    refs.messages.setAttribute("aria-busy", "true");
    appendUserMessage(text);

    if (options.source === "composer") {
      refs.input.value = "";
      autoGrowInput();
    }

    updateComposer();
    focusWithoutScroll(refs.input);
    scrollConversationToBottom();

    var typingRow = appendTypingIndicator();
    scrollConversationToBottom();

    var result = null;
    var engineFailed = false;

    try {
      result = window.ECHO.ask(text);
    } catch (error) {
      engineFailed = true;

      if (window.console && typeof window.console.error === "function") {
        window.console.error("ECHO UI: the engine could not answer.", error);
      }
    }

    var delay = prefersReducedMotion()
      ? TYPING_DELAY_REDUCED_MS
      : TYPING_DELAY_MS;

    pendingTimer = window.setTimeout(function () {
      pendingTimer = null;

      if (typingRow && typingRow.parentNode) {
        typingRow.parentNode.removeChild(typingRow);
      }

      if (engineFailed || !result) {
        appendEngineError();
      } else {
        appendEchoResponse(result);
      }

      isProcessing = false;
      refs.messages.removeAttribute("aria-busy");
      updateComposer();
      scrollConversationToBottom();
    }, delay);
  }

  /* -------------------------------------------------------
     Events and initialization
     ------------------------------------------------------- */

  function bindEvents() {
    refs.launcher.addEventListener("click", function () {
      if (isOpen) {
        closePanel(true);
      } else {
        openPanel();
      }
    });

    refs.closeBtn.addEventListener("click", function () {
      closePanel(true);
    });

    refs.resetBtn.addEventListener("click", function () {
      resetConversation({ focusInput: true });
    });

    refs.form.addEventListener("submit", function (event) {
      event.preventDefault();
      submitFromComposer();
    });

    refs.input.addEventListener("input", function () {
      autoGrowInput();
      updateComposer();
    });

    refs.input.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && !event.shiftKey) {
        if (event.isComposing || event.keyCode === 229) {
          return;
        }

        event.preventDefault();
        submitFromComposer();
      }
    });

    refs.root.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen && !event.isComposing) {
        event.preventDefault();
        closePanel(true);
      }
    });
  }

  function init() {
    if (!window.ECHO || typeof window.ECHO.ask !== "function") {
      if (window.console && typeof window.console.error === "function") {
        window.console.error(
          "ECHO UI: load js/chatbot-data.js and js/echo-engine.js before js/echo-ui.js."
        );
      }
      return;
    }

    if (document.getElementById(WIDGET_ID)) {
      return;
    }

    refs = buildWidget();
    document.body.appendChild(refs.root);
    document.body.classList.add("echo-enabled");
    bindEvents();
    renderWelcome();
    updateComposer();
    syncResetState();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
