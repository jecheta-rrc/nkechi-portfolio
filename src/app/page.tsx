import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="relative min-h-screen text-white grain">
      {/* Premium background */}
      <div className="spotlight" />

      {/* Content layer */}
      <div className="relative z-10">
        <Navbar />

        {/* HERO */}
        <Hero />
        <section id="experience" className="scroll-mt-28 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold tracking-tight">Professional Experience</h2>
            <div className="mt-4 mb-8 h-1 w-16 rounded-full bg-yellow-400" />
            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-neutral-800 p-6">
                <p className="text-sm text-yellow-300">Technology product engineering</p>
                <h3 className="mt-2 text-2xl font-semibold">Software Developer</h3>
                <p className="mt-1 text-neutral-300">WORKTHICS LLC</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-neutral-400">
                  <li>Translate business requirements into technical specifications and application features.</li>
                  <li>Contribute to application architecture, backend services, business logic and integrations.</li>
                  <li>Refine AI-powered assessment workflows and collaborate on payment integration, testing and release preparation.</li>
                  <li>Investigate defects and document technical requirements.</li>
                </ul>
              </article>
              <article className="rounded-2xl border border-neutral-800 p-6">
                <p className="text-sm text-yellow-300">May – August 2026</p>
                <h3 className="mt-2 text-2xl font-semibold">Software Developer — Industry Project</h3>
                <p className="mt-1 text-neutral-300">MANFF · RRC Polytechnic · Winnipeg</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-neutral-400">
                  <li>Developed full-stack emergency management features with Next.js, TypeScript and PostgreSQL.</li>
                  <li>Integrated Novu notifications, interactive geolocation markers and document upload workflows.</li>
                  <li>Resolved defects, refactored components and authored developer documentation.</li>
                  <li>Facilitated Agile meetings and presented workflows directly to the client.</li>
                </ul>
              </article>
            </div>
            <h3 className="mt-8 text-xl font-semibold">Additional Professional Experience</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                ["Business Operations & Management", "Chevajo Nig Ltd", "Aug 2021 – Jan 2024"],
                ["Creative Director", "Acetop Events", "Aug 2019 – Mar 2024"],
                ["Administrative Support", "Petroleum Technology Development Fund (PTDF)", "2018 – 2020"]
              ].map(([role, company, dates]) => (
                <article key={company} className="rounded-2xl border border-neutral-800 p-6">
                  <p className="text-sm font-medium text-yellow-300">{dates}</p>
                  <h4 className="mt-2 text-lg font-semibold text-white">{role}</h4>
                  <p className="mt-2 text-neutral-400">{company}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-28 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Technical Expertise</h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-yellow-400" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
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
    "AWS Cloud",
    "Lambda, API Gateway, S3, EC2, DynamoDB, AWS SAM, serverless architecture, API authorizers"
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
].map(([title, skills]) => (
                <div key={title} className="rounded-2xl border border-neutral-800 p-5">
                  <h3 className="font-semibold text-yellow-300">{title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">{skills.split(", ").map((skill) => <li key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-neutral-300">{skill}</li>)}</ul>
                </div>
              ))}
            </div>
            <h3 className="mt-10 text-xl font-semibold">Additional Technical Capabilities</h3>
            <p className="mt-2 text-sm text-neutral-400">Additional technologies and engineering practices across professional development and technical experience.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Cloud Platforms", "Microsoft Azure, Google Cloud Platform"],
                ["Distributed Architecture", "Microservices, distributed systems, event-driven architecture, idempotent processing"],
                ["Reliability & Operations", "Application monitoring, observability, production incident management, on-call support, SLAs, data reconciliation"],
                ["Product Engineering", "Requirements analysis, technical specifications, stakeholder collaboration"]
              ].map(([title, skills]) => (
                <div key={title} className="rounded-2xl border border-neutral-800 p-5">
                  <h4 className="font-semibold text-yellow-300">{title}</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">{skills.split(", ").map((skill) => <li key={skill} className="rounded-full border border-white/10 px-3 py-1 text-sm text-neutral-300">{skill}</li>)}</ul>
                </div>
              ))}
            </div>
            <a href="#projects" className="mt-8 inline-block text-yellow-300 hover:underline">Explore engineering projects</a>
          </div>
        </section>
        {/* PROJECTS */}
        <Projects />

        {/* CERTIFICATIONS */}
        <section id="certifications" className="py-24 px-6">
          <div className="mx-auto w-full max-w-5xl">
           <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Awards &amp; Professional Development
               <div className="w-16 h-1 bg-yellow-400 mt-4 mb-10 rounded-full" />
            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              <div className="p-6 rounded-2xl border border-neutral-800 hover:border-yellow-500 transition md:col-span-2">
                <h3 className="text-xl font-semibold mb-2">Canada Life Award · RRC Polytech · June 2026</h3>
                  <p className="text-neutral-400 text-lg leading-relaxed max-w-3xl">
                    Received the Canada Life Award at RRC Polytech’s Applied Computer Education Awards in June 2026.
                  </p>
              </div>

              <div className="p-6 rounded-2xl border border-neutral-800 hover:border-yellow-400 transition">
                <h3 className="text-xl font-semibold mb-2">AWS Academy Cloud Foundations</h3>
                <p className="text-neutral-400 text-lg leading-relaxed max-w-3xl">
                    Completed foundational cloud training covering AWS core services,
                    security, architecture, and deployment principles.
                  </p>
              </div>

              <div className="p-6 rounded-2xl border border-neutral-800 hover:border-yellow-500 transition">
                  <h3 className="text-xl font-semibold mb-2">Introduction to MongoDB </h3>
                  <p className="text-neutral-400 text-lg leading-relaxed max-w-3xl">
                    Gained practical knowledge of NoSQL data modeling, CRUD operations,
                    indexing, and performance optimization.
                  </p>
              </div>

              <div className="p-6 rounded-2xl border border-neutral-800 hover:border-yellow-500 transition">
                <h3 className="text-xl font-semibold mb-2">RRC Polytech Summer Bootcamp · 2026</h3>
                <p className="text-neutral-400 text-lg leading-relaxed max-w-3xl">
                  Built and tested AI agent workflows with n8n, explored machine learning in Google Colab,
                  and worked with Microsoft Fabric, PySpark, and Power BI for data analysis and reporting.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-neutral-800 hover:border-yellow-500 transition">
                <h3 className="text-xl font-semibold mb-2">WIPO Summer School on Intellectual Property</h3>
                <p className="text-neutral-400 text-lg leading-relaxed max-w-3xl">
                  Completed international program focused on intellectual property,
                  innovation, and global technology governance.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="pt-24 pb-12 px-6">
          <div className="mx-auto w-full max-w-5xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">About</h2>
            <div className="w-16 h-1 bg-yellow-400 mt-4 mb-10 rounded-full" />

            <p className="text-neutral-400 text-lg leading-relaxed max-w-3xl">
              I develop full-stack software, integrate APIs and databases, troubleshoot application issues, and translate requirements into practical features. On the MANFF industry project, I contributed across the application, facilitated team meetings, documented developer workflows and demonstrated features directly to the client. I earned my Application Development and Delivery diploma at RRC Polytech in 2026 with a GPA of 4.13 out of 4.5. I’m open to relocation.
            </p>

            <p className="mt-4 text-neutral-400 text-lg leading-relaxed max-w-3xl">
              I also work on data, AI, and automation projects. I evaluated a pump
              leakage classifier for Pumpwatch, compared demand forecasts in
              ShelfSignal, and built AI agent workflows with n8n during RRC
              Polytech’s summer bootcamp.
            </p>
          </div>
        </section>

        <section id="community" className="pt-12 pb-24 px-6">
          <div className="mx-auto w-full max-w-5xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Community Involvement
            </h2>
            <div className="w-16 h-1 bg-yellow-400 mt-4 mb-10 rounded-full" />
            <div className="p-6 rounded-2xl border border-neutral-800">
              <h3 className="text-xl font-semibold">Harvest Manitoba</h3>
              <p className="mt-2 text-neutral-400">Volunteer</p>
            </div>
            <div className="mt-4 p-6 rounded-2xl border border-neutral-800">
              <h3 className="text-xl font-semibold">DevFest Winnipeg · 2026</h3>
              <p className="mt-2 text-neutral-400">Event volunteer and developer community participant</p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-28 py-32 px-6">
          <div className="mx-auto w-full max-w-5xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Contact</h2>
            <div className="w-16 h-1 bg-yellow-400 mt-4 mb-10 rounded-full" />

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl">
              <p className="text-neutral-300 text-lg leading-relaxed">
                I’m open to software development roles and project collaborations.
                Get in touch by email or LinkedIn.
              </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
                href="mailto:nkechiecheta06@gmail.com"
                className="px-6 py-3 rounded-full bg-yellow-400 text-black font-medium hover:bg-yellow-300 transition"
          >
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/nkechiecheta/"
            target="_blank"
            className="px-6 py-3 rounded-full border border-white/15 text-white hover:bg-white/5 transition"
         >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  </section>

        {/* FOOTER */}
        <footer className="py-10 text-center text-sm text-neutral-500 border-t border-neutral-800">
          © {new Date().getFullYear()} Nkechi Echeta. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
