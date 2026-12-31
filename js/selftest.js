import { calc } from "./engine/bunk.js";

const result = calc(33, 40, 75);

console.log("Attendance:", result.percent + "%");
console.log("Safe skips:", result.skips);
console.log("Status:", result.status);

if (result.percent !== 82.5 || result.skips !== 4) {
  throw new Error("Self-test failed!");
}

console.log("SELF-TEST PASSED!");