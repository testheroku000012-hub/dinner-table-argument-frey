import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Anyone who salts their food before tasting it is announcing they trust no cook alive, themselves included.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
