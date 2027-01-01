# Killamsetty Vaishnavi | Portfolio

My personal portfolio website. It covers my internship at the Smart City Research Center (IIIT Hyderabad), my projects, skills, certifications and education, and includes my resume to download.

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

**Live site:** https://my-portfolio-virid-one-2aeidoa55c.vercel.app

## Featured projects

| Project | What it does | Built with |
| --- | --- | --- |
| [PayProof AI](https://github.com/Vaishnavikillamsetty/payproof-ai) ([demo](https://payproof-frontend.vercel.app/)) | Payment risk analysis with rule checks, AI analysis and human review | FastAPI, React, TypeScript, PostgreSQL |
| [SmartGriev](https://github.com/Vaishnavikillamsetty/Smart-Student-Grievance-Redressal-System-SmartGriev-) ([demo](https://smart-student-grievance-redressal-s.vercel.app/)) | Student grievance tracking from HOD to Principal to domain admin | Node.js, Express, SQLite |
| [AI-Driven Resume Builder](https://github.com/Vaishnavikillamsetty/resume-builder) | Resume creation, preview and job description matching | Django, JavaScript, SQLite |
| [AI-Powered Mock Interview Platform](https://github.com/Vaishnavikillamsetty/AI-Powered-Mock-Interview-Platform) | Interview questions and feedback from AI | Google Apps Script, Gemini API, Tailwind CSS |

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS v4
- HTML canvas and SVG for the animations, Matter.js for the falling skills
- Lucide icons, Bricolage Grotesque and Figtree fonts
- Deployed on Vercel

## Run it locally

You need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
git clone https://github.com/Vaishnavikillamsetty/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```

Other commands:

```bash
npm run build    # type-check and build for production
npm run preview  # preview the production build
npm run lint     # check the code
```

## Where to edit

- `src/data.ts`: projects, skills, certifications and links. A project with a `demo` link appears under "Projects you can open". Optional `steps`, `results` and `limits` fill out its case study.
- `src/LedSign.tsx`: the LED matrix board, drawn on a canvas. It lights the name at the top and the message board in "Experience".
- `src/Scenes.tsx`: the moving drawing for each project, matched by project `id`.
- `src/SkillBin.tsx`: the skills that fall and can be thrown (Matter.js).
- `src/motion.tsx`: scroll effects. All motion stops when a visitor turns on "reduce motion".
- `src/App.tsx`: page layout, About, Experience and Education.
- `public/resume.pdf`: the resume that visitors download.

## Contact

- Email: killamsettyvaishnavi@gmail.com
- LinkedIn: [vaishnavi-killamsetty](https://www.linkedin.com/in/vaishnavi-killamsetty-bb0517314)
- GitHub: [Vaishnavikillamsetty](https://github.com/Vaishnavikillamsetty)
