export default function Navbar() {
  const links = [["#home", "Nkechi"], ["#experience", "Experience"], ["#skills", "Skills"], ["#projects", "Projects"], ["#about", "About"], ["#contact", "Contact"]];
  return (
    <div className="fixed top-5 left-1/2 z-50 w-max max-w-[calc(100%-1rem)] -translate-x-1/2">
      <nav aria-label="Main navigation" className="rounded-full border border-white/10 bg-neutral-950/90 backdrop-blur-xl px-2 py-2 shadow-lg">
        <div className="flex items-center gap-1 overflow-x-auto whitespace-nowrap">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="rounded-full px-3 py-2 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition sm:text-sm">{label}</a>
          ))}
          <a href="#contact" className="hidden sm:inline rounded-full bg-yellow-400 px-4 py-2 text-sm font-medium text-black hover:bg-yellow-300 transition">Work With Me</a>
        </div>
      </nav>
    </div>
  );
}
