"use client";

import { useState } from "react";
import { projects } from "@/data/projects";

const demos = projects.filter((project) => project.liveUrl);

export default function EngineeringPlayground() {
  const [requests, setRequests] = useState<string[]>([]);
  const [key, setKey] = useState("order-001");
  const [message, setMessage] = useState("");
  const submit = () => {
    const value = key.trim();
    if (!value) { setMessage("Enter a request key."); return; }
    if (requests.includes(value)) { setMessage("Duplicate request ignored. No additional operation recorded."); return; }
    setRequests((previous) => [...previous, value]);
    setMessage("New request accepted.");
  };

  return (
    <section id="playground" className="scroll-mt-28 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tight">Engineering Playground</h2>
        <div className="mt-4 h-1 w-16 rounded-full bg-yellow-400" />
        <p className="mt-4 text-neutral-300">Explore deployed applications and a small interactive engineering concept.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {demos.map((project) => (
            <article key={project.title} className="flex flex-col rounded-2xl border border-neutral-800 p-5">
              <h3 className="font-semibold text-yellow-300">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-300">{project.description}</p>
              {project.title.startsWith("PayGrid") && <p className="mt-3 text-xs text-neutral-400">Synthetic browser simulation; no real payments or private backend connection.</p>}
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-5 self-start rounded-full border border-yellow-300/40 px-4 py-2 text-sm text-yellow-300 hover:bg-yellow-300/10">Launch demo (new tab)</a>
            </article>
          ))}
        </div>
        <article className="mt-8 rounded-2xl border border-yellow-300/20 bg-neutral-950 p-6">
          <h3 className="text-xl font-semibold">Idempotency lab</h3>
          <p className="mt-2 text-sm text-neutral-300">Submit the same request key twice to see why duplicate-safe processing matters in distributed systems.</p>
          <p className="mt-2 text-xs text-neutral-400">Illustrative in-memory browser exercise only. It does not call PayGrid, persist data, or model concurrent requests.</p>
          <form className="mt-5 flex flex-wrap items-end gap-3" onSubmit={(event) => { event.preventDefault(); submit(); }}>
            <label className="grid flex-1 gap-2 text-sm text-neutral-300">Request key
              <input value={key} maxLength={80} onChange={(event) => setKey(event.target.value)} className="min-w-0 rounded-lg border border-neutral-700 bg-black p-3 text-white" />
            </label>
            <button type="submit" className="rounded-lg bg-yellow-400 px-4 py-3 text-sm font-semibold text-black">Submit request</button>
            <button type="button" onClick={() => { setRequests([]); setMessage("Lab reset."); }} className="rounded-lg border border-neutral-700 px-4 py-3 text-sm">Reset</button>
          </form>
          <p className="mt-4 text-sm text-yellow-300" role="status">{message} Unique accepted requests: {requests.length}.</p>
        </article>
      </div>
    </section>
  );
}
