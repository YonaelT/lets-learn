/* =========================================================
   Let's Learn — shared interactions
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Courses: open a subject from the URL hash ---------- */
  (function initSubjectAccordion() {
    var accordion = document.getElementById("subjectAccordion");

    if (!accordion || !window.bootstrap || !window.bootstrap.Collapse) {
      return;
    }

    function getSubjectFromHash() {
      var hash = window.location.hash.slice(1);

      if (!hash) {
        return null;
      }

      var item;

      try {
        item = document.getElementById(decodeURIComponent(hash));
      } catch (error) {
        return null;
      }

      if (!item || !accordion.contains(item) || !item.classList.contains("accordion-item")) {
        return null;
      }

      return item;
    }

    function openSubjectFromHash(options) {
      var item = getSubjectFromHash();

      if (!item) {
        return;
      }

      var panel = item.querySelector(".accordion-collapse");
      var toggle = item.querySelector(".accordion-button");

      if (!panel || !toggle) {
        return;
      }

      window.bootstrap.Collapse.getOrCreateInstance(panel).show();

      function finishOpening() {
        if (!panel.classList.contains("show")) {
          return;
        }

        if (options.focus) {
          toggle.focus({ preventScroll: true });
        }

        if (options.scroll) {
          item.scrollIntoView({ block: "start" });
        }
      }

      if (panel.classList.contains("show")) {
        finishOpening();
      } else {
        panel.addEventListener("shown.bs.collapse", finishOpening, { once: true });
      }
    }

    function handleHashChange() {
      openSubjectFromHash({ scroll: true, focus: true });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        openSubjectFromHash({ scroll: true, focus: true });
      });
    } else {
      openSubjectFromHash({ scroll: true, focus: true });
    }

    window.addEventListener("hashchange", handleHashChange);
  })();

  /* ---------- Homepage: interactive subject orbit ---------- */
  (function initSubjectOrbit() {
    var list = document.querySelector(".subject-list");

    if (!list) {
      return;
    }

    var desktopHoverQuery = window.matchMedia
      ? window.matchMedia("(hover: hover)")
      : null;
    var revealedItem = null;
    var lastPointerType = "";

    function clearRevealed() {
      if (!revealedItem) {
        return;
      }

      revealedItem.classList.remove("is-revealed");
      revealedItem = null;
    }

    function revealItem(item) {
      if (revealedItem === item) {
        return;
      }

      clearRevealed();
      item.classList.add("is-revealed");
      revealedItem = item;
    }

    document.addEventListener(
      "pointerdown",
      function (event) {
        lastPointerType = event.pointerType || "";

        var target = event.target;
        var item =
          target && target.closest ? target.closest(".subject-item") : null;

        if (!item || lastPointerType === "mouse") {
          clearRevealed();
        }
      },
      true
    );

    list.addEventListener("click", function (event) {
      var target = event.target;
      var link =
        target && target.closest ? target.closest(".subject-item__link") : null;

      if (!link || !list.contains(link)) {
        return;
      }

      var pointerType = lastPointerType || event.pointerType || "";
      lastPointerType = "";

      if (event.detail === 0) {
        return;
      }

      var touchDevice =
        pointerType === "touch" ||
        (!pointerType && desktopHoverQuery && !desktopHoverQuery.matches);

      if (!touchDevice) {
        clearRevealed();
        return;
      }

      var item = link.closest(".subject-item");

      if (!item) {
        return;
      }

      if (item.classList.contains("is-revealed")) {
        clearRevealed();
        return;
      }

      event.preventDefault();
      revealItem(item);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && revealedItem) {
        clearRevealed();
      }
    });
  })();

  /* ---------- Events: fill one reusable Bootstrap modal ---------- */
  (function initEventDetailsModal() {
    var modalElement = document.getElementById("eventDetailsModal");

    if (!modalElement || !window.bootstrap || !window.bootstrap.Modal) {
      return;
    }

    var content = modalElement.querySelector(".event-modal");
    var category = document.getElementById("eventModalCategory");
    var title = document.getElementById("eventDetailsModalLabel");
    var date = document.getElementById("eventModalDate");
    var overview = document.getElementById("eventModalOverview");
    var highlights = document.getElementById("eventModalHighlights");
    var format = document.getElementById("eventModalFormat");
    var tip = document.getElementById("eventModalTip");

    if (!content || !category || !title || !date || !overview || !highlights || !format || !tip) {
      return;
    }

    var events = {
      "mathematics-challenge": {
        title: "Mathematics Challenge",
        category: "STEM",
        accent: "yellow",
        dateISO: "2027-02-19",
        dateLabel: "Friday, February 19, 2027",
        overview: "Puzzle through number games, logic rounds, and team challenges that make math feel like play.",
        highlights: [
          "Warm-up number puzzles and logic games",
          "Collaborative team rounds with friendly challenges",
          "A relaxed reflection to share strategies and ideas"
        ],
        format: "Team challenge",
        tip: "No competition experience needed — just bring your curiosity and a pencil."
      },
      "science-exhibition": {
        title: "Science Exhibition",
        category: "STEM",
        accent: "coral",
        dateISO: "2027-03-06",
        dateLabel: "Saturday, March 6, 2027",
        overview: "Explore hands-on demos and mini experiments, then ask questions and try a few investigations yourself.",
        highlights: [
          "Hands-on mini experiments to try",
          "Curious demonstrations to observe",
          "Plenty of time for questions and wonder"
        ],
        format: "Hands-on showcase",
        tip: "Come ready to observe, ask questions, and get your hands a little messy."
      },
      "coding-workshop": {
        title: "Coding Workshop",
        category: "Technology",
        accent: "purple",
        dateISO: "2027-03-20",
        dateLabel: "Saturday, March 20, 2027",
        overview: "Build a tiny interactive project from scratch while learning the basics of code and creative problem-solving.",
        highlights: [
          "A beginner-friendly intro to coding basics",
          "Step-by-step building of a small interactive project",
          "Time to customize your project and share what you made"
        ],
        format: "Beginner workshop",
        tip: "No coding experience needed — curiosity and patience are plenty."
      },
      "reading-writing-club": {
        title: "Reading and Writing Club",
        category: "Literacy",
        accent: "pink",
        dateISO: "2027-04-08",
        dateLabel: "Thursday, April 8, 2027",
        overview: "Swap favorite stories, try quick writing prompts, and share ideas in a warm, welcoming circle.",
        highlights: [
          "Quick creative writing prompts",
          "Book chats and favorite-story swaps",
          "A relaxed share-around for anyone who wants to join"
        ],
        format: "Club meetup",
        tip: "Bring a favorite book or just come ready to discover a new one."
      },
      "career-exploration-day": {
        title: "Career Exploration Day",
        category: "Community",
        accent: "lavender",
        dateISO: "2027-04-23",
        dateLabel: "Friday, April 23, 2027",
        overview: "Explore different paths through playful activities, mini challenges, and conversations about your interests.",
        highlights: [
          "Hands-on mini challenges tied to different interests",
          "Activities to explore strengths and future paths",
          "Small-group conversations about what comes next"
        ],
        format: "Exploration day",
        tip: "Open to curious minds at every stage — no experience required."
      },
      "environmental-awareness-activity": {
        title: "Environmental Awareness Activity",
        category: "Community",
        accent: "teal",
        dateISO: "2027-05-08",
        dateLabel: "Saturday, May 8, 2027",
        overview: "Team up on a hands-on project that turns everyday habits into simple ways to care for the planet.",
        highlights: [
          "A hands-on project with everyday materials",
          "Simple sustainability ideas to try at home",
          "Team brainstorming for greener everyday habits"
        ],
        format: "Hands-on activity",
        tip: "Wear something that can handle a little crafty mess."
      }
    };

    function populateModal(details) {
      content.className = "modal-content event-modal event-modal--" + details.accent;
      category.textContent = details.category;
      title.textContent = details.title;
      date.textContent = details.dateLabel;
      date.setAttribute("datetime", details.dateISO);
      overview.textContent = details.overview;
      format.textContent = details.format;
      tip.textContent = details.tip;

      highlights.textContent = "";

      details.highlights.forEach(function (item) {
        var listItem = document.createElement("li");
        listItem.textContent = item;
        highlights.appendChild(listItem);
      });
    }

    var focusableSelector = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      '[tabindex]:not([tabindex="-1"])'
    ].join(",");

    function getFocusableElements() {
      return Array.prototype.filter.call(
        modalElement.querySelectorAll(focusableSelector),
        function (element) {
          return element.getClientRects().length > 0;
        }
      );
    }

    modalElement.addEventListener("keydown", function (event) {
      if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }

      var focusable = getFocusableElements();

      if (!focusable.length) {
        event.preventDefault();
        modalElement.focus();
        return;
      }

      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      var active = document.activeElement;

      if (!modalElement.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && (active === first || active === modalElement)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || active === modalElement)) {
        event.preventDefault();
        first.focus();
      }
    });

    modalElement.addEventListener("show.bs.modal", function (event) {
      var trigger = event.relatedTarget;

      if (!trigger) {
        return;
      }

      var eventId = trigger.getAttribute("data-event-id");

      if (!eventId || !Object.prototype.hasOwnProperty.call(events, eventId)) {
        return;
      }

      populateModal(events[eventId]);
    });
  })();

  /* ---------- Register: sample form validation ---------- */
  (function initRegistrationForm() {
    var form = document.getElementById("registrationForm");

    if (!form) {
      return;
    }

    var success = document.getElementById("registrationSuccess");
    var choiceGroups = Array.prototype.slice.call(
      form.querySelectorAll("[data-choice-group]")
    );

    function hasChoice(group) {
      return Boolean(group.querySelector(".form-check-input:checked"));
    }

    function updateChoiceGroups(showErrors) {
      choiceGroups.forEach(function (group) {
        var invalid =
          !hasChoice(group) &&
          (showErrors || form.classList.contains("was-validated"));

        group.classList.toggle("is-invalid", invalid);
        group.setAttribute("aria-invalid", invalid ? "true" : "false");
      });
    }

    function allChoiceGroupsValid() {
      return choiceGroups.every(hasChoice);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      form.classList.add("was-validated");
      updateChoiceGroups(true);

      if (success) {
        success.hidden = true;
      }

      if (form.checkValidity() && allChoiceGroupsValid()) {
        if (success) {
          success.hidden = false;
          success.focus();
        }
        return;
      }

      var firstInvalid = null;
      var controls = form.querySelectorAll(
        ".form-control, .form-select, .form-check-input"
      );

      for (var i = 0; i < controls.length; i += 1) {
        var control = controls[i];
        var group = control.closest("[data-choice-group]");

        if (group) {
          if (!hasChoice(group)) {
            firstInvalid = control;
            break;
          }
        } else if (control.matches(":invalid")) {
          firstInvalid = control;
          break;
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
      }
    });

    form.addEventListener("change", function () {
      updateChoiceGroups(form.classList.contains("was-validated"));

      if (success && !success.hidden) {
        success.hidden = true;
      }
    });
  })();

  /* ---------- Courses: quick knowledge check ---------- */
  (function initKnowledgeCheck() {
    var root = document.getElementById("knowledgeCheck");

    if (!root) {
      return;
    }

    var progress = document.getElementById("quizProgress");
    var meter = document.getElementById("quizMeter");
    var meterFill = document.getElementById("quizMeterFill");
    var play = document.getElementById("quizPlay");
    var subject = document.getElementById("quizSubject");
    var question = document.getElementById("quizQuestion");
    var options = document.getElementById("quizOptions");
    var feedback = document.getElementById("quizFeedback");
    var actions = document.getElementById("quizActions");
    var results = document.getElementById("quizResults");
    var resultsTitle = document.getElementById("quizResultsTitle");
    var resultsScore = document.getElementById("quizResultsScore");
    var resultsMessage = document.getElementById("quizResultsMessage");
    var restart = document.getElementById("quizRestart");

    if (!progress || !meter || !meterFill || !play || !subject || !question ||
        !options || !feedback || !actions || !results || !resultsTitle ||
        !resultsScore || !resultsMessage || !restart) {
      return;
    }

    var questions = [
      {
        subject: "Mathematics",
        question: "If 3x + 5 = 20, what is the value of x?",
        options: ["3", "5", "15", "25"],
        answer: 1,
        explanation: "Subtract 5 from both sides to get 3x = 15, then divide by 3 to find x = 5."
      },
      {
        subject: "Physics",
        question: "Which quantity describes how fast an object's velocity changes over time?",
        options: ["Acceleration", "Momentum", "Force", "Distance"],
        answer: 0,
        explanation: "Acceleration is the rate at which velocity changes. Objects accelerate when they speed up, slow down, or change direction."
      },
      {
        subject: "Chemistry",
        question: "What does the atomic number of an element tell you about its atoms?",
        options: [
          "The number of neutrons",
          "The number of protons",
          "The number of electron shells",
          "The total mass of the atom"
        ],
        answer: 1,
        explanation: "The atomic number is the number of protons in an atom's nucleus. It identifies the element and determines its place on the periodic table."
      },
      {
        subject: "Biology",
        question: "In a typical animal or plant cell, which structure holds most of the cell's DNA?",
        options: ["Cell membrane", "Nucleus", "Ribosome", "Vacuole"],
        answer: 1,
        explanation: "The nucleus stores most of a eukaryotic cell's DNA, which carries the instructions for how the cell grows and functions."
      },
      {
        subject: "Technology",
        question: "In web development, what does HTML mainly describe?",
        options: [
          "The structure and content of a web page",
          "The colors and fonts of a page",
          "The step-by-step logic of a program",
          "The speed of a network connection"
        ],
        answer: 0,
        explanation: "HTML stands for HyperText Markup Language. It marks up headings, paragraphs, links, and other content, while CSS handles most styling and JavaScript adds behavior."
      }
    ];

    var optionLetters = ["A", "B", "C", "D"];
    var currentIndex = 0;
    var score = 0;
    var locked = false;

    function clearElement(element) {
      while (element.firstChild) {
        element.removeChild(element.firstChild);
      }
    }

    function getResultMessage(total) {
      if (score === total) {
        return "Outstanding! You answered every question correctly. Keep that curiosity going.";
      }

      if (score === total - 1) {
        return "Great work! You have a strong grasp of these topics. Review anything that felt tricky and keep going.";
      }

      if (score >= Math.ceil(total / 2)) {
        return "Nice job! You are on the right track. A quick look back at the explanations can help ideas stick.";
      }

      return "Good effort! Every question is a chance to learn. Review the explanations and give it another try.";
    }

    function renderQuestion() {
      var current = questions[currentIndex];

      locked = false;
      play.hidden = false;
      results.hidden = true;
      resultsTitle.textContent = "Quiz complete";
      resultsScore.textContent = "";
      resultsMessage.textContent = "";

      feedback.textContent = "";
      feedback.className = "quiz-feedback";
      clearElement(actions);
      clearElement(options);

      progress.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
      meter.setAttribute("aria-valuenow", String(currentIndex + 1));
      meterFill.style.width = (((currentIndex + 1) / questions.length) * 100) + "%";

      subject.textContent = current.subject;
      subject.className = "pill-neo quiz-subject quiz-subject--" + current.subject.toLowerCase();
      question.textContent = current.question;

      current.options.forEach(function (optionText, optionIndex) {
        var button = document.createElement("button");
        var letter = document.createElement("span");
        var label = document.createElement("span");

        button.type = "button";
        button.className = "quiz-option";
        button.setAttribute("data-option-index", String(optionIndex));

        letter.className = "quiz-option__letter";
        letter.setAttribute("aria-hidden", "true");
        letter.textContent = optionLetters[optionIndex];

        label.className = "quiz-option__text";
        label.textContent = optionText;

        button.appendChild(letter);
        button.appendChild(label);

        button.addEventListener("click", function () {
          submitAnswer(optionIndex);
        });

        options.appendChild(button);
      });
    }

    function submitAnswer(selectedIndex) {
      if (locked) {
        return;
      }

      locked = true;

      var current = questions[currentIndex];
      var isCorrect = selectedIndex === current.answer;
      var optionButtons = options.querySelectorAll(".quiz-option");

      if (isCorrect) {
        score += 1;
      }

      Array.prototype.forEach.call(optionButtons, function (button, index) {
        var marker = document.createElement("span");

        marker.className = "visually-hidden";
        button.disabled = true;

        if (index === current.answer) {
          button.classList.add("is-correct");
          marker.textContent = " (correct answer)";
        } else if (index === selectedIndex) {
          button.classList.add("is-incorrect");
          marker.textContent = " (your answer, incorrect)";
        }

        if (marker.textContent) {
          button.appendChild(marker);
        }
      });

      feedback.className = "quiz-feedback " + (isCorrect ? "is-correct" : "is-incorrect");
      clearElement(feedback);

      var feedbackTitle = document.createElement("p");
      var feedbackText = document.createElement("p");

      feedbackTitle.className = "quiz-feedback__title";
      feedbackTitle.textContent = isCorrect ? "Correct!" : "Not quite.";

      feedbackText.className = "quiz-feedback__text";
      feedbackText.textContent =
        (isCorrect
          ? ""
          : "The correct answer is " + optionLetters[current.answer] + ": " +
            current.options[current.answer] + ". ") +
        current.explanation;

      feedback.appendChild(feedbackTitle);
      feedback.appendChild(feedbackText);

      clearElement(actions);

      var nextButton = document.createElement("button");
      var arrow = document.createElement("span");

      nextButton.type = "button";
      nextButton.id = "quizNext";
      nextButton.className = "btn-neo btn-neo-teal quiz-next";
      nextButton.appendChild(
        document.createTextNode(
          currentIndex === questions.length - 1 ? "See Results" : "Next Question"
        )
      );

      arrow.className = "quiz-next__arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      nextButton.appendChild(arrow);
      nextButton.addEventListener("click", goToNext);

      actions.appendChild(nextButton);
      feedback.focus();
    }

    function showResults() {
      play.hidden = true;
      results.hidden = false;
      progress.textContent = "Quiz complete";
      meter.setAttribute("aria-valuenow", String(questions.length));
      meterFill.style.width = "100%";

      if (score === questions.length) {
        resultsTitle.textContent = "You nailed it!";
      } else if (score >= Math.ceil(questions.length / 2)) {
        resultsTitle.textContent = "Nice work!";
      } else {
        resultsTitle.textContent = "Keep going!";
      }

      resultsScore.textContent = "You scored " + score + " out of " + questions.length + ".";
      resultsMessage.textContent = getResultMessage(questions.length);
      resultsTitle.focus();
    }

    function goToNext() {
      if (!locked) {
        return;
      }

      if (currentIndex === questions.length - 1) {
        showResults();
        return;
      }

      currentIndex += 1;
      renderQuestion();
      question.focus();
    }

    restart.addEventListener("click", function () {
      currentIndex = 0;
      score = 0;
      locked = false;
      renderQuestion();
      question.focus();
    });

    renderQuestion();
  })();
})();
