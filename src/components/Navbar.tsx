"use client";

import { useState } from "react";

const links = [["#home", "Home"], ["#experience", "Experience"], ["#skills", "Skills"], ["#projects", "Projects"], ["#playground", "Demos"], ["#github", "GitHub"], ["#about", "About"], ["#contact", "Contact"], ["/card", "Digital Card"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 z-50 mx-auto w-[calc(100%-2rem)] max-w-6xl">
      <nav aria-label="Main navigation" className="rounded-2xl border border-white/15 bg-neutral-950/95 p-2 shadow-lg backdrop-blur-xl" onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); document.getElementById("mobile-menu-toggle")?.focus(); } }}>
        <div className="flex items-center justify-between px-2 lg:hidden">
          <a href="#home" className="py-2 font-semibold text-yellow-300" onClick={() => setOpen(false)}>Nkechi Echeta</a>
          <button id="mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="min-h-11 rounded-lg border border-neutral-700 px-4 text-sm">{open ? "Close" : "Menu"}</button>
        </div>
        <div id="mobile-navigation" className={open ? "grid max-h-[70dvh] gap-1 overflow-y-auto p-2 lg:hidden" : "hidden"}>
          {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-neutral-200 hover:bg-white/10">{label}</a>)}
        </div>
        <div className="hidden items-center justify-center gap-1 lg:flex">
          {links.map(([href, label]) => <a key={href} href={href} className="rounded-full px-3 py-3 text-sm text-neutral-200 hover:bg-white/10">{label}</a>)}
        </div>
      </nav>
    </header>
  );
}
