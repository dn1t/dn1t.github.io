import { projects as written, type Project } from "./site.ts";

export type StarredProject = Project & { stars?: number };

async function fetchStars({ repo, href }: Project) {
  repo ??= href?.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/)?.[1];
  if (!repo) return;

  const token = process.env.GITHUB_TOKEN;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const { stargazers_count } = (await response.json()) as { stargazers_count: number };

    return stargazers_count || undefined;
  } catch (error) {
    const message = `stars: ${repo}: ${(error as Error).message}`;
    if (process.env.CI) throw new Error(message, { cause: error });
    console.warn(`${message}; showing no count`);
  }
}

export const projects: StarredProject[] = await Promise.all(
  written.map(async (p) => ({ ...p, stars: await fetchStars(p) })),
);
