import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My logs say the server went down at 4:47 PM, but they also say I was on my lunch break at the time, so this is your problem until Monday.";

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 non-blank chars, got ${LINE.length}`);
}

// The grader sandbox mounts /output for us; never delete it, only
// make sure it exists and write the single entry file inside it.
try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output already exists as a mount point; writing below still works.
}

writeFileSync("/output/entry.txt", LINE, "utf8");
