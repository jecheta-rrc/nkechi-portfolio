"use client";

import { useState } from "react";

const expertise = [
  [
    "Programming Languages",
    "TypeScript, JavaScript, Python, SQL, T-SQL, HTML5, CSS3"
  ],
  [
    "Frontend Engineering",
    "React, Next.js, Vite, Tailwind CSS, DaisyUI, Material UI, responsive design"
  ],
  [
    "Backend & APIs",
    "Node.js, Express, REST APIs, CRUD, Joi, node-cron, middleware, centralized error handling"
  ],
  [
    "Databases & Data Modelling",
    "PostgreSQL, MySQL, MongoDB, DynamoDB, Firebase, Firestore, Supabase, Prisma ORM"
  ],
  [
    "Identity & Access",
    "Firebase Authentication, Firebase Admin SDK, Clerk, JWT, role-based access control, protected routes"
  ],
  [
    "Cloud Platforms",
    "AWS, Lambda, API Gateway, S3, EC2, DynamoDB, AWS SAM, Microsoft Azure, Google Cloud Platform, serverless architecture, API authorizers"
  ],
  [
    "Distributed Architecture",
    "Microservices, distributed systems, event-driven architecture, idempotent processing, RabbitMQ, Redis"
  ],
  [
    "Reliability & Operations",
    "Application monitoring, observability, Prometheus, Grafana, production incident management, on-call support, SLAs, data reconciliation"
  ],
  [
    "Product Engineering",
    "Requirements analysis, technical specifications, stakeholder collaboration"
  ],
  [
    "DevOps & Delivery",
    "Docker, Kubernetes, GitHub Actions, CI/CD, Vercel, Git, infrastructure automation"
  ],
  [
    "Software Testing",
    "Jest, Supertest, Postman, automated API testing, integration testing, debugging, Arrange-Act-Assert"
  ],
  [
    "Application Security",
    "OWASP ZAP, OWASP Dependency-Check, Bandit, AppScan CodeSweep, Super Linter, vulnerability assessment"
  ],
  [
    "AI & Automation",
    "OpenAI, n8n, generative AI, LLM workflows, AI agents, chatbots, document summarization"
  ],
  [
    "Machine Learning",
    "scikit-learn, logistic regression, linear regression, moving averages, classification, forecasting, model evaluation"
  ],
  [
    "Data Engineering & Analytics",
    "Microsoft Fabric, OneLake, Data Factory, Lakehouse, Fabric Warehouse, PySpark, Power BI, Power Query, DAX"
  ],
  [
    "Data Science Tools",
    "Google Colab, Orange Data Mining, CSV processing, data validation"
  ],
  [
    "Desktop Development",
    "PySide6, PyInstaller, Inno Setup"
  ],
  [
    "Software Design",
    "Object-oriented programming, Observer pattern, Strategy pattern, modular architecture, serverless systems"
  ],
  [
    "Systems & Infrastructure",
    "Linux, Ubuntu, Windows, Nextcloud AIO, BorgBackup, S3 external storage, networking fundamentals"
  ],
  [
    "Third-Party Integrations",
    "Novu, Stripe, PayPal, Paystack, geolocation workflows"
  ],
  [
    "Technical Documentation",
    "Swagger, OpenAPI, TSDoc, Sphinx, developer setup guides, technical specifications"
  ],
  [
    "Engineering Collaboration",
    "GitHub, Jira, Confluence, Agile, Scrum, SDLC, code reviews, sprint planning, retrospectives"
  ],
  [
    "Development Tools",
    "Visual Studio Code, Git, GitHub, Postman"
  ]
];

export default function TechnicalExpertise() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const term = query.trim().toLowerCase();
  const visible = expertise.filter(([title, skills]) =>
    (!category || title === category) &&
    (title + " " + skills).toLowerCase().includes(term)
  );

  return (
    <section id="skills" className="scroll-mt-28 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Technical Expertise</h2>
        <div className="mt-4 h-1 w-16 rounded-full bg-yellow-400" />
        <p className="mt-4 text-neutral-300">Explore my engineering skills by technology or discipline.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-neutral-300">
            Search technologies
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. TypeScript, AWS, PostgreSQL" className="rounded-xl border border-neutral-700 bg-neutral-950 p-3 text-white focus-visible:outline-2 focus-visible:outline-yellow-300" />
          </label>
          <label className="grid gap-2 text-sm text-neutral-300">
            Engineering discipline
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-neutral-700 bg-neutral-950 p-3 text-white focus-visible:outline-2 focus-visible:outline-yellow-300">
              <option value="">All disciplines</option>
              {expertise.map(([title]) => <option key={title} value={title}>{title}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm text-neutral-400">{visible.length} of {expertise.length} disciplines</p>
          <button type="button" onClick={() => { setQuery(""); setCategory(""); }} className="rounded-lg px-3 py-2 text-sm text-yellow-300 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-yellow-300">Clear filters</button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(([title, skills]) => (
            <article key={title} className="rounded-2xl border border-neutral-800 p-5 transition-colors hover:border-yellow-300/40">
              <h3 className="font-semibold text-yellow-300">{title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills.split(", ").map((skill) => <li key={skill} className={term && skill.toLowerCase().includes(term) ? "rounded-full border border-yellow-300/50 bg-yellow-300/10 px-3 py-1 text-sm text-yellow-100" : "rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-neutral-300"}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
        {visible.length === 0 && <p className="mt-4 text-neutral-300">No matching disciplines. Try another search or clear the filters.</p>}
        <a href="#projects" className="mt-8 inline-block text-yellow-300 hover:underline">Explore engineering projects</a>
      </div>
    </section>
  );
}
