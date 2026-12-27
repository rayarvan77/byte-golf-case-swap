import fs from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const [inputFile] = fs.readdirSync(inputDirectory);
const inputText = fs.readFileSync(`${inputDirectory}/${inputFile}`, "utf8");
const swappedText = inputText.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase(),
);
fs.writeFileSync(`${outputDirectory}/${inputFile.replace(".in", ".out")}`, swappedText);
