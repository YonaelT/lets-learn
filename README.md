# Let's Learn

A static, four-page learning website for exploring school subjects, browsing sample events, and trying a sample registration form. It uses a Neobrutalist design system, Bootstrap 5.3.9, custom CSS and vanilla JavaScript, and includes **ECHO**, a rule-based helper available on every page.

All content is illustrative sample material — events are not real announcements, and the registration form does not send or save anything.

## Reports

- [Testing Report (Draft)](docs/Testing-Report-Draft.pdf) — verification results, screenshots, issues and fixes, plus checks still pending manual review.
- [Reflection](docs/Reflection.pdf) — student reflection on what was learned while building and testing the site.

## Screenshots

![Let's Learn homepage with hero section and subject orbit](screenshots/home.png)

*Homepage — hero and animated subject orbit.*

![Courses page with the subject accordion](screenshots/courses.png)

*Courses — five-subject accordion.*

![Events page with sample event cards](screenshots/events.png)

*Events — sample event cards.*

| ECHO helper | Homepage on mobile |
| :---: | :---: |
| <img src="screenshots/echo.png" alt="ECHO chat panel showing a sample courses answer" width="320"> | <img src="screenshots/home-mobile.png" alt="Let's Learn homepage on a mobile screen" width="250"> |

*ECHO with a sample conversation (left) and the homepage on a phone-sized screen (right).*

## Pages and features

- **Home (`index.html`)** — hero section with two calls to action, a subject orbit with five planets (Mathematics, Physics, Chemistry, Biology, Technology), featured course cards, upcoming event previews, and a group-leader marquee. Planet names stay upright and reveal on hover, keyboard focus or tap; touching a planet on a touch device reveals its name first and follows the link on the second tap.
- **Courses (`courses.html`)** — an accordion covering five subjects and 28 topics, four external learning resources, a five-question knowledge check with immediate feedback, progress, results and restart, and four study tips. Deep links such as `courses.html#biology` open and focus the matching subject panel.
- **Events (`events.html`)** — six sample event cards with dates, categories and summaries. Every card opens the same accessible details modal with overview, highlights, format and a link to registration. The page and modal both state that the line-up is illustrative.
- **Register (`register.html`)** — a sample registration form with personal details, learning interests, preferred learning method and difficulty level, plus optional notes. Validation covers required text, email format, grade, checkbox groups and radio groups, moves focus to the first invalid field, and shows a success message explaining that nothing was sent.

Shared across every page: responsive navbar, skip link, footer, DM Sans typography, Neobrutalist components and the ECHO helper.

## ECHO helper

ECHO is a **rule-based** educational helper, not a generative AI model. It reads only from local data in `js/chatbot-data.js` and answers questions about courses, resources, events, registration and common FAQs.

- Floating launcher and chat dialog on all four pages
- Suggested starter questions, follow-up options and a reset button
- Clear fallback for unclear or out-of-scope questions
- Keyboard support (Escape closes the panel and returns focus)
- Respects reduced-motion preferences
- Engine test page: [`tests/echo-engine.test.html`](tests/echo-engine.test.html) (121 test cases)

## Technologies

- **HTML5** — semantic pages with inline SVG icons and accessible labels
- **CSS3** — custom properties, Flexbox, Grid, `clamp()`, container queries, keyframes and reduced-motion rules (`css/custom.css`, `css/echo.css`)
- **Vanilla JavaScript** — strict-mode IIFEs with no framework or build step (`js/script.js`, `js/echo-engine.js`, `js/echo-ui.js`, `js/chatbot-data.js`)
- **Bootstrap 5.3.9** — stored locally in `bootstrap-5.3.9-dist/` (CSS and JS bundle)
- **Fonts and images** — DM Sans from Google Fonts, local SVG course artwork, and ECHO PNG mascots

## Project structure

```text
Let's Learn/
├── index.html
├── courses.html
├── events.html
├── register.html
├── css/
│   ├── custom.css
│   └── echo.css
├── js/
│   ├── script.js
│   ├── chatbot-data.js
│   ├── echo-engine.js
│   └── echo-ui.js
├── bootstrap-5.3.9-dist/      # local Bootstrap CSS and JS
├── images/                    # course SVGs and ECHO mascots
├── tests/
│   └── echo-engine.test.html
├── docs/
│   ├── Testing-Report-Draft.pdf
│   └── Reflection.pdf
├── screenshots/
│   ├── home.png
│   ├── courses.png
│   ├── events.png
│   ├── echo.png
│   └── home-mobile.png
└── README.md
```

## Run locally

There is no build step or dependency install.

1. Open `index.html` directly in a browser, **or** serve the folder with a simple local server:

   ```bash
   python3 -m http.server 8000
   ```

2. Visit <http://localhost:8000>.

DM Sans is loaded from Google Fonts, so an internet connection is needed for the exact typography; the rest of the site runs from local files.

## Testing

- Open [`tests/echo-engine.test.html`](tests/echo-engine.test.html) in a browser to run the ECHO engine tests.
- See the [Testing Report (Draft)](docs/Testing-Report-Draft.pdf) for responsive, functional, touch, reduced-motion and accessibility findings, along with the remaining manual checks.
