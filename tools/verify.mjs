import fs from "node:fs";

const requiredFiles = [
  "index.html",
  "input-ui.js",
  "meter-ui.js",
  "js/engine/bunk.js",
  "tokens.css",
  "base.css",
  "components.css",
  "motion.css"
];

let failed = false;

for (const file of requiredFiles) {
  if (fs.existsSync(file)) {
    console.log(`PASS: ${file}`);
  } else {
    console.log(`FAIL: ${file} is missing`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}

console.log("All required files are present!");