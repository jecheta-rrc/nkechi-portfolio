"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import ProjectArchitecture from "./ProjectArchitecture";
import { projects, type Project } from "../data/projects";

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<Project | null>(null);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const term = query.trim().toLowerCase();
  const visible = projects.filter((project) =>
    (filter === "all" || (filter === "demo" && project.liveUrl) || (filter === "source" && project.githubUrl)) &&
    [project.title, project.description, project.longDescription, ...project.tech, ...project.highlights].join(" ").toLowerCase().includes(term)
  );

  useEffect(() => {
    if (!active) return;
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    panel?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) { event.preventDefault(); return; }
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => { document.removeEventListener("keydown", trap); trigger?.focus(); };
  }, [active]);

  // Lock scroll when modal is open
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [active]);

  // ESC to close
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center">
          Engineering Projects
        </h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-yellow-400" />

        <p className="mt-4 text-center text-neutral-300">Explore software engineering projects, technical contributions and working demonstrations.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-neutral-300">
            Search projects or technologies
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. AWS, React, payments" className="rounded-xl border border-neutral-700 bg-neutral-950 p-3 text-white focus-visible:outline-2 focus-visible:outline-yellow-300" />
          </label>
          <label className="grid gap-2 text-sm text-neutral-300">
            Project availability
            <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-xl border border-neutral-700 bg-neutral-950 p-3 text-white focus-visible:outline-2 focus-visible:outline-yellow-300">
              <option value="all">All projects</option>
              <option value="demo">Live demonstrations</option>
              <option value="source">Public source links</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p role="status" className="text-sm text-neutral-400">{visible.length} of {projects.length} projects</p>
          <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="rounded-lg px-3 py-2 text-sm text-yellow-300 hover:bg-white/5">Clear filters</button>
        </div>
        {visible.length === 0 && <p className="mt-6 text-center text-neutral-300">No matching projects. Try another search.</p>}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onOpen={() => { triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null; setActive(project); }}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden={false}
          >
            {/* Overlay */}
            <motion.button
              className="absolute inset-0 bg-black/70"
              onClick={() => setActive(null)}
              aria-label="Close project modal"
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Panel */}
            <motion.div
              role="dialog"
              ref={panelRef}
              tabIndex={-1}
              aria-labelledby="project-dialog-title"
              aria-modal="true"
              className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto [color-scheme:dark] rounded-3xl border border-white/10 bg-black/90 p-6 md:p-8 shadow-2xl backdrop-blur-xl"
              initial={reduceMotion ? false : { y: 20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { y: 20, opacity: 0, scale: 0.98 }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id="project-dialog-title" className="text-2xl md:text-3xl font-extrabold">
                    {active.title}
                  </h3>
                  <p className="mt-2 text-neutral-300">{active.description}</p>
                </div>

                <button
                  onClick={() => setActive(null)}
                  className="rounded-full border border-white/15 px-3 py-1 text-sm text-neutral-200 hover:border-white/30 hover:bg-white/5 transition"
                >
                  Close ✕
                </button>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="space-y-3 text-neutral-300 leading-relaxed">
                  {active.longDescription.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {active.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs rounded-full border border-white/10 px-3 py-1 text-neutral-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <ProjectArchitecture title={active.title} />

              {active.caseStudy && (
                <section className="mt-6 rounded-2xl border border-white/10 p-4">
                  <h4 className="font-semibold text-white">Case study</h4>
                  <dl className="mt-3 space-y-3 text-sm leading-relaxed">
                    {active.caseStudy.map(({ heading, text }) => (
                      <div key={heading}>
                        <dt className="font-semibold text-neutral-200">{heading}</dt>
                        <dd className="mt-1 text-neutral-300">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              <div className="mt-6">
                <p className="text-sm font-semibold text-neutral-200">
                  Engineering contributions & highlights
                </p>
                <ul className="mt-3 space-y-2 text-neutral-300">
                  {active.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-yellow-400">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {active.githubUrl && (
                  <a
                    href={active.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-yellow-400 px-5 py-2 text-black font-medium hover:bg-yellow-300 transition"
                  >
                    View on GitHub →
                  </a>
                )}

                {active.liveUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 px-5 py-2 text-white hover:border-white/30 hover:bg-white/5 transition"
                  >
                    Live Demo →
                  </a>
                )}
              </div>

              <div className="mt-6 text-xs text-neutral-500">
                Tip: Press <span className="text-neutral-300">ESC</span> to close
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

