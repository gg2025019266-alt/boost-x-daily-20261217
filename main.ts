// Boost make.fun's newest posts on X (boost-x-daily-20261217-2000)
// The entry itself is the X posts named in POSTS.json; this program
// validates that list locally (1-4 public posts, one account, distinct
// status ids) and writes a summary to the output directory. No network.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts: string[] = Array.isArray(data.posts)
  ? data.posts.filter((p): p is string => typeof p === "string")
  : [];

const pattern = /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;
const problems: string[] = [];
const handles = new Set<string>();
const ids = new Set<string>();

if (posts.length < 1 || posts.length > 4) {
  problems.push(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}
for (const post of posts) {
  const match = pattern.exec(post.trim());
  if (!match) {
    problems.push(`not an X status address: ${post}`);
    continue;
  }
  handles.add(match[1].toLowerCase());
  if (ids.has(match[2])) problems.push(`duplicate post id: ${match[2]}`);
  ids.add(match[2]);
  if (match[1].toLowerCase() === "makefunai") {
    problems.push("posts must not be @makefunai's own");
  }
}
if (handles.size > 1) {
  problems.push(`all posts must be from one X account, found ${[...handles].join(", ")}`);
}

const summary = {
  bounty: "boost-x-daily-20261217-2000",
  posts,
  account: handles.size === 1 ? [...handles][0] : null,
  valid: problems.length === 0,
  problems,
};

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
if (problems.length > 0) process.exitCode = 1;
