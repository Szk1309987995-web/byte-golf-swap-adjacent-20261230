import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const swapped = readFileSync(input + "/" + name, "utf8").replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync(output + "/" + name.slice(0, -3) + ".out", swapped);
