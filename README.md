# MentorBridge

**Learn from Experience. Grow with Guidance.**

MentorBridge is a website concept that helps international students in the UK find volunteer mentors who can offer guidance on studying, careers and settling into life in a new country. The idea is to make it easier for students to learn from people who have been through similar experiences, without having to pay for mentorship.

This project is a front-end prototype for **COM109 Client-Side Development, Coursework 2**. It demonstrates how a mentoring platform could work using client-side web technologies. The mentor profiles, student stories, statistics and application responses are demonstration content, not a live mentoring service.

**Repository:** [github.com/gautamshah9812-gif/mentorbridge](https://github.com/gautamshah9812-gif/mentorbridge)

## Getting started

Clone the repository and open the project folder:

```bash
git clone https://github.com/gautamshah9812-gif/mentorbridge.git
cd mentorbridge
```

Open `index.html` in a modern web browser to explore the website. For more consistent browser storage behaviour across pages, run a local HTTP server from the project root using Python 3:

```bash
python3 -m http.server 8000
```

On Windows, `py -m http.server 8000` can also be used if the Python launcher is installed. Visit [http://localhost:8000](http://localhost:8000) and press `Ctrl+C` in the terminal when finished.

No npm installation, database, API key or backend server is required. jQuery, fonts and images are included locally. An internet connection is needed to clone the repository and visit external resources such as GOV.UK, but not to run the local website.

## Website pages

| Page | What it does |
| --- | --- |
| `index.html` | Introduces MentorBridge, explains its purpose and displays featured mentors. |
| `mentors.html` | Allows students to browse, search and filter sample mentors, explore flip cards and profiles, save mentors and revisit recently viewed profiles. |
| `how-it-works.html` | Explains the mentoring process through an interactive bridge, animated statistics, FAQs and a student stories carousel. |
| `request.html` | Allows students to complete a mentorship request and view their locally saved requests and simulated statuses. |
| `become-mentor.html` | Allows prospective volunteers to complete an application and view their locally saved applications and simulated statuses. |

## Technologies used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure, semantic content, navigation and forms. |
| CSS3 | Shared design, responsive layouts, animations, light and dark themes and accessibility styles. |
| JavaScript | Page interactions, filtering, form validation, rendering and browser storage. |
| jQuery 3.7.1 | DOM manipulation, event handling and interactive effects. |
| Web Storage API | Saving preferences, mentor selections and demonstration form submissions. |
| SVG and Plus Jakarta Sans | Local illustrations, icons and typography. |
| Figma | Design prototyping. |
| Git and GitHub | Version control, feature integration, pull requests and reviews. |

## Project structure

```text
mentorbridge/
├── index.html
├── mentors.html
├── how-it-works.html
├── request.html
├── become-mentor.html
├── css/
│   ├── style.css
│   ├── home.css
│   ├── mentors.css
│   ├── how-it-works.css
│   ├── forms.css
│   └── accessibility.css
├── js/
│   ├── data/
│   │   ├── icons.js
│   │   └── mentors.js
│   ├── main.js
│   ├── theme.js
│   ├── home.js
│   ├── mentor-cards.js
│   ├── mentors.js
│   ├── how-it-works.js
│   ├── storage.js
│   ├── validation.js
│   ├── status-cards.js
│   ├── request.js
│   └── become-mentor.js
├── images/
│   └── mentors/
├── fonts/
├── lib/
├── .gitignore
└── README.md
```

The shared styles in `css/style.css` keep the pages visually consistent. Page-specific styles are separated from the global stylesheet, and `accessibility.css` loads last so its rules can apply across the website.

The JavaScript is also organised into shared and page-specific files. Mentor data and icons are kept in `js/data/`, while the storage, validation, mentor card and status card scripts provide reusable functionality. The `images/`, `fonts/` and `lib/` folders contain the local visual assets, typeface and jQuery library respectively.

## Accessibility and responsive design

MentorBridge includes features intended to make the website easier to use on different screens and with different interaction preferences:

- Light and dark mode with the selected theme saved between visits.
- Skip links, visible keyboard focus and labelled controls.
- Form errors displayed next to the relevant fields, with a linked error summary.
- Status messages intended for screen readers.
- Reduced animation when the operating system or browser requests reduced motion.
- Responsive layouts for desktop and mobile screens.

These features support accessibility but do not constitute a formal accessibility certification.

## Browser storage and privacy

The prototype does not send form submissions to a backend. The following keys are used to keep demonstration data in the browser:

| Key | Storage | What it holds |
| --- | --- | --- |
| `mb_requests` | `localStorage` | Mentorship requests and their statuses. |
| `mb_applications` | `localStorage` | Volunteer mentor applications and their statuses. |
| `mb_saved_mentors` | `localStorage` | IDs of saved mentors. |
| `mb_theme` | `localStorage` | Light or dark mode preference. |
| `mb_recent` | `sessionStorage` | IDs of the last three mentors viewed. |

Local storage normally persists after refreshing or closing the browser. Session storage is scoped to the browsing session. Data is not synchronised between users, browsers or devices. Clearing the website's storage resets the saved demonstration information.

Use fictional information when testing the forms. Browser storage is not a secure substitute for a production database.

## Team and repository contributions

The repository was assembled through a Git and GitHub collaboration exercise using an existing MentorBridge implementation. The following table records the feature integration responsibilities and the contributions associated with each GitHub account. These are repository integration contributions, not a claim that each account independently authored the original implementation.

| Member / GitHub account | Integration responsibilities | Non-merge commits at integration milestone |
| --- | --- | ---: |
| [Gautam Sah](https://github.com/gautamshah9812-gif) | Repository setup, global CSS, shared assets and dependencies, homepage, mentor dataset and reusable cards, mentor discovery page, search and filtering. | 9 |
| [Raj Kumar Sah](https://github.com/rajkrsah1019-png) | Shared navigation and icons, persistent theme switching, accessibility styles and the interactive How It Works page. | 6 |
| [Kaale999](https://github.com/Kaale999) | Browser storage and form validation utilities, shared form styles, mentorship requests, status cards and volunteer mentor applications. | 8 |
| **Total** | | **23** |


## Current limitations and future improvements

MentorBridge is a client-side demonstration, so it does not currently have user authentication, a server-side database, real mentor verification, live matching, messaging or actual application processing. Mentor profiles and responses are samples. The website cannot connect a student to a real mentor or guarantee the accuracy of any guidance.

A future version could introduce secure user accounts, a database, mentor verification, genuine request handling, messaging and broader accessibility and cross-browser testing. These are possible extensions, not features of the current prototype.

