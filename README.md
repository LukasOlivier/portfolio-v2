# Lukas Olivier – Portfolio

## Overview

This repository contains the source code for my personal portfolio website. The website highlights my projects, technical skills, and professional background, using modern web technologies to deliver a responsive, accessible, and user-friendly experience.

## Tech Stack

- **Framework**: Nuxt 4
- **Frontend**: Vue.js, TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel
- **Package Manager**: pnpm (recommended)

## Features

- Fully responsive design for desktop, tablet, and mobile
- Project showcase with descriptions, tech stack, and external links
- Skills section highlighting key technologies and tools
- About Me section with professional and personal background
- Light/dark theme toggle based on user preference

## Quality & Compliance

This portfolio is built with a strong focus on performance, security, and web standards. Based on recent validation and audit checks:

- [Google PageSpeed Insights](https://pagespeed.web.dev/analysis/https-www-lukasolivier-be/l7s91xfdu8?form_factor=desktop): 100/100 across all categories
- A+ rating on [www.ssllabs.com](https://www.ssllabs.com/ssltest/analyze.html?d=www.lukasolivier.be)
- Security Headers: A+ score on [https://securityheaders.com/](https://securityheaders.com/?q=https%3A%2F%2Fwww.lukasolivier.be&followRedirects=on)

## Prerequisites

- Node.js 20+
- pnpm (recommended) or any other package manager like npm or yarn

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/LukasOlivier/portfolio-v2
cd portfolio-v2
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start the development server

```bash
pnpm dev
```

Visit `http://localhost:3000` in your browser.

### Playwright smoke tests

Install the Playwright browser once, then run the quick end-to-end checks:

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

### Production build

To build the site for production:

```bash
pnpm run build && pnpm run preview
```

## Deployment

The site is deployed using **Vercel** for seamless edge deployment and optimal performance.

🌐 Live site: [lukasolivier.be](https://www.lukasolivier.be)

## License

This project is licensed under the [MIT License](LICENSE).

## Contact

Feel free to reach out with questions, opportunities, or collaboration ideas:

- 📧 Email: [mail@lukasolivier.be](mailto:mail@lukasolivier.be)
- 💼 LinkedIn: [linkedin.com/in/lukas-olivier](https://www.linkedin.com/in/lukas-olivier)
- 🐙 GitHub: [github.com/LukasOlivier](https://github.com/LukasOlivier)
