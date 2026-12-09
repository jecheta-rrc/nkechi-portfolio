import { projects } from "@/data/projects";

type Repository = { full_name: string; language: string | null; updated_at: string; stargazers_count: number };

const links = [...new Set(projects.flatMap((project) => project.githubUrl ? [project.githubUrl] : []))].filter((url) => /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(url));

async function getRepository(url: string): Promise<Repository | null> {
  try {
    const path = new URL(url).pathname.replace(/\/$/, "");
    const response = await fetch("https://api.github.com/repos" + path, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (data.private || typeof data.full_name !== "string") return null;
    return data as Repository;
  } catch {
    return null;
  }
}

export default async function GitHubShowcase() {
  const repositories = await Promise.all(links.map(async (url) => ({ url, data: await getRepository(url) })));
  return (
    <section id="github" className="scroll-mt-28 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tight">GitHub & Open Code</h2>
        <div className="mt-4 h-1 w-16 rounded-full bg-yellow-400" />
        <p className="mt-4 text-neutral-300">Explore public repositories linked to my individual and collaborative engineering projects. Repository metadata is refreshed periodically when GitHub is available.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repositories.map(({ url, data }) => (
            <article key={url} className="rounded-2xl border border-neutral-800 p-5">
              <h3 className="break-words font-semibold text-yellow-300">{data?.full_name ?? new URL(url).pathname.slice(1)}</h3>
              {data ? <dl className="mt-3 space-y-2 text-sm text-neutral-300">
                <div><dt className="inline text-neutral-400">Primary language: </dt><dd className="inline">{data.language ?? "Not specified"}</dd></div>
                <div><dt className="inline text-neutral-400">Repository updated: </dt><dd className="inline">{data.updated_at.slice(0, 10)}</dd></div>
                <div><dt className="inline text-neutral-400">Stars: </dt><dd className="inline">{data.stargazers_count}</dd></div>
              </dl> : <p className="mt-3 text-sm text-neutral-400">Repository metadata currently unavailable.</p>}
              <a href={url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-yellow-300 hover:underline">Explore repository (new tab)</a>
            </article>
          ))}
        </div>
        <a href="https://github.com/jecheta-rrc" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-yellow-400 px-5 py-3 font-semibold text-black hover:bg-yellow-300">View GitHub profile</a>
      </div>
    </section>
  );
}
