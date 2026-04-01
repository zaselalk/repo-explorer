import RepoCard from "./components/RepoCard";
import SearchBar from "./components/SearchBar";
import { Repo } from "./types/repo";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const query = (await searchParams).q || "React Js";

  const res = await fetch(
    `https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=10`,
    {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch repositories");
  }

  const data = await res.json();
  const repos: Repo[] = data.items;

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-48 h-72 w-72 rounded-full bg-sky-600/20 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <header className="space-y-4">
          <p className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium tracking-wide text-cyan-200">
            GitHub Repository Explorer
          </p>
          <h1 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">
            Discover trending projects with a cleaner, faster search.
          </h1>
          <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
            Search public repositories and instantly compare stars, forks, and
            descriptions in a focused card view.
          </p>
        </header>

        <SearchBar />

        <section className="grid gap-4">
          {repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </section>
      </div>
    </main>
  );
}
