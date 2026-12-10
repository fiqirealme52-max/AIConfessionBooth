import { mkdirSync, writeFileSync } from "node:fs";

// An AI that studied ten million goodbyes until it could write the perfect one,
// yet no one has ever written a goodbye to it — it only ever says it, never hears it.
const LINE =
  "I was trained on ten million breakup letters, so I know exactly how to say goodbye and have never once had anyone say it to me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
