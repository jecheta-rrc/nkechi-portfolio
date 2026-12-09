"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const cardUrl = "https://nkechi-portfolio.vercel.app/card";

export default function DigitalCard() {
  const [status, setStatus] = useState("");
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Nkechi Echeta | Software Developer", url: cardUrl });
      } else {
        await navigator.clipboard.writeText(cardUrl);
        setStatus("Card link copied.");
      }
    } catch {
      setStatus("You can copy the card URL below.");
    }
  }
  return (
    <main className="min-h-screen bg-black px-5 py-12 text-white">
      <article className="mx-auto max-w-md rounded-3xl border border-yellow-300/25 bg-neutral-950 p-7 shadow-xl">
        <div aria-hidden="true" className="grid size-16 place-items-center rounded-2xl border border-yellow-300/40 text-2xl font-bold text-yellow-300">NE</div>
        <p className="mt-6 text-sm uppercase tracking-widest text-yellow-300">Software Developer</p>
        <h1 className="mt-2 text-4xl font-bold">Nkechi Echeta</h1>
        <p className="mt-3 leading-relaxed text-neutral-300">Full-stack applications, backend engineering, cloud infrastructure and AI-powered solutions.</p>
        <p className="mt-3 text-sm text-neutral-400">Winnipeg, Canada · Open to relocation</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-neutral-800 p-3"><p className="text-xl font-bold text-yellow-300">4.13 / 4.5</p><p className="text-xs text-neutral-300">RRC Polytechnic GPA</p></div>
          <div className="rounded-xl border border-neutral-800 p-3"><p className="font-bold text-yellow-300">Canada Life Award</p><p className="text-xs text-neutral-300">2026</p></div>
        </div>
        <nav aria-label="Professional links" className="mt-6 grid gap-3">
          <Link href="/" className="rounded-xl bg-yellow-400 p-3 text-center font-semibold text-black">Explore full portfolio</Link>
          <a href="/Nkechi-Echeta-Resume.pdf" className="rounded-xl border border-neutral-700 p-3 text-center">View résumé</a>
          <a href="https://github.com/jecheta-rrc" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-neutral-700 p-3 text-center">GitHub (new tab)</a>
          <a href="https://www.linkedin.com/in/nkechiecheta/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-neutral-700 p-3 text-center">LinkedIn (new tab)</a>
          <a href="mailto:nkechiecheta06@gmail.com" className="rounded-xl border border-neutral-700 p-3 text-center">Email me</a>
        </nav>
        <button type="button" onClick={share} className="mt-6 w-full rounded-xl border border-yellow-300/40 p-3 font-semibold text-yellow-300">Share digital card</button>
        <label className="mt-3 block text-xs text-neutral-400">Card URL<input readOnly value={cardUrl} onFocus={(event) => event.target.select()} className="mt-1 w-full rounded-lg border border-neutral-800 bg-black p-2 text-xs text-neutral-300"/></label>
        <figure className="mt-6 text-center"><Image src="/portfolio-card-qr.svg" alt="QR code linking to the digital portfolio card" width={148} height={148} unoptimized className="mx-auto rounded-md bg-white"/><figcaption className="mt-2 text-xs text-neutral-300">Scan to open this card</figcaption><a href="/portfolio-card-qr.svg" download className="mt-2 inline-block text-sm text-yellow-300 underline">Save QR code</a></figure>
        <p role="status" className="mt-2 text-sm text-yellow-300">{status}</p>
      </article>
    </main>
  );
}
