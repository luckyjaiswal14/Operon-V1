# Operon

AI-powered business operations and decision intelligence for small subscription businesses, turning business data into evidence-backed recommendations and approved follow-up tasks.

## Project scope

The planned 10-week MVP focuses on customer renewal and overdue invoice workflows with synthetic data. It will provide:

- Secure authentication and role-based access for managers and account owners
- CSV import and a KPI dashboard for customer, subscription and invoice data
- An AI analyst for natural-language questions grounded in validated metrics
- Prioritised recommendations with human approval
- Internal task execution and an audit trail with outcome tracking

External emails, payment execution and autonomous actions are outside the MVP scope.

## Proposed tech stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js, TypeScript |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| AI | Approved Gemini API |
| Deployment | Vercel (frontend), Render (backend) |

## Repository structure

```text
operon/
├── frontend/    # Next.js App Router frontend
├── backend/     # Planned FastAPI service
├── .gitignore
└── README.md
```

## Week 2 frontend skeleton

Run locally:

```bash
cd frontend
npm ci
npm run dev
```

Visit http://localhost:3000. Routes: `/`, `/dashboard`, `/analyst`, `/login`. Four reusable components are in `frontend/components/`. The app uses illustrative data only; authentication, back end and AI integration are planned for later weeks.

Run `npm run lint` and `npm run build` to validate the frontend.

[Week 2 Figma wireframes](https://www.figma.com/design/983375Iv2exG7MxykESFzm).

No credentials or real customer data are included.

