import { Repo } from "../types/repo";

export default function RepoCard({ repo }: { repo: Repo }) {
  return (
    <article className="group rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-cyan-400/40">
      <h3 className="text-lg font-semibold text-slate-50 sm:text-xl">
        {repo.full_name}
      </h3>

      <p className="mt-2 line-clamp-2 text-sm text-slate-300 sm:text-base">
        {repo.description || "No description provided for this repository."}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
        <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 font-medium text-amber-200">
          Stars: {repo.stargazers_count.toLocaleString()}
        </span>
        <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-2.5 py-1 font-medium text-sky-200">
          Forks: {repo.forks_count.toLocaleString()}
        </span>
      </div>

      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
      >
        View on GitHub
      </a>
    </article>
  );
}
