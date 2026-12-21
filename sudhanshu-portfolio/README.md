# Sudhanshu Singh’s portfolio

A personal portfolio for a Python backend developer working in fintech. It helps recruiters and engineering teams review professional projects, understand Sudhanshu’s contributions, download his résumé, and contact him.

## Run locally

From this directory, install dependencies and start Vite:

```bash
npm install
npm run dev
```

The development server uses port 3000. Use the URL printed by Vite if that port is already occupied. The configured Cloudflare preview hostname is allowed in `vite.config.js`; a tunnel must be running separately for that URL to work.

```bash
npm run build
npm run serve
```

The build writes static assets to `dist/`. It targets the domain root by default. For hosting under `/portfolio/`, build with `npm run build -- --base=/portfolio/` before deploying. The résumé URL follows the configured base path.

## What the site includes

- A clear introduction, résumé download, and direct email, GitHub, and LinkedIn links.
- Six professional project summaries with filters and accessible detail dialogs covering the problem, personal contribution, result, and technology stack.
- Work experience, core technical skills, education, and certifications.
- A dedicated project-practice section explaining React API integration, responsive interfaces, and UI testing, with an example React → Flask → Database enquiry flow.
- An interactive example of a KYC workflow, ambient backgrounds, and pointer/touch feedback.
- Responsive navigation, keyboard support, and a persistent animation toggle that respects reduced-motion preferences.

Company platform links are external sites and may require accounts. They are not public source-code repositories or guaranteed public demos. The KYC diagram is a simplified illustration, not live system monitoring.

## Maintain content

- `src/data/profile.js`: contact information and résumé path.
- `public/Sudhanshu_Singh_Resume.pdf`: downloadable résumé. Rebuild after replacing it.
- `src/data/projects.js`: project descriptions, contributions, results, and external links.
- `src/data/experience.js` and `src/data/skills.js`: professional experience and core skills.
- `src/components/ProjectPractice.jsx`: additional project practice and the example enquiry workflow.
- `src/components/Credentials.jsx`: education and certifications.
- `src/components/Hero.jsx` and `index.html`: introduction, highlights, and search/share descriptions.

Keep dates and metrics aligned with the résumé. Describe personal contributions separately from platform capabilities, and distinguish additional project practice from professional expertise.

Built with React, Vite, React Icons, CSS, and Tailwind CSS.

## Contact

- Email: [sudhanshusingh993614@gmail.com](mailto:sudhanshusingh993614@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/sudhanshu-singh-621130226/)
- [GitHub](https://github.com/SUDHANSHUSINGH4732)
