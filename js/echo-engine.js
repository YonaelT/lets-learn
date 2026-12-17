/* =========================================================
   ECHO — question recognition and response selection
   Educational Companion for Help & Orientation

   Load js/chatbot-data.js first. This file reads
   window.ECHO_KNOWLEDGE and exposes window.ECHO.

   The matcher is intentionally lightweight: normalized keyword
   and phrase scoring, with subject, resource, and event entities.
   ========================================================= */

(function (window) {
  "use strict";

  var data = window.ECHO_KNOWLEDGE || null;
  var builtIntents = null;

  var MIN_SCORE = 3.5;
  var AMBIGUITY_GAP = 2;

  var DEFAULT_SUGGESTIONS = [
    "What courses do you offer?",
    "What resources can I use?",
    "What events are coming up?",
    "How do I register?"
  ];

  var CONTEXT_COURSE = [
    "course", "courses", "class", "classes", "subject", "subjects",
    "study", "learn", "teach", "topic", "topics"
  ];

  var CONTEXT_RESOURCE = [
    "resource", "resources", "practice", "materials", "links",
    "khan", "khan academy", "phet", "simulation", "simulations"
  ];

  var CONTEXT_EVENT = [
    "event", "events", "calendar", "upcoming", "workshop", "workshops",
    "challenge", "exhibition", "club", "activity", "activities",
    "happening", "date", "dates"
  ];

  var CONTEXT_REGISTRATION = [
    "register", "registration", "sign up", "signup", "enroll", "enrol",
    "apply", "application", "form", "join"
  ];

  var CONTRACTIONS = [
    [/\bwhat's\b/gi, "what is"],
    [/\bwhats\b/gi, "what is"],
    [/\bwhere's\b/gi, "where is"],
    [/\bwheres\b/gi, "where is"],
    [/\bhow's\b/gi, "how is"],
    [/\bhows\b/gi, "how is"],
    [/\bwho's\b/gi, "who is"],
    [/\bwhos\b/gi, "who is"],
    [/\bthat's\b/gi, "that is"],
    [/\bthats\b/gi, "that is"],
    [/\bthere's\b/gi, "there is"],
    [/\bdon't\b/gi, "do not"],
    [/\bdont\b/gi, "do not"],
    [/\bcan't\b/gi, "can not"],
    [/\bcant\b/gi, "can not"],
    [/\bi'm\b/gi, "i am"],
    [/\bim\b/gi, "i am"],
    [/\byou're\b/gi, "you are"],
    [/\byoure\b/gi, "you are"],
    [/\bwe're\b/gi, "we are"],
    [/\bthey're\b/gi, "they are"],
    [/\bit's\b/gi, "it is"]
  ];

  /* ---------------------------------------------------------
     Text helpers
     --------------------------------------------------------- */

  function normalize(text) {
    var value = String(text == null ? "" : text).toLowerCase();

    value = value
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, "\"");

    CONTRACTIONS.forEach(function (pair) {
      value = value.replace(pair[0], pair[1]);
    });

    value = value.replace(/'/g, "");

    if (value.normalize) {
      value = value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    return value
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function hasPhrase(normalizedText, phrase) {
    var cleanPhrase = normalize(phrase);

    if (!cleanPhrase) {
      return false;
    }

    if (normalizedText === cleanPhrase) {
      return true;
    }

    var pattern = new RegExp(
      "(^|\\s)" + escapeRegExp(cleanPhrase) + "(s|es)?(?=\\s|$)",
      "i"
    );

    return pattern.test(normalizedText);
  }

  function wordCount(normalizedText) {
    return normalizedText ? normalizedText.split(" ").length : 0;
  }

  function uniqueList(list) {
    var seen = {};

    return (list || []).filter(function (item) {
      var key = String(item).toLowerCase();

      if (!key || seen[key]) {
        return false;
      }

      seen[key] = true;
      return true;
    });
  }

  function containsAny(normalizedText, phrases) {
    return phrases.some(function (phrase) {
      return hasPhrase(normalizedText, phrase);
    });
  }

  /* ---------------------------------------------------------
     Intent construction
     --------------------------------------------------------- */

  function makeBaseIntent(item, kind, category) {
    return {
      id: item.id,
      kind: kind,
      category: category || item.category || "general",
      title: item.title || item.question || item.id,
      keywords: uniqueList(item.keywords || []),
      phrases: uniqueList(item.phrases || []),
      exactPhrases: uniqueList(item.exactPhrases || []),
      answer: item.answer || "",
      responseType: item.responseType || "",
      links: item.links || [],
      suggestions: item.suggestions || [],
      priority: typeof item.priority === "number" ? item.priority : 0,
      exactOnly: !!item.exactOnly,
      exactTitle: "",
      subject: null,
      resource: null,
      event: null
    };
  }

  function buildIntents() {
    var list = [];

    (data.intents || []).forEach(function (item) {
      var intent = makeBaseIntent(item, "builtin", item.category || "general");
      intent.id = "intent:" + item.id;
      intent.responseType = item.responseType || "";
      list.push(intent);
    });

    (data.faqs || []).forEach(function (item) {
      var intent = makeBaseIntent(item, "faq", "faq");
      intent.id = "faq:" + item.id;
      intent.title = item.question;
      intent.priority = typeof item.priority === "number" ? item.priority : 2;
      list.push(intent);
    });

    (data.courses.subjects || []).forEach(function (subject) {
      var keywords = [subject.name]
        .concat(subject.aliases || [])
        .concat(subject.topics || [])
        .concat(subject.keywords || []);

      var intent = makeBaseIntent({
        id: subject.id,
        title: subject.name,
        keywords: keywords,
        phrases: subject.phrases || [],
        suggestions: subject.suggestions || [],
        priority: 1.5
      }, "subject", "courses");

      intent.id = "subject:" + subject.id;
      intent.exactTitle = subject.name;
      intent.subject = subject;
      list.push(intent);
    });

    (data.resources.items || []).forEach(function (resource) {
      var keywords = [resource.title].concat(resource.keywords || []);

      var intent = makeBaseIntent({
        id: resource.id,
        title: resource.title,
        keywords: keywords,
        phrases: resource.phrases || [],
        suggestions: resource.suggestions || [],
        priority: 2
      }, "resource", "resources");

      intent.id = "resource:" + resource.id;
      intent.exactTitle = resource.title;
      intent.resource = resource;
      list.push(intent);
    });

    (data.events.items || []).forEach(function (event) {
      var keywords = [event.title].concat(event.keywords || []);

      var intent = makeBaseIntent({
        id: event.id,
        title: event.title,
        keywords: keywords,
        phrases: event.phrases || [],
        suggestions: event.suggestions || [],
        priority: 2
      }, "event", "events");

      intent.id = "event:" + event.id;
      intent.exactTitle = event.title;
      intent.event = event;
      list.push(intent);
    });

    return list;
  }

  function getIntents() {
    if (builtIntents === null) {
      builtIntents = buildIntents();
    }

    return builtIntents;
  }

  /* ---------------------------------------------------------
     Scoring
     --------------------------------------------------------- */

  function scoreIntent(intent, normalizedText) {
    var result = {
      score: 0,
      phrases: [],
      keywords: [],
      topics: []
    };

    if (intent.exactOnly) {
      var exactMatch = false;

      intent.phrases.concat(intent.exactPhrases || []).forEach(function (phrase) {
        if (normalize(phrase) === normalizedText) {
          exactMatch = true;
          result.phrases.push(phrase);
        }
      });

      if (exactMatch) {
        result.score = 10;
      }

      return result;
    }

    (intent.exactPhrases || []).forEach(function (phrase) {
      if (normalize(phrase) === normalizedText) {
        result.score += 10;
        result.phrases.push(phrase);
      }
    });

    var bestPhraseScore = 0;
    var matchedPhraseCount = 0;

    intent.phrases.forEach(function (phrase) {
      if (hasPhrase(normalizedText, phrase)) {
        var phraseScore = 4 + wordCount(normalize(phrase)) * 2;

        if (phraseScore > bestPhraseScore) {
          bestPhraseScore = phraseScore;
        }

        matchedPhraseCount += 1;
        result.phrases.push(phrase);
      }
    });

    if (matchedPhraseCount > 0) {
      result.score += Math.min(
        bestPhraseScore + Math.max(0, matchedPhraseCount - 1) * 0.5,
        20
      );
    }

    var keywordScore = 0;
    var exactKeyword = false;

    intent.keywords.forEach(function (keyword) {
      if (hasPhrase(normalizedText, keyword)) {
        var words = wordCount(normalize(keyword));
        keywordScore += words > 1 ? 2 + words * 1.5 : 1.5;
        result.keywords.push(keyword);

        if (normalize(keyword) === normalizedText) {
          exactKeyword = true;
        }
      }
    });

    if (keywordScore > 0) {
      result.score += Math.min(keywordScore, 10);
    }

    if (exactKeyword) {
      result.score += 2;
    }

    if (intent.kind === "subject") {
      var names = [intent.subject.name].concat(intent.subject.aliases || []);
      var nameMatch = names.some(function (name) {
        return hasPhrase(normalizedText, name);
      });

      if (nameMatch) {
        result.score += 3;
        result.topics.push(intent.subject.name);
      }

      var topicMatches = (intent.subject.topics || []).filter(function (topic) {
        return hasPhrase(normalizedText, topic);
      });

      if (topicMatches.length) {
        result.score += 4;
        result.topics = result.topics.concat(topicMatches);
      }
    }

    if (intent.exactTitle && hasPhrase(normalizedText, intent.exactTitle)) {
      result.score += 3;
      result.phrases.push(intent.exactTitle);
    }

    if (result.score > 0) {
      result.score += intent.priority || 0;
    }

    return result;
  }

  function getContextFlags(normalizedText) {
    return {
      course: containsAny(normalizedText, CONTEXT_COURSE),
      resource: containsAny(normalizedText, CONTEXT_RESOURCE),
      event: containsAny(normalizedText, CONTEXT_EVENT),
      registration: containsAny(normalizedText, CONTEXT_REGISTRATION),
      where: hasPhrase(normalizedText, "where"),
      when: hasPhrase(normalizedText, "when")
    };
  }

  function findSubject(name) {
    var subjects = (data.courses && data.courses.subjects) || [];

    for (var i = 0; i < subjects.length; i += 1) {
      if (subjects[i].name === name) {
        return subjects[i];
      }
    }

    return null;
  }

  function subjectMentioned(name, normalizedText) {
    var subject = findSubject(name);

    if (!subject) {
      return false;
    }

    var names = [subject.name].concat(subject.aliases || []);

    return names.some(function (alias) {
      return hasPhrase(normalizedText, alias);
    });
  }

  function applyContext(intent, score, flags, normalizedText) {
    if (score < 2.5) {
      return score;
    }

    if (intent.kind === "subject" && flags.course) {
      score += 2;
    }

    if (intent.kind === "event" && flags.event) {
      score += 3;
    }

    if (intent.kind === "resource") {
      if (flags.resource) {
        score += 2;
      }

      if (flags.resource && subjectMentioned(intent.resource.subject, normalizedText)) {
        score += 4;
      }
    }

    if (intent.id === "intent:courses" && flags.course) {
      score += 2;
    }

    if (intent.id === "intent:resources" && flags.resource) {
      score += 2;
    }

    if (intent.id === "intent:events" && flags.event) {
      score += 2;
    }

    if (intent.id === "intent:registration" && flags.registration) {
      score += 2;
    }

    if (intent.id === "intent:registration-details" && flags.registration) {
      score += 1;
    }

    if (intent.id === "intent:registration-sample" && flags.registration) {
      score += 1;
    }

    return score;
  }

  /* ---------------------------------------------------------
     Result helpers
     --------------------------------------------------------- */

  function confidenceFromScore(score) {
    return Math.max(0.35, Math.min(0.98, 0.35 + score / 30));
  }

  function roundScore(score) {
    return Math.round(score * 10) / 10;
  }

  function rankedSummary(scored) {
    return scored.slice(0, 8).map(function (entry) {
      return {
        intent: entry.intent.id,
        score: roundScore(entry.score)
      };
    });
  }

  function optionLabel(intent) {
    if (intent.kind === "subject") {
      return intent.title + " course";
    }

    if (intent.kind === "event") {
      return intent.title + " event";
    }

    if (intent.kind === "resource") {
      return intent.title + " resource";
    }

    return intent.title;
  }

  function optionQuery(intent) {
    if (intent.kind === "subject") {
      return "Tell me about the " + intent.title + " course";
    }

    if (intent.kind === "event") {
      return "Tell me about the " + intent.title + " event";
    }

    if (intent.kind === "resource") {
      return "Tell me about the " + intent.title + " resource";
    }

    return intent.title;
  }

  function makeFallback(options) {
    var result = {
      type: "fallback",
      intent: "fallback",
      category: "fallback",
      title: "I need a little more help",
      confidence: 0,
      score: 0,
      answer: data.meta.fallback,
      links: [
        { label: "Browse courses", url: "courses.html" },
        { label: "See events", url: "events.html" },
        { label: "Open the Register page", url: "register.html" }
      ],
      suggestions: DEFAULT_SUGGESTIONS.slice(),
      matched: { phrases: [], keywords: [], topics: [] }
    };

    if (options && options.debug) {
      result.debug = { ranked: options.ranked || [] };
    }

    return result;
  }

  function makeEmpty(options) {
    var result = {
      type: "empty",
      intent: "empty",
      category: "empty",
      title: "Ask a question",
      confidence: 0,
      score: 0,
      answer: data.meta.empty,
      links: [],
      suggestions: DEFAULT_SUGGESTIONS.slice(),
      matched: { phrases: [], keywords: [], topics: [] }
    };

    if (options && options.debug) {
      result.debug = { ranked: [] };
    }

    return result;
  }

  function makeClarification(top, second, options) {
    var labels = [optionLabel(top.intent), optionLabel(second.intent)];

    var result = {
      type: "clarification",
      intent: top.intent.id,
      category: top.intent.category,
      title: "Which one did you mean?",
      confidence: 0.4,
      score: roundScore(top.score),
      answer:
        "I can help with more than one thing there. Did you mean:\n" +
        "• " + labels[0] + "\n" +
        "• " + labels[1] + "?",
      options: [
        { label: labels[0], query: optionQuery(top.intent) },
        { label: labels[1], query: optionQuery(second.intent) }
      ],
      links: [],
      suggestions: DEFAULT_SUGGESTIONS.slice(),
      matched: {
        phrases: top.match.phrases,
        keywords: top.match.keywords,
        topics: top.match.topics
      }
    };

    if (options && options.debug) {
      result.debug = { ranked: options.ranked || [] };
    }

    return result;
  }

  function makeAnswer(entry, response, options) {
    var result = {
      type: "answer",
      intent: entry.intent.id,
      category: entry.intent.category,
      title: entry.intent.title,
      confidence: confidenceFromScore(entry.score),
      score: roundScore(entry.score),
      answer: response.answer,
      links: response.links || [],
      suggestions:
        response.suggestions && response.suggestions.length
          ? response.suggestions.slice()
          : DEFAULT_SUGGESTIONS.slice(),
      matched: {
        phrases: entry.match.phrases,
        keywords: entry.match.keywords,
        topics: entry.match.topics
      }
    };

    if (options && options.debug) {
      result.debug = { ranked: options.ranked || [] };
    }

    return result;
  }

  /* ---------------------------------------------------------
     Public API
     --------------------------------------------------------- */

  function ask(question, options) {
    options = options || {};

    if (!data) {
      return {
        type: "error",
        intent: "error",
        category: "error",
        title: "Knowledge base missing",
        confidence: 0,
        score: 0,
        answer:
          "ECHO's knowledge base is not loaded. Add js/chatbot-data.js " +
          "before js/echo-engine.js.",
        links: [],
        suggestions: [],
        matched: { phrases: [], keywords: [], topics: [] }
      };
    }

    var normalizedText = normalize(question);

    if (!normalizedText) {
      return makeEmpty(options);
    }

    var flags = getContextFlags(normalizedText);
    var scored = getIntents().map(function (intent) {
      var match = scoreIntent(intent, normalizedText);
      var score = applyContext(intent, match.score, flags, normalizedText);

      return {
        intent: intent,
        score: score,
        match: match
      };
    });

    scored.sort(function (a, b) {
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      return a.intent.title.localeCompare(b.intent.title);
    });

    var ranked = options.debug ? rankedSummary(scored) : [];
    var top = scored[0];
    var second = scored[1];

    if (!top || top.score < MIN_SCORE) {
      return makeFallback({ debug: options.debug, ranked: ranked });
    }

    var specificKinds = { subject: true, resource: true, event: true };
    var sameEntityKind =
      second &&
      second.score >= MIN_SCORE &&
      specificKinds[top.intent.kind] &&
      second.intent.kind === top.intent.kind;
    var joinsEntities =
      second &&
      second.score >= Math.max(MIN_SCORE, 6) &&
      top.score >= Math.max(MIN_SCORE, 6) &&
      specificKinds[top.intent.kind] &&
      specificKinds[second.intent.kind] &&
      /(^|\s)(and|or|vs|versus)(\s|$)/.test(normalizedText);

    if (
      second &&
      second.score >= MIN_SCORE &&
      (sameEntityKind ||
        joinsEntities ||
        top.score - second.score < AMBIGUITY_GAP ||
        second.score >= top.score * 0.8)
    ) {
      return makeClarification(top, second, {
        debug: options.debug,
        ranked: ranked
      });
    }

    return makeAnswer(top, buildResponse(top.intent, normalizedText), {
      debug: options.debug,
      ranked: ranked
    });
  }

  function getSuggestions() {
    return DEFAULT_SUGGESTIONS.slice();
  }

  function getWelcome() {
    return data && data.meta ? data.meta.welcome : "";
  }

  function getKnowledge() {
    return data;
  }

  /* ---------------------------------------------------------
     Response builders
     --------------------------------------------------------- */

  function listWithAnd(items) {
    if (!items || !items.length) {
      return "";
    }

    if (items.length === 1) {
      return items[0];
    }

    if (items.length === 2) {
      return items[0] + " and " + items[1];
    }

    return items.slice(0, -1).join(", ") + ", and " + items[items.length - 1];
  }

  function pageLinks() {
    return (data.site.pages || []).map(function (page) {
      return { label: page.title, url: page.url };
    });
  }

  function aboutResponse() {
    return {
      answer:
        "Let's Learn is a free community learning hub. Its motto is " +
        "\"Learning is better when we learn together.\" " +
        data.site.description + " " +
        "The site has four pages: Home, Courses, Events, and Register.",
      links: pageLinks(),
      suggestions: [
        "What courses do you offer?",
        "What events are coming up?",
        "How do I register?"
      ]
    };
  }

  function navigationResponse() {
    var lines = (data.site.pages || []).map(function (page) {
      return "• " + page.title + " — " + page.url + ": " + page.description;
    });

    return {
      answer:
        "The main navigation has four pages:\n" + lines.join("\n") +
        "\nEach page uses the same navigation menu.",
      links: pageLinks(),
      suggestions: [
        "What courses do you offer?",
        "What events are coming up?",
        "How do I register?"
      ]
    };
  }

  function coursesOverviewResponse() {
    var lines = (data.courses.subjects || []).map(function (subject) {
      return "• " + subject.name + " — " + subject.duration;
    });

    return {
      answer:
        "Let's Learn lists five subjects:\n" + lines.join("\n") +
        "\nEach subject has a topic list on the Courses page. The page notes " +
        "that these topic lists are a general starting point, not an official " +
        "syllabus.",
      links: [
        { label: "Explore the course catalog", url: data.courses.page }
      ],
      suggestions: [
        "What topics are in Biology?",
        "What resources are available?",
        "How do I register?"
      ]
    };
  }

  function resourcesOverviewResponse() {
    var lines = (data.resources.items || []).map(function (resource) {
      return "• " + resource.title + " — " + resource.provider +
        " (" + resource.subject + ", " + resource.level + ")";
    });

    var links = (data.resources.items || []).map(function (resource) {
      return {
        label: "Open " + resource.title,
        url: resource.url,
        external: true
      };
    });

    links.push({
      label: "See resources on the Courses page",
      url: data.resources.anchor
    });

    return {
      answer:
        "Here are the four featured free resources:\n" + lines.join("\n") +
        "\nEach link opens in a new tab. They cover Mathematics, Physics, " +
        "Chemistry, and Technology; there is no Biology-specific featured " +
        "resource listed.",
      links: links,
      suggestions: [
        "Tell me about Algebra Basics",
        "What courses do you offer?",
        "What events are coming up?"
      ]
    };
  }

  function eventsOverviewResponse() {
    var lines = (data.events.items || []).map(function (event) {
      return "• " + event.title + " — " + event.dateLabel +
        " (" + event.category + ")";
    });

    return {
      answer:
        "The Events page lists six sample events:\n" + lines.join("\n") +
        "\nThe page says these are illustrative sample ideas, not confirmed " +
        "school announcements. It does not list locations, ticket prices, or " +
        "a separate event sign-up process.",
      links: [
        { label: "Open the Events page", url: data.events.page }
      ],
      suggestions: [
        "When is the Coding Workshop?",
        "Are the events real?",
        "How do I register?"
      ]
    };
  }

  function registrationOverviewResponse() {
    return {
      answer:
        "The Register page has a sample student registration form. It asks " +
        "for your full name, email address, and grade, plus at least one " +
        "learning interest, a preferred learning method, and a preferred " +
        "difficulty level. School name and extra notes are optional. " +
        "Submitting the form does not create a real account or send your " +
        "information to a school — it only checks the fields and shows a " +
        "sample success message.",
      links: [
        { label: "Open the Register page", url: data.registration.page }
      ],
      suggestions: [
        "What information does the form ask for?",
        "Is the form real?",
        "What grades can join?"
      ]
    };
  }

  function registrationDetailsResponse() {
    return {
      answer:
        "The sample registration form's required fields are: " +
        listWithAnd(data.registration.requiredFields) + ". " +
        "Optional fields are: " +
        listWithAnd(data.registration.optionalFields) + ". " +
        "Grade choices are Grade 7 through Grade 12. " +
        "Interest choices are: " +
        listWithAnd(data.registration.interests) + ". " +
        "Learning methods are: " +
        listWithAnd(data.registration.learningMethods) + ". " +
        "Difficulty levels are: " +
        listWithAnd(data.registration.difficultyLevels) + ".",
      links: [
        { label: "Open the Register page", url: data.registration.page }
      ],
      suggestions: [
        "Is the form real?",
        "Is registration free?",
        "What grades can join?"
      ]
    };
  }

  function registrationSampleResponse() {
    return {
      answer:
        "The Register page is a sample educational project. Submitting the " +
        "form does not create a real account or send your information to a " +
        "school. It only checks the required fields and shows a sample " +
        "success message saying nothing was sent or saved.",
      links: [
        { label: "Open the Register page", url: data.registration.page }
      ],
      suggestions: [
        "What information does the form ask for?",
        "How do I register?",
        "Is registration free?"
      ]
    };
  }

  function subjectResponse(subject, normalizedText) {
    var answer =
      subject.name + " is one of the five subjects in the Let's Learn course " +
      "catalog. The homepage lists its length as " + subject.duration + ". " +
      "Its topics are " + listWithAnd(subject.topics) + ". " +
      "The Courses page notes that these topic lists are a general starting " +
      "point, not an official syllabus.";

    if (
      hasPhrase(normalizedText, "resource") ||
      hasPhrase(normalizedText, "resources")
    ) {
      var hasResource = (data.resources.items || []).some(function (resource) {
        return resource.subject === subject.name;
      });

      if (!hasResource) {
        answer +=
          " The four featured resources cover Mathematics, Physics, " +
          "Chemistry, and Technology; there is no " + subject.name +
          "-specific resource listed.";
      }
    }

    return {
      answer: answer,
      links: [
        { label: "Open the " + subject.name + " course", url: subject.page }
      ],
      suggestions: subject.suggestions || []
    };
  }

  function resourceResponse(resource) {
    var levelArticle = /^[aeiou]/i.test(resource.level) ? "an" : "a";

    return {
      answer:
        resource.title + " is " + levelArticle + " " +
        resource.level.toLowerCase() + "-level " +
        resource.subject + " resource from " + resource.provider + ". " +
        resource.description + " It is one of the four featured free " +
        "resources on the Courses page, and its link opens in a new tab.",
      links: [
        {
          label: "Open " + resource.title,
          url: resource.url,
          external: true
        },
        {
          label: "See all featured resources",
          url: data.resources.anchor
        }
      ],
      suggestions: resource.suggestions || []
    };
  }

  function eventResponse(event, normalizedText) {
    var answer =
      event.title + " is a sample " + event.category + " event listed for " +
      event.dateLabel + ". " +
      event.summary + " The format is " + event.format + ". " +
      "What to expect: " + listWithAnd(event.highlights) + ". " +
      "Tip: " + event.tip + " " +
      "This is a sample event, not a confirmed school announcement.";

    var wantsRegistration = containsAny(normalizedText, CONTEXT_REGISTRATION);
    var links = [
      { label: "Open the Events page", url: data.events.page }
    ];

    if (hasPhrase(normalizedText, "where")) {
      answer += " The site does not list a location for this event.";
    }

    if (wantsRegistration) {
      answer +=
        " The event details include a Register link to the sample " +
        "registration form, which does not send or save anything.";
      links.push({
        label: "Open the sample Register page",
        url: data.registration.page
      });
    }

    return {
      answer: answer,
      links: links,
      suggestions: event.suggestions || []
    };
  }

  function buildResponse(intent, normalizedText) {
    if (intent.kind === "subject") {
      return subjectResponse(intent.subject, normalizedText);
    }

    if (intent.kind === "resource") {
      return resourceResponse(intent.resource);
    }

    if (intent.kind === "event") {
      return eventResponse(intent.event, normalizedText);
    }

    if (intent.kind === "faq" || intent.kind === "answer") {
      return {
        answer: intent.answer,
        links: intent.links,
        suggestions: intent.suggestions
      };
    }

    if (intent.kind === "builtin") {
      switch (intent.responseType) {
        case "greeting":
          return {
            answer: data.meta.welcome,
            links: [],
            suggestions: DEFAULT_SUGGESTIONS.slice()
          };
        case "about":
          return aboutResponse();
        case "navigation":
          return navigationResponse();
        case "courses":
          return coursesOverviewResponse();
        case "resources":
          return resourcesOverviewResponse();
        case "events":
          return eventsOverviewResponse();
        case "registration":
          return registrationOverviewResponse();
        case "registration-details":
          return registrationDetailsResponse();
        case "registration-sample":
          return registrationSampleResponse();
        default:
          return {
            answer: intent.answer || data.meta.fallback,
            links: intent.links,
            suggestions: intent.suggestions
          };
      }
    }

    return {
      answer: intent.answer || data.meta.fallback,
      links: intent.links,
      suggestions: intent.suggestions
    };
  }

  window.ECHO = {
    version: "1.0.0",
    ask: ask,
    normalize: normalize,
    getSuggestions: getSuggestions,
    getWelcome: getWelcome,
    getKnowledge: getKnowledge
  };
})(window);
