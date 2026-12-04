# Beyond Localhost

Beyond Localhost is a personal website documenting my homelab,
self-hosted applications, networking infrastructure, and experiences
learning about Linux and system administration.

Originally developed as a final project for CIS133DA at GateWay
Community College, this website brings together two of my interests:
web development and self-hosting.

## Project Information

- **Author:** James Franchino
- **Course:** CIS133DA - Web Development
- **Institution:** GateWay Community College
- **Semester:** Fall 2026
- **Assignment:** 4.1 - Personal Interest Website

## Project Links

- [Live Website](https://james-franchino.github.io/beyond-localhost/)
- [GitHub Repository](https://github.com/james-franchino/beyond-localhost)
- [Project Presentation](https://www.youtube.com/watch?v=T3r1Li_GeWw)

## Why I Chose This Topic

I've been interested in technology for as long as I can remember.
Some of my earliest memories involve learning about computers
with my grandfather on his Commodore 64.

My homelab has become one of my favorite ways to explore technology,
experiment with new software, and put what I'm learning in college
into practice.

What originally started in 2017 as a relatively simple media server
has grown into two physical servers running a collection of
self-hosted applications for media management, storage, networking,
monitoring, document management, and more.

When I was given the opportunity to build a website about something
I was personally interested in, my homelab seemed like a natural
choice.

Beyond Localhost gives me a place to document what I've built,
share what I've learned, and continue developing my skills in
both web development and information technology.

## Website Pages

| Page                            | Description                                                                        |
| ------------------------------- | ---------------------------------------------------------------------------------- |
| [Home](index.html)              | Introduction to Beyond Localhost and an overview of my homelab.                    |
| [Destiny](destiny.html)         | My Unraid storage and media server, including hardware, storage, and services.     |
| [Daedalus](daedalus.html)       | My Rocky Linux server, Docker environment, and experimentation platform.           |
| [Applications](containers.html) | An interactive catalog of 28 self-hosted applications and services.                |
| [Networking](network.html)      | DNS filtering, reverse proxies, private remote access, and network infrastructure. |
| [Monitoring](monitoring.html)   | System metrics, dashboards, uptime monitoring, and container logs.                 |
| [Gallery](gallery.html)         | A filterable screenshot gallery with an interactive lightbox.                      |
| [About](about.html)             | My background, education, interests, and the story behind this website.            |

## Features

- Eight fully developed pages with consistent navigation and styling.
- Responsive layouts for desktop, tablet, and mobile devices.
- Custom dark theme using CSS custom properties.
- Searchable application catalog with category and server filters.
- Dynamic application counts and filter reset functionality.
- Categorized screenshot gallery with an interactive lightbox.
- Keyboard navigation and accessible interactive components.
- Semantic HTML and descriptive alternative text.
- Locally hosted fonts, icons, screenshots, and diagrams.
- Progressive enhancement for core content and navigation.
- No front-end frameworks or external JavaScript dependencies.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- SVG
- Git
- GitHub
- GitHub Pages

## Project Structure

```text
beyond-localhost/
├── index.html
├── destiny.html
├── daedalus.html
├── containers.html
├── network.html
├── monitoring.html
├── gallery.html
├── about.html
├── style.css
├── script.js
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── images/
│       ├── diagrams/
│       ├── hardware/
│       ├── logos/
│       └── screenshots/
├── README.md
├── THIRD-PARTY-LICENSES.md
└── .gitignore
```

## Running Locally

Clone the repository:

```bash
git clone https://github.com/james-franchino/beyond-localhost.git
```

Open the project directory and launch `index.html` in a web browser,
or use a local development server.

The website does not require a build process, package manager,
database, or back-end server.

## Accessibility

Accessibility was an important consideration throughout the
development of this website.

The website incorporates semantic HTML, keyboard-accessible
navigation, visible focus indicators, a skip-to-content link,
descriptive image alternative text, accessible form controls,
and support for reduced-motion preferences.

Core website content remains available when JavaScript is disabled.

## Privacy and Security

The screenshots included in this website are taken from my
personal homelab.

Sensitive information, including private domain names, network
addresses, account identifiers, and hardware serial numbers,
has been redacted where appropriate.

This website documents my homelab but does not provide direct
access to its private infrastructure or self-hosted services.

## Lessons Learned

Developing Beyond Localhost provided an opportunity to apply
what I've learned throughout my web development course to a
larger, multipage project.

Some of the most valuable areas of learning included:

- Maintaining consistent styling across multiple pages.
- Creating reusable CSS components.
- Designing responsive layouts.
- Implementing interactive features with vanilla JavaScript.
- Considering accessibility throughout development.
- Using Git and GitHub to document incremental development.
- Organizing and maintaining a growing codebase.

One thing I would approach differently in a future project is
the organization of my CSS. As the website grew, maintaining
a single stylesheet became increasingly challenging.

Separating shared styles, reusable components, and page-specific
styles into individual files would make future development
and maintenance more manageable.

## Licenses and Acknowledgments

Third-party fonts, icons, application logos, and other resources
are documented in
[THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md).

Application names, logos, and trademarks belong to their
respective owners.

---

Built with HTML, CSS, and JavaScript.
