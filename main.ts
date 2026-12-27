import fs from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const [inputFile] = fs.readdirSync(input);
const text = fs.readFileSync(`${input}/${inputFile}`, "utf8");
const swappedText = text.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase(),
);
fs.writeFileSync(`${output}/${inputFile.replace(".in", ".out")}`, swappedText);
