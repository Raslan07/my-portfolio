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
