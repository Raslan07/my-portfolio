import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const USERNAME = "Raslan07";
const OUTPUT_PATH = resolve(process.cwd(), "src/data/github.json");
const MAX_COMMITS = 5;
const SYNC_COMMIT_PREFIX = "chore: sync github activity snapshot";

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface CommitItem {
  repo: string;
  message: string;
  sha: string;
  url: string;
  createdAt: string;
}

export interface GitHubData {
  username: string;
  updatedAt: string;
  totalContributions: number;
  weeks: HeatmapDay[][];
  commits: CommitItem[];
}

interface GraphQLWeek {
  contributionDays: Array<{
    date: string;
    contributionCount: number;
    contributionLevel:
      | "NONE"
      | "FIRST_QUARTILE"
      | "SECOND_QUARTILE"
      | "THIRD_QUARTILE"
      | "FOURTH_QUARTILE";
  }>;
}

interface GraphQLCommitNode {
  oid: string;
  message: string;
  committedDate: string;
  url: string;
  parents?: {
    totalCount?: number;
  };
  author?: {
    user?: {
      login?: string | null;
    } | null;
  } | null;
}

interface GraphQLRepositoryNode {
  name: string;
  defaultBranchRef?: {
    target?: {
      history?: {
        nodes?: GraphQLCommitNode[];
      };
    } | null;
  } | null;
}

interface GraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: GraphQLWeek[];
        };
      };
      repositories?: {
        nodes?: GraphQLRepositoryNode[];
      };
    };
  };
  errors?: Array<{ message: string }>;
}

interface RestEvent {
  type: string;
  created_at: string;
  repo: { name: string };
  payload?: {
    commits?: Array<{
      sha: string;
      message: string;
    }>;
  };
}

function mapLevel(
  level: GraphQLWeek["contributionDays"][number]["contributionLevel"],
): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

async function fetchGitHubActivity(token: string): Promise<{
  totalContributions: number;
  weeks: HeatmapDay[][];
  commits: CommitItem[];
}> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
        repositories(
          first: 15
          orderBy: { field: PUSHED_AT, direction: DESC }
          ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
        ) {
          nodes {
            name
            defaultBranchRef {
              target {
                ... on Commit {
                  history(first: 10) {
                    nodes {
                      oid
                      message
                      committedDate
                      url
                      parents {
                        totalCount
                      }
                      author {
                        user {
                          login
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "raslan-portfolio-prebuild",
    },
    body: JSON.stringify({ query, variables: { login: USERNAME } }),
  });

  if (!res.ok) {
    throw new Error(`GraphQL HTTP ${res.status}`);
  }

  const json = (await res.json()) as GraphQLResponse;
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }

  const cal = json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) {
    throw new Error("Missing contributionCalendar in GraphQL response");
  }

  const weeks = cal.weeks.slice(-52).map((w) =>
    w.contributionDays.map((d) => ({
      date: d.date,
      count: d.contributionCount,
      level: mapLevel(d.contributionLevel),
    })),
  );

  const seen = new Set<string>();
  const collected: CommitItem[] = [];
  const targetLogin = USERNAME.toLowerCase();

  for (const repo of json.data?.user?.repositories?.nodes ?? []) {
    for (const node of repo.defaultBranchRef?.target?.history?.nodes ?? []) {
      if (node.author?.user?.login?.toLowerCase() !== targetLogin) continue;
      if ((node.parents?.totalCount ?? 1) > 1) continue;
      const firstLine = (node.message.split("\n")[0] ?? "").trim();
      if (!firstLine || firstLine.startsWith(SYNC_COMMIT_PREFIX)) continue;
      if (seen.has(node.oid)) continue;
      seen.add(node.oid);
      collected.push({
        repo: repo.name,
        message: firstLine,
        sha: node.oid.slice(0, 7),
        url: node.url,
        createdAt: node.committedDate,
      });
    }
  }

  collected.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return {
    totalContributions: cal.totalContributions,
    weeks,
    commits: collected.slice(0, MAX_COMMITS),
  };
}

async function fetchRecentCommitsRest(token?: string): Promise<CommitItem[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "raslan-portfolio-prebuild",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const endpoint = token
    ? `https://api.github.com/users/${USERNAME}/events?per_page=30`
    : `https://api.github.com/users/${USERNAME}/events/public?per_page=30`;

  const res = await fetch(endpoint, { headers });
  if (!res.ok) {
    throw new Error(`REST events HTTP ${res.status}`);
  }

  const events = (await res.json()) as RestEvent[];
  const commits: CommitItem[] = [];

  for (const ev of events) {
    if (ev.type !== "PushEvent" || !ev.payload?.commits?.length) continue;
    for (const c of [...ev.payload.commits].reverse()) {
      const firstLine = (c.message.split("\n")[0] ?? "").trim();
      if (!firstLine || firstLine.startsWith(SYNC_COMMIT_PREFIX)) continue;
      commits.push({
        repo: ev.repo.name.replace(`${USERNAME}/`, ""),
        message: firstLine,
        sha: c.sha.slice(0, 7),
        url: `https://github.com/${ev.repo.name}/commit/${c.sha}`,
        createdAt: ev.created_at,
      });
      if (commits.length >= MAX_COMMITS) return commits;
    }
  }

  return commits;
}

async function main(): Promise<void> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const hasSnapshot = existsSync(OUTPUT_PATH);

  if (!token) {
    if (hasSnapshot) {
      console.warn("[fetch-github] GITHUB_TOKEN not set; keeping committed snapshot.");
      return;
    }
    throw new Error("GITHUB_TOKEN not set and no fallback snapshot exists.");
  }

  try {
    const activity = await fetchGitHubActivity(token);
    let commits = activity.commits;
    if (commits.length === 0) {
      commits = await fetchRecentCommitsRest(token);
    }

    const existing: GitHubData | null = hasSnapshot
      ? (JSON.parse(readFileSync(OUTPUT_PATH, "utf8")) as GitHubData)
      : null;

    const payload: GitHubData = {
      username: USERNAME,
      updatedAt: new Date().toISOString(),
      totalContributions: activity.totalContributions,
      weeks: activity.weeks,
      commits: commits.length > 0 ? commits : (existing?.commits ?? []),
    };

    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    console.log(
      `[fetch-github] Updated ${OUTPUT_PATH} (${payload.totalContributions} contributions, ${payload.commits.length} commits).`,
    );
  } catch (err) {
    if (hasSnapshot) {
      console.warn(
        `[fetch-github] Fetch failed (${err instanceof Error ? err.message : String(err)}); keeping committed snapshot.`,
      );
      return;
    }
    throw err;
  }
}

main();
