
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const bucket = "r2:eliana-portfolio-photos/posters";

const run = (...args) =>
  execFileSync("rclone", args, {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });

const files = run("lsf", bucket, "--files-only")
  .split(/\r?\n/)
  .filter(Boolean);

const imagePattern = /\.(jpg|jpeg|png|webp)$/i;

const images = files
  .filter((file) =>
    imagePattern.test(file) && !file.startsWith(".")
  )
  .sort();

if (!images.length) {
  throw new Error("No posters found; refusing to replace archive");
}

const metadata = Object.create(null);

for (const image of images) {
  const stem = image.replace(imagePattern, "");
  const metadataFile = `${stem}.json`;

  if (!files.includes(metadataFile)) continue;

  const data = JSON.parse(
    run("cat", `${bucket}/${metadataFile}`)
  );

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`Invalid metadata: ${metadataFile}`);
  }

  const clean = {};

  for (const key of ["title", "date", "description"]) {
    if (data[key] === undefined) continue;

    if (typeof data[key] !== "string" || !data[key].trim()) {
      throw new Error(`Invalid ${key}: ${metadataFile}`);
    }

    clean[key] = data[key].trim();
  }

  if (
    clean.date &&
    !/^\d{4}-(0[1-9]|1[0-2])$/.test(clean.date)
  ) {
    throw new Error(`Invalid date: ${metadataFile}`);
  }

  metadata[image] = clean;
}

fs.mkdirSync("src/data", { recursive: true });

const output = "src/data/posterProjects.js";

const source =
  `export const posterImages = ${JSON.stringify(images, null, 2)};\n\n` +
  `export const posterMetadata = ${JSON.stringify(metadata, null, 2)};\n`;

fs.writeFileSync(`${output}.tmp`, source);
fs.renameSync(`${output}.tmp`, output);

console.log(`Generated ${output}: ${images.length} posters`);
