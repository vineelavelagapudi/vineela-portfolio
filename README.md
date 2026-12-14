# Vineela Velagapudi — Senior Data Analyst Portfolio

My portfolio site, with case studies from my work and Nex, an AI guide that answers questions about them.

**Live:** https://vineela-portfolio.onrender.com

## About me

I'm a Senior Data Analyst in Hyderabad with 9 years of experience in Power BI, DAX, SQL, Microsoft Fabric and Generative AI, backed by a Big Data engineering foundation (Spark, Kafka, Azure Data Factory).

## Case studies

- **SAP Sales Analytics with a Fabric Data Agent**: a proof of concept for natural-language questions over SAP sales data.
- **Cross-Departmental Intelligence Suite**: one KPI engine for Sales, HR, Infra and Admin with automated reporting.
- **Government Data Intelligence**: analytics-ready data and a natural-language-to-SQL agent.
- **Build Connect**: my contributions to an AI construction takeoff tool.

## Features

- Case study pages under `/work`
- Nex, an AI guide that looks up the site's own content to answer
- Contact form with email delivery
- Resume download
- Light and dark themes, responsive layout

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Zod, Resend, and Google Gemini through its OpenAI-compatible API. Hosted on Render.

## Run locally

Requires Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Environment variables

Create `.env.local` in the project root. Never commit it.

```dotenv
LLM_API_KEY=your-gemini-key
LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
AI_MODEL=gemini-3.5-flash-lite

RESEND_API_KEY=your-resend-key
CONTACT_EMAIL_FROM="Portfolio <onboarding@resend.dev>"
CONTACT_EMAIL_TO=you@example.com
```

The site loads without these, but chat and the contact form need them.

## Where the content lives

| File | Contains |
|---|---|
| `src/data/portfolio.ts` | Profile, experience, projects, skills and links |
| `src/data/case-studies.ts` | Case studies |
| `src/data/metrics.ts` | Figures Nex can quote |
| `src/lib/ai-config.ts` | Nex's instructions |

## Project Structure
```text
vineela-portfolio/
├── src/
│   ├── app/                  # Pages and backend routes
│   │   ├── page.tsx          # Home page
│   │   ├── layout.tsx        # Shared page wrapper
│   │   ├── work/             # Case study list and [slug] pages
│   │   └── api/
│   │       ├── chat/         # Nex backend
│   │       └── contact/      # Contact form backend
│   ├── components/           # UI pieces
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── NexChat.tsx
│   │   └── ui/               # Basic reusable controls
│   ├── data/                 # Your content
│   │   ├── portfolio.ts
│   │   ├── case-studies.ts
│   │   └── metrics.ts
│   ├── lib/                  # Chat logic, AI tools, rate limits
│   ├── hooks/                # Reusable React behaviour
│   └── assets/               # Logo and contact card
├── public/                   # Resume, favicon, llms.txt
├── package.json              # Dependencies and scripts
├── next.config.ts            # Next.js settings
├── tsconfig.json             # TypeScript settings
├── .env.local                # Your keys, on your laptop only
├── README.md
└── LICENSE
```

## Contact

- Email: vineelavelagapudi33@gmail.com
- LinkedIn: https://www.linkedin.com/in/naga-sai-vineela-velagapudi
- GitHub: https://github.com/vineelavelagapudi

## Credits and license

See `LICENSE`.
