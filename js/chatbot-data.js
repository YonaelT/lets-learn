/* =========================================================
   ECHO — knowledge base
   Educational Companion for Help & Orientation

   Every fact in this file comes from the four Let's Learn pages.
   Load this file before js/echo-engine.js.

   ECHO is a rule-based helper, not a generative AI. It must not
   invent courses, dates, links, or contact details.
   ========================================================= */

(function (window) {
  "use strict";

  window.ECHO_KNOWLEDGE = {
    meta: {
      name: "ECHO",
      fullName: "Educational Companion for Help & Orientation",
      siteName: "Let's Learn",
      version: "1.0.0",
      description:
        "ECHO is a rule-based website helper for the Let's Learn site. " +
        "It is not a generative AI and answers only from the information " +
        "published on the four Let's Learn pages.",
      welcome:
        "Hi! I'm ECHO, the Let's Learn helper. Ask me about courses, " +
        "resources, events, registration, or getting around the site.",
      fallback:
        "I'm not sure I understood that one. I can help with Let's Learn " +
        "courses, featured resources, sample events, registration, and site " +
        "navigation. Try asking about one of those, or choose a suggestion below.",
      empty:
        "Type a question about Let's Learn and I'll do my best to help. You can " +
        "ask about courses, resources, events, registration, or the site itself.",
      disclaimer:
        "ECHO is a simple rule-based helper, not a real generative AI. It only " +
        "uses information published on this site."
    },

    /* -------------------------------------------------------
       General website information
       ------------------------------------------------------- */
    site: {
      name: "Let's Learn",
      tagline: "Learning is better when we learn together.",
      badge: "Your community learning hub",
      description:
        "Let's Learn brings essential school subjects and hands-on learning " +
        "opportunities together so curious minds can explore, connect, and grow.",
      audience:
        "Curious minds. The homepage says \"Free to explore · Everyone belongs.\"",
      cost:
        "Free to explore. The site lists no prices, fees, or paid plans.",
      pages: [
        {
          id: "home",
          title: "Home",
          url: "index.html",
          description:
            "The welcome page with featured courses, upcoming sample events, " +
            "and the Group leaders section."
        },
        {
          id: "courses",
          title: "Courses",
          url: "courses.html",
          description:
            "The five-subject course catalog, four featured learning " +
            "resources, and a five-question knowledge check."
        },
        {
          id: "events",
          title: "Events",
          url: "events.html",
          description:
            "Six sample learning activities and community events, each with " +
            "details in a pop-up dialog."
        },
        {
          id: "register",
          title: "Register",
          url: "register.html",
          description:
            "A sample student registration form covering personal " +
            "information, learning interests, and learning preferences."
        }
      ],
      navigation: ["Home", "Courses", "Events", "Register"],
      groupLeaders: [
        "Yonael Tsegaye",
        "Eyoel Workayehu",
        "Mikiyas Neguse",
        "Yabsra Admasu",
        "Sumeya Saeed",
        "Helen Yilma",
        "Dawit Getachew",
        "Kidus Tsegaye",
        "Natnael Getachew"
      ],
      notes: [
        "The site has four pages: Home, Courses, Events, and Register.",
        "No contact email, phone number, or physical address is listed on the four pages.",
        "The events and the registration form are sample educational content, " +
          "not real school announcements or submissions.",
        "The homepage ends with a Group leaders section listing nine names."
      ]
    },

    /* -------------------------------------------------------
       Courses and subject topics
       ------------------------------------------------------- */
    courses: {
      intro:
        "Let's Learn lists five subjects. Open a subject on the Courses page " +
        "to see the topics it covers.",
      page: "courses.html",
      note:
        "The Courses page says these topic lists are a general starting point, " +
        "not an official syllabus.",
      overview:
        "Five subjects: Mathematics, Physics, Chemistry, Biology, and Technology.",
      subjects: [
        {
          id: "mathematics",
          name: "Mathematics",
          page: "courses.html#mathematics",
          duration: "8 weeks",
          summary:
            "Build confidence with numbers, shapes, and logical thinking — " +
            "one step at a time.",
          topics: [
            "Algebra",
            "Geometry",
            "Calculus",
            "Trigonometry",
            "Statistics"
          ],
          aliases: ["Math", "Maths"],
          keywords: [
            "mathematics",
            "math",
            "maths",
            "numbers",
            "shapes",
            "logical thinking",
            "algebra",
            "geometry",
            "calculus",
            "trigonometry",
            "statistics"
          ],
          phrases: [
            "mathematics course",
            "math course",
            "tell me about mathematics",
            "tell me about math",
            "what topics are in mathematics",
            "what topics are in math",
            "what do you teach in mathematics"
          ],
          suggestions: [
            "What topics are in Mathematics?",
            "What resources are there for Mathematics?",
            "How do I register?"
          ]
        },
        {
          id: "physics",
          name: "Physics",
          page: "courses.html#physics",
          duration: "8 weeks",
          summary:
            "Explore motion, energy, and the forces that make the universe tick.",
          topics: [
            "Mechanics",
            "Waves and Sound",
            "Electricity and Magnetism",
            "Optics",
            "Thermal Physics"
          ],
          aliases: [],
          keywords: [
            "physics",
            "motion",
            "energy",
            "forces",
            "mechanics",
            "waves",
            "sound",
            "electricity",
            "magnetism",
            "optics",
            "thermal physics",
            "heat"
          ],
          phrases: [
            "physics course",
            "tell me about physics",
            "what topics are in physics",
            "what do you teach in physics"
          ],
          suggestions: [
            "What topics are in Physics?",
            "What resources are there for Physics?",
            "What events are coming up?"
          ]
        },
        {
          id: "chemistry",
          name: "Chemistry",
          page: "courses.html#chemistry",
          duration: "7 weeks",
          summary:
            "Get hands-on with matter, reactions, and the science behind " +
            "everyday things.",
          topics: [
            "Atomic Structure",
            "Periodic Table",
            "Chemical Bonding",
            "Chemical Reactions",
            "Acids and Bases",
            "Organic Chemistry"
          ],
          aliases: [],
          keywords: [
            "chemistry",
            "matter",
            "reactions",
            "atomic structure",
            "atoms",
            "periodic table",
            "chemical bonding",
            "chemical reactions",
            "acids",
            "bases",
            "organic chemistry"
          ],
          phrases: [
            "chemistry course",
            "tell me about chemistry",
            "what topics are in chemistry",
            "what do you teach in chemistry"
          ],
          suggestions: [
            "What topics are in Chemistry?",
            "What resources are there for Chemistry?",
            "How do I register?"
          ]
        },
        {
          id: "biology",
          name: "Biology",
          page: "courses.html#biology",
          duration: "7 weeks",
          summary:
            "Discover how living things work, from tiny cells to whole ecosystems.",
          topics: [
            "Cell Biology",
            "Genetics",
            "Human Anatomy",
            "Ecology",
            "Evolution",
            "Microbiology"
          ],
          aliases: [],
          keywords: [
            "biology",
            "living things",
            "cells",
            "cell biology",
            "genetics",
            "human anatomy",
            "anatomy",
            "ecology",
            "evolution",
            "microbiology",
            "ecosystems"
          ],
          phrases: [
            "biology course",
            "tell me about biology",
            "what topics are in biology",
            "what do you teach in biology"
          ],
          suggestions: [
            "What topics are in Biology?",
            "What events are coming up?",
            "How do I register?"
          ]
        },
        {
          id: "technology",
          name: "Technology",
          page: "courses.html#technology",
          duration: "6 weeks",
          summary:
            "Learn to think like a maker and bring ideas to life with code.",
          topics: [
            "Computer Fundamentals",
            "Programming",
            "Web Development",
            "Digital Literacy",
            "Robotics",
            "Artificial Intelligence"
          ],
          aliases: ["Tech"],
          keywords: [
            "technology",
            "tech",
            "computers",
            "computer fundamentals",
            "programming",
            "coding",
            "web development",
            "digital literacy",
            "robotics",
            "artificial intelligence",
            "ai"
          ],
          phrases: [
            "technology course",
            "tell me about technology",
            "what topics are in technology",
            "what do you teach in technology",
            "coding course",
            "coding class",
            "learn to code",
            "learn coding",
            "learn programming"
          ],
          suggestions: [
            "What topics are in Technology?",
            "What resources are there for Technology?",
            "When is the Coding Workshop?"
          ]
        }
      ]
    },

    /* -------------------------------------------------------
       Featured learning resources
       ------------------------------------------------------- */
    resources: {
      intro:
        "The Courses page features four trusted, free resources from Khan " +
        "Academy and PhET Interactive Simulations. Each link opens in a new tab.",
      page: "courses.html",
      anchor: "courses.html#resources-title",
      note:
        "The four resources cover Mathematics, Physics, Chemistry, and " +
        "Technology. There is no Biology-specific featured resource listed.",
      items: [
        {
          id: "algebra-basics",
          title: "Algebra Basics",
          subject: "Mathematics",
          provider: "Khan Academy",
          level: "Beginner",
          description:
            "Build a foundation in algebra with short lessons, worked examples, " +
            "and practice on expressions, equations, and graphs.",
          url: "https://www.khanacademy.org/math/algebra-basics",
          keywords: [
            "algebra basics",
            "algebra",
            "math resource",
            "mathematics resource",
            "beginner algebra",
            "expressions",
            "equations",
            "graphs"
          ],
          phrases: [
            "tell me about algebra basics",
            "algebra basics resource",
            "math resource",
            "mathematics resource"
          ],
          suggestions: [
            "What topics are in Mathematics?",
            "What other resources are there?",
            "What courses do you offer?"
          ]
        },
        {
          id: "energy-skate-park",
          title: "Energy Skate Park",
          subject: "Physics",
          provider: "PhET Interactive Simulations",
          level: "Intermediate",
          description:
            "Build tracks and ramps for a skateboarder, then watch kinetic, " +
            "potential, and thermal energy change as the skater moves.",
          url: "https://phet.colorado.edu/en/simulations/energy-skate-park",
          keywords: [
            "energy skate park",
            "skate park",
            "skateboarder",
            "physics resource",
            "energy",
            "kinetic energy",
            "potential energy",
            "thermal energy"
          ],
          phrases: [
            "tell me about energy skate park",
            "energy skate park resource",
            "physics resource"
          ],
          suggestions: [
            "What topics are in Physics?",
            "What other resources are there?",
            "What events are coming up?"
          ]
        },
        {
          id: "build-an-atom",
          title: "Build an Atom",
          subject: "Chemistry",
          provider: "PhET Interactive Simulations",
          level: "Beginner",
          description:
            "Add protons, neutrons, and electrons to see how an element's " +
            "identity, charge, and mass change, then test your ideas with a game.",
          url: "https://phet.colorado.edu/en/simulations/build-an-atom",
          keywords: [
            "build an atom",
            "atom",
            "atoms",
            "chemistry resource",
            "protons",
            "neutrons",
            "electrons",
            "element"
          ],
          phrases: [
            "tell me about build an atom",
            "build an atom resource",
            "chemistry resource"
          ],
          suggestions: [
            "What topics are in Chemistry?",
            "What other resources are there?",
            "How do I register?"
          ]
        },
        {
          id: "intro-to-js",
          title: "Intro to JS: Drawing & Animation",
          subject: "Technology",
          provider: "Khan Academy",
          level: "Beginner",
          description:
            "Start programming with JavaScript by drawing shapes, animating " +
            "characters, and responding to mouse events.",
          url: "https://www.khanacademy.org/computing/computer-programming/programming",
          keywords: [
            "intro to js",
            "drawing and animation",
            "javascript",
            "js",
            "technology resource",
            "programming resource",
            "drawing",
            "animation",
            "mouse events"
          ],
          phrases: [
            "tell me about intro to js",
            "intro to js resource",
            "technology resource",
            "programming resource"
          ],
          suggestions: [
            "What topics are in Technology?",
            "What other resources are there?",
            "When is the Coding Workshop?"
          ]
        }
      ]
    },

    /* -------------------------------------------------------
       Events and event details
       ------------------------------------------------------- */
    events: {
      intro:
        "The Events page features sample learning activities and community " +
        "events — from friendly challenges to hands-on workshops — where " +
        "curious minds can try new things, share ideas, and have fun.",
      notice:
        "The events and dates below are sample ideas for this page, not " +
        "confirmed school announcements.",
      page: "events.html",
      note:
        "The Events page calls the line-up illustrative. The site does not " +
        "list event locations, ticket prices, or a separate event sign-up process. " +
        "Each event's details include a Register link to the sample form.",
      items: [
        {
          id: "mathematics-challenge",
          title: "Mathematics Challenge",
          category: "STEM",
          dateISO: "2027-02-19",
          dateLabel: "Friday, February 19, 2027",
          summary:
            "Puzzle through number games, logic rounds, and team challenges " +
            "that make math feel like play.",
          format: "Team challenge",
          highlights: [
            "Warm-up number puzzles and logic games",
            "Collaborative team rounds with friendly challenges",
            "A relaxed reflection to share strategies and ideas"
          ],
          tip:
            "No competition experience needed — just bring your curiosity and a pencil.",
          url: "events.html",
          keywords: [
            "mathematics challenge",
            "math challenge",
            "math event",
            "number games",
            "logic rounds",
            "team challenge",
            "stem event"
          ],
          phrases: [
            "tell me about the mathematics challenge",
            "when is the mathematics challenge",
            "what happens at the mathematics challenge",
            "how do i register for the mathematics challenge"
          ],
          suggestions: [
            "What else is on the Events page?",
            "Are the events real?",
            "How do I register?"
          ]
        },
        {
          id: "science-exhibition",
          title: "Science Exhibition",
          category: "STEM",
          dateISO: "2027-03-06",
          dateLabel: "Saturday, March 6, 2027",
          summary:
            "Explore hands-on demos and mini experiments, then ask questions " +
            "and try a few investigations yourself.",
          format: "Hands-on showcase",
          highlights: [
            "Hands-on mini experiments to try",
            "Curious demonstrations to observe",
            "Plenty of time for questions and wonder"
          ],
          tip:
            "Come ready to observe, ask questions, and get your hands a little messy.",
          url: "events.html",
          keywords: [
            "science exhibition",
            "science fair",
            "science event",
            "experiments",
            "demos",
            "investigations",
            "stem event"
          ],
          phrases: [
            "tell me about the science exhibition",
            "when is the science exhibition",
            "what happens at the science exhibition",
            "how do i register for the science exhibition"
          ],
          suggestions: [
            "What else is on the Events page?",
            "Are the events real?",
            "What topics are in Physics?"
          ]
        },
        {
          id: "coding-workshop",
          title: "Coding Workshop",
          category: "Technology",
          dateISO: "2027-03-20",
          dateLabel: "Saturday, March 20, 2027",
          summary:
            "Build a tiny interactive project from scratch while learning the " +
            "basics of code and creative problem-solving.",
          format: "Beginner workshop",
          highlights: [
            "A beginner-friendly intro to coding basics",
            "Step-by-step building of a small interactive project",
            "Time to customize your project and share what you made"
          ],
          tip:
            "No coding experience needed — curiosity and patience are plenty.",
          url: "events.html",
          keywords: [
            "coding workshop",
            "coding event",
            "code workshop",
            "programming workshop",
            "technology event",
            "interactive project"
          ],
          phrases: [
            "tell me about the coding workshop",
            "when is the coding workshop",
            "what happens at the coding workshop",
            "how do i register for the coding workshop"
          ],
          suggestions: [
            "What topics are in Technology?",
            "What else is on the Events page?",
            "How do I register?"
          ]
        },
        {
          id: "reading-writing-club",
          title: "Reading and Writing Club",
          category: "Literacy",
          dateISO: "2027-04-08",
          dateLabel: "Thursday, April 8, 2027",
          summary:
            "Swap favorite stories, try quick writing prompts, and share ideas " +
            "in a warm, welcoming circle.",
          format: "Club meetup",
          highlights: [
            "Quick creative writing prompts",
            "Book chats and favorite-story swaps",
            "A relaxed share-around for anyone who wants to join"
          ],
          tip:
            "Bring a favorite book or just come ready to discover a new one.",
          url: "events.html",
          keywords: [
            "reading and writing club",
            "reading club",
            "writing club",
            "book club",
            "literacy event",
            "stories",
            "writing prompts",
            "book chats"
          ],
          phrases: [
            "tell me about the reading and writing club",
            "when is the reading and writing club",
            "what happens at the reading and writing club",
            "how do i register for the reading and writing club"
          ],
          suggestions: [
            "What else is on the Events page?",
            "Are the events real?",
            "How do I register?"
          ]
        },
        {
          id: "career-exploration-day",
          title: "Career Exploration Day",
          category: "Community",
          dateISO: "2027-04-23",
          dateLabel: "Friday, April 23, 2027",
          summary:
            "Explore different paths through playful activities, mini " +
            "challenges, and conversations about your interests.",
          format: "Exploration day",
          highlights: [
            "Hands-on mini challenges tied to different interests",
            "Activities to explore strengths and future paths",
            "Small-group conversations about what comes next"
          ],
          tip:
            "Open to curious minds at every stage — no experience required.",
          url: "events.html",
          keywords: [
            "career exploration day",
            "career day",
            "career",
            "career event",
            "future paths",
            "community event",
            "exploration day"
          ],
          phrases: [
            "tell me about the career exploration day",
            "when is the career exploration day",
            "what happens at the career exploration day",
            "how do i register for the career exploration day"
          ],
          suggestions: [
            "What else is on the Events page?",
            "Are the events real?",
            "How do I register?"
          ]
        },
        {
          id: "environmental-awareness-activity",
          title: "Environmental Awareness Activity",
          category: "Community",
          dateISO: "2027-05-08",
          dateLabel: "Saturday, May 8, 2027",
          summary:
            "Team up on a hands-on project that turns everyday habits into " +
            "simple ways to care for the planet.",
          format: "Hands-on activity",
          highlights: [
            "A hands-on project with everyday materials",
            "Simple sustainability ideas to try at home",
            "Team brainstorming for greener everyday habits"
          ],
          tip:
            "Wear something that can handle a little crafty mess.",
          url: "events.html",
          keywords: [
            "environmental awareness activity",
            "environmental event",
            "environmental activity",
            "environment event",
            "environment",
            "environmental",
            "sustainability",
            "planet",
            "green habits",
            "community event"
          ],
          phrases: [
            "tell me about the environmental awareness activity",
            "when is the environmental awareness activity",
            "what happens at the environmental awareness activity",
            "how do i register for the environmental awareness activity"
          ],
          suggestions: [
            "What else is on the Events page?",
            "Are the events real?",
            "How do I register?"
          ]
        }
      ]
    },

    /* -------------------------------------------------------
       Registration instructions
       ------------------------------------------------------- */
    registration: {
      page: "register.html",
      title: "Student registration",
      intro:
        "The Register page invites you to share what you enjoy learning and " +
        "how you like to learn best. There are no wrong answers — just tell " +
        "the form a little about yourself.",
      sampleNote:
        "This is a sample educational project. Submitting the form does not " +
        "create a real account or send your information to a school.",
      requiredNote: "Fields marked with an asterisk (*) are required.",
      grades: [
        "Grade 7",
        "Grade 8",
        "Grade 9",
        "Grade 10",
        "Grade 11",
        "Grade 12"
      ],
      requiredFields: [
        "Full name",
        "Email address",
        "Grade",
        "At least one learning interest",
        "A preferred learning method",
        "A preferred difficulty level"
      ],
      optionalFields: [
        "School name",
        "What you would like to explore more",
        "Anything else you would like the site to know"
      ],
      interests: [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Technology and Programming",
        "Artificial Intelligence",
        "Reading and Writing",
        "Other"
      ],
      learningMethods: [
        "Reading and written materials",
        "Videos and visual explanations",
        "Practical activities and experiments",
        "Group discussions",
        "A mixture of different methods"
      ],
      difficultyLevels: [
        "Beginner",
        "Intermediate",
        "Advanced",
        "A mix of levels"
      ],
      steps: [
        "Open the Register page.",
        "Fill in your full name, email address, and grade. School name is optional.",
        "Choose at least one learning interest.",
        "Choose how you prefer to learn and your preferred difficulty level.",
        "Add any optional notes, then submit the form.",
        "The form checks the required fields and shows a sample success message."
      ],
      success:
        "The success message says: \"Your answers look complete! Thanks for " +
        "trying out the form. This is a sample project, so nothing was sent or saved.\"",
      notes: [
        "The site does not list a registration deadline, opening date, or closing date.",
        "The form does not create an account or save information.",
        "The site does not describe a separate event sign-up process; event " +
          "details include a Register link to this sample form."
      ]
    },

    /* -------------------------------------------------------
       Frequently asked questions
       ------------------------------------------------------- */
    faqs: [
      {
        id: "free",
        question: "Is Let's Learn free?",
        answer:
          "Yes. The homepage says \"Free to explore · Everyone belongs.\" " +
          "The site lists no prices, fees, or paid plans.",
        keywords: [
          "free",
          "cost",
          "price",
          "pay",
          "paid",
          "fee",
          "fees",
          "expensive",
          "money",
          "charge",
          "tuition"
        ],
        phrases: [
          "is it free",
          "is lets learn free",
          "does it cost",
          "how much",
          "how much are classes",
          "do i have to pay",
          "is there a fee"
        ],
        links: [
          { label: "Visit the homepage", url: "index.html" }
        ]
      },
      {
        id: "group-leaders",
        question: "Who are the Group Leaders?",
        answer:
          "The homepage's Group leaders section lists: Yonael Tsegaye, " +
          "Eyoel Workayehu, Mikiyas Neguse, Yabsra Admasu, Sumeya Saeed, " +
          "Helen Yilma, Dawit Getachew, Kidus Tsegaye, and Natnael Getachew.",
        keywords: [
          "group leaders",
          "group leader",
          "leaders",
          "leader",
          "who runs",
          "who leads"
        ],
        phrases: [
          "who are the group leaders",
          "who leads lets learn",
          "who is on the team",
          "who are the teachers"
        ],
        links: [
          { label: "See the homepage", url: "index.html" }
        ]
      },
      {
        id: "quiz",
        question: "Is there a quiz?",
        answer:
          "Yes. The Courses page has a five-question Quick Knowledge Check, " +
          "with one question from each subject. You pick an answer to see " +
          "instant feedback, then see a score at the end.",
        keywords: [
          "quiz",
          "quizzes",
          "knowledge check",
          "test",
          "practice questions",
          "quick quiz"
        ],
        phrases: [
          "is there a quiz",
          "where is the quiz",
          "what is the knowledge check"
        ],
        links: [
          { label: "Open the knowledge check", url: "courses.html#quiz-title" }
        ]
      },
      {
        id: "contact",
        question: "How can I contact Let's Learn?",
        answer:
          "The four pages do not list a contact email, phone number, or " +
          "address. The Register page has a sample form, but it does not " +
          "send or save anything.",
        keywords: [
          "contact",
          "phone",
          "call",
          "reach out",
          "get in touch",
          "support"
        ],
        phrases: [
          "how can i contact",
          "how do i contact",
          "what is your email",
          "what is your phone number"
        ],
        links: [
          { label: "See the sample Register page", url: "register.html" }
        ]
      },
      {
        id: "location",
        question: "Where are classes held?",
        answer:
          "The site does not say where classes meet or whether they are in " +
          "person or online. No address or location is listed.",
        keywords: [
          "location",
          "address",
          "campus",
          "where are classes",
          "where is the school",
          "in person",
          "online"
        ],
        phrases: [
          "where are classes held",
          "where is lets learn",
          "is it online",
          "where is the school",
          "are classes online",
          "are classes in person",
          "are courses online",
          "is lets learn online"
        ],
        links: []
      },
      {
        id: "course-schedule",
        question: "When do courses start?",
        answer:
          "The site does not list start dates, class times, or a timetable. " +
          "The homepage course cards show lengths: Mathematics 8 weeks, " +
          "Physics 8 weeks, Chemistry 7 weeks, Biology 7 weeks, and " +
          "Technology 6 weeks.",
        keywords: [
          "schedule",
          "start date",
          "start dates",
          "class time",
          "class times",
          "timetable",
          "how long",
          "duration",
          "weeks"
        ],
        phrases: [
          "when do courses start",
          "when do classes start",
          "how long are the courses",
          "what is the schedule",
          "when are classes"
        ],
        links: [
          { label: "Browse the course catalog", url: "courses.html" }
        ]
      },
      {
        id: "grades",
        question: "Who can join?",
        answer:
          "The homepage says \"Everyone belongs.\" The sample registration " +
          "form offers Grade 7 through Grade 12. The site does not state a " +
          "formal age requirement beyond those grade choices.",
        keywords: [
          "grade",
          "grades",
          "age",
          "who can join",
          "who is it for",
          "eligible",
          "eligibility"
        ],
        phrases: [
          "what grades",
          "who can join",
          "what age",
          "who is it for"
        ],
        links: [
          { label: "Open the Register page", url: "register.html" }
        ]
      },
      {
        id: "account",
        question: "Do I need an account?",
        answer:
          "No account is mentioned. The Register page is a sample form, and " +
          "submitting it does not create a real account or send your " +
          "information to a school.",
        keywords: [
          "account",
          "sign in",
          "log in",
          "login",
          "profile",
          "save my information",
          "saved"
        ],
        phrases: [
          "do i need an account",
          "do i have to sign up",
          "will my information be saved",
          "is there a login"
        ],
        links: [
          { label: "See the sample Register page", url: "register.html" }
        ]
      },
      {
        id: "events-sample",
        question: "Are the events real?",
        answer:
          "No. The Events page calls the line-up illustrative and says the " +
          "events and dates are sample ideas, not confirmed school " +
          "announcements.",
        keywords: [
          "events real",
          "confirmed",
          "sample events",
          "illustrative",
          "real dates",
          "actual events"
        ],
        phrases: [
          "are the events real",
          "are the dates real",
          "are these confirmed",
          "are the events confirmed"
        ],
        links: [
          { label: "Open the Events page", url: "events.html" }
        ]
      },
      {
        id: "courses-syllabus",
        question: "Are the topic lists official?",
        answer:
          "No. The Courses page says the topic lists are a general starting " +
          "point, not an official syllabus.",
        keywords: [
          "syllabus",
          "official",
          "curriculum",
          "topics complete",
          "accredited"
        ],
        phrases: [
          "is this an official syllabus",
          "are the topics official",
          "is the course official"
        ],
        links: [
          { label: "Open the course catalog", url: "courses.html" }
        ]
      },
      {
        id: "registration-deadline",
        question: "Is there a registration deadline?",
        answer:
          "The site does not list a registration deadline, opening date, or " +
          "closing date. The Register page is a sample form.",
        keywords: [
          "deadline",
          "last date",
          "closing date",
          "registration open",
          "registration closes"
        ],
        phrases: [
          "when is the registration deadline",
          "is registration open",
          "when does registration close"
        ],
        links: [
          { label: "Open the Register page", url: "register.html" }
        ]
      },
      {
        id: "certificates",
        question: "Do you offer certificates?",
        answer:
          "The site does not mention certificates, diplomas, or completion awards.",
        keywords: [
          "certificate",
          "certificates",
          "diploma",
          "award",
          "completion"
        ],
        phrases: [
          "do you offer certificates",
          "is there a certificate"
        ],
        links: [
          { label: "Browse the course catalog", url: "courses.html" }
        ]
      },
      {
        id: "event-cost",
        question: "Are the events free?",
        answer:
          "The site does not list ticket prices or say whether events require " +
          "registration. It calls the events sample ideas, not confirmed " +
          "announcements.",
        keywords: [
          "event cost",
          "tickets",
          "ticket price",
          "events free",
          "event price"
        ],
        phrases: [
          "are the events free",
          "do events cost",
          "do i need a ticket"
        ],
        links: [
          { label: "Open the Events page", url: "events.html" }
        ]
      },
      {
        id: "registration-cost",
        question: "Is registration free?",
        answer:
          "The site says it is free to explore and lists no fees. The " +
          "registration form is a sample, so submitting it does not charge " +
          "anything or create a real account.",
        keywords: [
          "registration cost",
          "registration fee",
          "cost to register",
          "pay to register"
        ],
        phrases: [
          "is registration free",
          "does registration cost",
          "how much is registration",
          "how much does registration cost",
          "how much does it cost to register",
          "does it cost anything to register",
          "do i have to pay to register"
        ],
        links: [
          { label: "Open the Register page", url: "register.html" },
          { label: "Visit the homepage", url: "index.html" }
        ]
      },
      {
        id: "science",
        question: "Do you have a Science course?",
        answer:
          "There is no single Science course. The site lists Physics, " +
          "Chemistry, and Biology as separate subjects. The Events page also " +
          "has a sample Science Exhibition.",
        keywords: [
          "science course",
          "science courses",
          "science subject",
          "science subjects",
          "stem course"
        ],
        phrases: [
          "do you have science",
          "do you have a science course",
          "do you have any science courses",
          "do you offer science",
          "is there a science course",
          "what science courses",
          "do you teach science"
        ],
        links: [
          { label: "Browse the course catalog", url: "courses.html" },
          { label: "Open the Events page", url: "events.html" }
        ]
      },
      {
        id: "reading-writing",
        question: "Do you have an English course?",
        answer:
          "The five courses do not include English or Reading and Writing. " +
          "The Events page has a Reading and Writing Club, and the " +
          "registration form lists Reading and Writing as an interest.",
        keywords: [
          "english",
          "reading",
          "writing",
          "literacy",
          "literature"
        ],
        phrases: [
          "do you have english",
          "do you have an english course",
          "do you have any english courses",
          "do you offer english",
          "is there an english course",
          "is there a reading course",
          "reading and writing course",
          "do you teach english"
        ],
        links: [
          { label: "Open the Events page", url: "events.html" },
          { label: "Open the Register page", url: "register.html" }
        ]
      },
      {
        id: "are-you-ai",
        question: "Are you an AI?",
        answer:
          "I'm ECHO, a rule-based website helper — not a generative AI or a " +
          "person. I only answer from the Let's Learn site content, and I'll " +
          "say when I don't know something.",
        keywords: [
          "are you ai",
          "are you a bot",
          "are you real",
          "chatgpt",
          "generative ai",
          "robot",
          "human"
        ],
        phrases: [
          "are you an ai",
          "are you a real person",
          "are you human",
          "are you a human",
          "are you chatgpt",
          "are you a bot"
        ],
        links: []
      },
      {
        id: "homework",
        question: "Can you do my homework?",
        answer:
          "No. ECHO is a website helper, not a tutor or generative AI. It can " +
          "point you to course topics and featured resources, but it will not " +
          "write answers for you.",
        keywords: [
          "homework",
          "essay",
          "solve",
          "answer my",
          "write my"
        ],
        phrases: [
          "can you do my homework",
          "write my essay",
          "solve this"
        ],
        links: [
          { label: "Browse courses and resources", url: "courses.html" }
        ]
      }
    ],

    /* -------------------------------------------------------
       Built-in conversation and category intents
       ------------------------------------------------------- */
    intents: [
      {
        id: "greeting",
        category: "conversation",
        title: "Greeting",
        exactOnly: true,
        phrases: [
          "hello",
          "hi",
          "hey",
          "hi there",
          "hello there",
          "hey there",
          "hi echo",
          "hello echo",
          "hey echo",
          "good morning",
          "good afternoon",
          "good evening"
        ],
        keywords: [],
        responseType: "greeting"
      },
      {
        id: "thanks",
        category: "conversation",
        title: "Thanks",
        exactOnly: true,
        phrases: [
          "thanks",
          "thank you",
          "thanks echo",
          "thank you echo",
          "thanks a lot",
          "thanks so much",
          "thanks very much",
          "thank you so much",
          "thank you very much",
          "many thanks",
          "ok thanks",
          "okay thanks",
          "ok thank you",
          "that helps",
          "that helped",
          "bye",
          "goodbye",
          "see you"
        ],
        keywords: [],
        answer:
          "You're welcome! Ask me anytime about Let's Learn courses, " +
          "resources, events, registration, or pages on the site."
      },
      {
        id: "help",
        category: "general",
        title: "ECHO help",
        phrases: [
          "what can you do",
          "what do you do",
          "how can you help",
          "how can you help me",
          "what can you help with",
          "who are you",
          "what is your name",
          "who is echo",
          "what is echo",
          "how does echo work",
          "what does echo stand for",
          "what are you",
          "what can i ask",
          "what can i ask you",
          "what do you know",
          "are you a chatbot"
        ],
        exactPhrases: [
          "help",
          "can you help",
          "can you help me"
        ],
        keywords: [
          "echo",
          "assistant",
          "chatbot",
          "capabilities"
        ],
        answer:
          "ECHO stands for Educational Companion for Help & Orientation. I'm " +
          "a rule-based helper for the Let's Learn site — not a generative AI. " +
          "I can answer questions about courses and topics, featured resources, " +
          "sample events, registration, and navigation. I only use the site's " +
          "content and will say when I don't have an answer.",
        priority: 1,
        links: [
          { label: "Visit the homepage", url: "index.html" },
          { label: "Browse the course catalog", url: "courses.html" }
        ]
      },
      {
        id: "about",
        category: "general",
        title: "About Let's Learn",
        phrases: [
          "what is lets learn",
          "what is lets learn about",
          "what is this website",
          "what is this site",
          "what is this website about",
          "what is this site about",
          "what is the site about",
          "about this site",
          "tell me about lets learn",
          "tell me about this website",
          "tell me about this site",
          "tell me about the site",
          "what is the purpose of this site",
          "what does lets learn do",
          "what does this site do",
          "what does this website do"
        ],
        keywords: [
          "about",
          "purpose",
          "mission",
          "overview"
        ],
        responseType: "about",
        priority: 1
      },
      {
        id: "navigation",
        category: "general",
        title: "Site navigation",
        phrases: [
          "what pages are on this site",
          "how do i navigate",
          "where is the courses page",
          "where is the events page",
          "where is the register page",
          "how do i get to courses",
          "how do i get to events",
          "how do i get to register",
          "where can i find the courses",
          "where can i find the events",
          "where can i find the register page",
          "where can i find the registration form",
          "where is the home page",
          "where is the homepage",
          "how do i get home",
          "take me to the register page",
          "what pages does this site have"
        ],
        keywords: [
          "navigate",
          "navigation",
          "menu",
          "pages",
          "go to",
          "find the page"
        ],
        responseType: "navigation",
        priority: 1
      },
      {
        id: "courses",
        category: "courses",
        title: "Courses",
        phrases: [
          "what courses do you offer",
          "what courses do you have",
          "what courses are there",
          "what subjects can i study",
          "what subjects do you have",
          "what subjects do you offer",
          "what subjects are available",
          "what subjects are there",
          "which classes are available",
          "what classes do you have",
          "what classes do you offer",
          "what classes are there",
          "what can i learn here",
          "what can i learn",
          "what can i study",
          "what do you teach",
          "what do you offer",
          "what topics do you cover",
          "tell me about the courses",
          "list the courses"
        ],
        keywords: [
          "course",
          "courses",
          "subject",
          "subjects",
          "class",
          "classes",
          "catalog",
          "course catalog"
        ],
        responseType: "courses"
      },
      {
        id: "resources",
        category: "resources",
        title: "Featured resources",
        phrases: [
          "what resources do you have",
          "featured learning resources",
          "what learning resources are there",
          "what resources are available",
          "are there free resources",
          "what can i practice with",
          "what links do you recommend",
          "tell me about the resources",
          "phet simulations",
          "phet resources",
          "khan academy resources",
          "khan academy links"
        ],
        keywords: [
          "resource",
          "resources",
          "materials",
          "practice",
          "links",
          "khan",
          "khan academy",
          "phet",
          "simulation",
          "simulations"
        ],
        responseType: "resources"
      },
      {
        id: "events",
        category: "events",
        title: "Events",
        phrases: [
          "what events are coming up",
          "upcoming events",
          "what is happening",
          "events calendar",
          "what activities are there",
          "are there any workshops",
          "list the events",
          "what events are there",
          "tell me about the events",
          "what is on the calendar",
          "school events",
          "community events",
          "learning events",
          "learning activities",
          "events at lets learn"
        ],
        keywords: [
          "event",
          "events",
          "calendar",
          "upcoming",
          "activities",
          "activity",
          "workshop",
          "workshops",
          "happening",
          "dates"
        ],
        responseType: "events"
      },
      {
        id: "registration",
        category: "registration",
        title: "Registration",
        phrases: [
          "how do i register",
          "how can i register",
          "how can i sign up",
          "how can i sign up for lets learn",
          "how do i sign up for lets learn",
          "how can i join lets learn",
          "how do i join lets learn",
          "how can i join a course",
          "how do i join a course",
          "registration page",
          "sign me up",
          "register for a course",
          "register for courses",
          "register for a class",
          "register for classes",
          "sign up for a course",
          "sign up for courses",
          "sign up for a class",
          "sign up for classes",
          "sign up for class",
          "sign up for the course",
          "sign up for this course",
          "join a course",
          "join a class",
          "how to register",
          "where do i register",
          "how does registration work"
        ],
        exactPhrases: [
          "join",
          "join up",
          "how do i join",
          "how can i join",
          "can i join",
          "sign up",
          "signup",
          "how do i sign up",
          "can i sign up",
          "can i register",
          "i want to join",
          "i want to sign up",
          "i want to register"
        ],
        keywords: [
          "register",
          "registration",
          "enroll",
          "enrol"
        ],
        responseType: "registration"
      },
      {
        id: "registration-details",
        category: "registration",
        title: "Registration details",
        phrases: [
          "what information do i need to register",
          "what does the form ask",
          "what fields are required",
          "what do i need to fill out",
          "what do i need to register",
          "what is required to register",
          "what does registration ask for",
          "what information does the form ask for",
          "what does the registration form ask",
          "what learning methods can i choose",
          "what are the learning methods",
          "what interests can i choose",
          "what are the interest choices",
          "what difficulty levels are there",
          "what are the difficulty levels"
        ],
        keywords: [
          "required",
          "fields",
          "information",
          "email",
          "email address",
          "full name",
          "personal information",
          "form ask",
          "required fields",
          "optional fields",
          "learning method",
          "learning methods",
          "learning preferences",
          "difficulty level",
          "difficulty levels",
          "interests",
          "interest choices"
        ],
        responseType: "registration-details",
        priority: 0.5
      },
      {
        id: "registration-sample",
        category: "registration",
        title: "Sample registration form",
        phrases: [
          "is the form real",
          "will i be registered",
          "does the form send my information",
          "is registration real",
          "does submitting do anything",
          "does the form save my answers",
          "is this a real registration",
          "is this a sample"
        ],
        keywords: [
          "sample form",
          "real form",
          "send",
          "sent",
          "submit",
          "submitting"
        ],
        responseType: "registration-sample",
        priority: 0.5
      }
    ]
  };
})(window);
