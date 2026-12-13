import GitHubShowcase from "@/components/GitHubShowcase";
import EngineeringPlayground from "@/components/EngineeringPlayground";
import TechnicalExpertise from "@/components/TechnicalExpertise";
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
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[1000] focus:rounded-lg focus:bg-yellow-400 focus:p-3 focus:text-black">Skip to main content</a>
        <Navbar />
        <div id="main-content" tabIndex={-1} />

        {/* HERO */}
        <Hero />
        <section id="experience" className="scroll-mt-28 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold tracking-tight">Professional Experience</h2>
            <div className="mt-4 mb-8 h-1 w-16 rounded-full bg-yellow-400" />
            <div className="relative space-y-5 border-l border-yellow-300/30 pl-5 sm:pl-8">
              <article className="relative rounded-2xl border border-neutral-800 p-6 before:absolute before:-left-[27px] before:top-8 before:size-3 before:rounded-full before:bg-yellow-400 sm:before:-left-[39px]">
                <p className="text-sm text-yellow-300">Technology product engineering</p>
                <h3 className="mt-2 text-2xl font-semibold">Software Developer</h3>
                <p className="mt-1 text-neutral-300">WORKTHICS LLC</p>
                <details className="mt-4 rounded-xl border border-white/10 p-3" open>
                  <summary className="cursor-pointer font-medium text-yellow-300">Engineering contributions</summary>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-300">
                  <li>Translate business requirements into technical specifications and application features.</li>
                  <li>Contribute to application architecture, backend services, business logic and integrations.</li>
                  <li>Refine AI-powered assessment workflows and collaborate on payment integration, testing and release preparation.</li>
                  <li>Investigate defects and document technical requirements.</li>
                </ul>
                </details>
              </article>
              <article className="relative rounded-2xl border border-neutral-800 p-6 before:absolute before:-left-[27px] before:top-8 before:size-3 before:rounded-full before:bg-yellow-400 sm:before:-left-[39px]">
                <p className="text-sm text-yellow-300">May – August 2026</p>
                <h3 className="mt-2 text-2xl font-semibold">Software Developer — Industry Project</h3>
                <p className="mt-1 text-neutral-300">MANFF · RRC Polytechnic · Winnipeg</p>
                <details className="mt-4 rounded-xl border border-white/10 p-3" open>
                  <summary className="cursor-pointer font-medium text-yellow-300">Engineering contributions</summary>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-300">
                  <li>Developed full-stack emergency management features with Next.js, TypeScript and PostgreSQL.</li>
                  <li>Integrated Novu notifications, interactive geolocation markers and document upload workflows.</li>
                  <li>Resolved defects, refactored components and authored developer documentation.</li>
                  <li>Facilitated Agile meetings and presented workflows directly to the client.</li>
                </ul>
                </details>
              </article>
            </div>
            <details className="mt-8 rounded-2xl border border-neutral-800 p-5">
            <summary className="cursor-pointer text-xl font-semibold">Additional Professional Experience</summary>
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
            </details>
            <details className="mt-5 rounded-2xl border border-neutral-800 p-5">
              <summary className="cursor-pointer text-xl font-semibold">Education & professional milestones</summary>
              <ol className="mt-4 space-y-4 border-l border-yellow-300/30 pl-5">
                <li><p className="text-sm text-yellow-300">August 2026</p><h4 className="font-semibold">Application Development and Delivery diploma</h4><p className="text-sm text-neutral-300">RRC Polytechnic · GPA 4.13 / 4.5</p></li>
                <li><p className="text-sm text-yellow-300">2026</p><h4 className="font-semibold">Canada Life Award</h4><p className="text-sm text-neutral-300">Applied Computer Education</p></li>
              </ol>
            </details>
          </div>
        </section>

        <TechnicalExpertise />
        {/* PROJECTS */}
        <Projects />
        <EngineeringPlayground />
        <GitHubShowcase />

        {/* CERTIFICATIONS */}
        <section id="certifications" className="py-24 px-6">
          <div className="mx-auto w-full max-w-5xl">
           <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Credentials, Awards &amp; Professional Development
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
                <h3 className="text-xl font-semibold mb-2">AWS Academy Graduate – Cloud Foundations</h3>
                <p className="mb-2 text-sm text-yellow-300">Amazon Web Services · Training badge</p>
                <p className="text-neutral-400 text-lg leading-relaxed max-w-3xl">
                    Completed foundational cloud training covering AWS core services,
                    security, architecture, and deployment principles.
                  </p>
              </div>

              <div className="p-6 rounded-2xl border border-neutral-800 hover:border-yellow-500 transition">
                  <h3 className="text-xl font-semibold mb-2">Introduction to MongoDB</h3>
                  <p className="mb-2 text-sm text-yellow-300">MongoDB · Certificate of completion · April 24, 2025</p>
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
              <h3 className="text-xl font-semibold">Google Developer Groups (GDG) – DevFest Winnipeg</h3>
              <p className="mt-2 text-neutral-400">December 2026 · Event volunteer and developer community participant</p>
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
