# BU Hub

A lightweight, customizable web dashboard designed to centralize Boston University academic resources, productivity tools, and frequently used applications in one place.

## Live Website

**[Launch BU Hub](https://evanchunbu.github.io/bu-hub/)**

## Features

- **Centralized Dashboard** — Access academic resources and productivity tools from a single interface.
- **Custom Shortcuts** — Add, edit, and delete buttons with personalized names and URLs.
- **Automatic Website Icons** — Automatically retrieve favicons for website shortcuts.
- **Application Integration** — Launch supported desktop applications, such as Visual Studio Code.
- **Persistent Customization** — Save individual preferences using browser LocalStorage.
- **Import and Export** — Transfer dashboard configurations between devices using JSON files.
- **Responsive Design** — Supports desktop and mobile browsers.
- **Minimalist Interface** — Clean, dark-themed design with subtle borders.
- **Free Hosting** — Hosted through GitHub Pages without requiring a dedicated server.

## Default Resources

| Resource | Purpose |
|---|---|
| Blackboard | Course materials and announcements |
| MyBU | Student portal |
| Gradescope | Assignment submissions and grades |
| Piazza | Course discussions |
| GitHub | Version control and software development |
| Anytime Korean | Korean language learning |
| Pearson | Online coursework |
| Dining Plan | BU dining resources |
| ChatGPT | AI assistance |
| VS Code | Software development |

## Technology Stack

- React
- TypeScript
- Vite
- CSS
- Browser LocalStorage
- GitHub Pages

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/EvanChunBU/bu-hub.git
cd bu-hub
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Project Structure

```text
bu-hub/
├── src/
│   ├── App.tsx
│   ├── App.css
│   ├── Shortcut.tsx
│   ├── shortcutData.ts
│   ├── index.css
│   └── main.tsx
├── public/
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## Deployment

BU Hub is deployed through GitHub Pages.

To build the project:

```bash
npm run build
```

To publish the latest version:

```bash
npm run deploy
```

## Privacy and Security

BU Hub operates entirely on the client side and does not require a backend, database, or user account.

- Custom shortcut configurations are stored locally in the user's browser.
- No university login credentials are collected by BU Hub.
- Authentication is handled by the respective external websites.
- Website icons are retrieved through an external favicon service.
- Custom configurations do not automatically synchronize across devices.

## Roadmap

- [x] Centralized resource dashboard
- [x] Automatic website icons
- [x] Custom shortcut creation
- [x] Shortcut editing and deletion
- [x] Persistent browser storage
- [x] Configuration import and export
- [x] Desktop application integration
- [ ] Shortcut categories
- [ ] Drag-and-drop rearrangement
- [ ] Custom website icons
- [ ] Adjustable dashboard layout
- [ ] Customizable themes
- [ ] Search functionality
- [ ] Automated deployment with GitHub Actions

## Disclaimer

BU Hub is an independent student-developed project and is not officially affiliated with, endorsed by, or maintained by Boston University.

## Author

**Evan Chun**

Computer Science and Mathematics — Boston University

[GitHub](https://github.com/EvanChunBU) | [LinkedIn](https://www.linkedin.com/in/evan-chun-a688a23aa/)
