// Lint tối giản để demo (không cần cài ESLint)
const fs = require("fs");
const path = require("path");

function walk(dir) {
  for (const it of fs.readdirSync(dir)) {
    const p = path.join(dir, it);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) walk(p);
    else if (p.endsWith(".js")) checkFile(p);
  }
}

function checkFile(fp) {
  const content = fs.readFileSync(fp, "utf8");
  if (content.includes("\t")) {
    console.error("Lint fail: có TAB trong file", fp);
    process.exit(1);
  }
}

walk(path.join(__dirname, "..", "src"));
walk(path.join(__dirname, "..", "tests"));
console.log("Lint OK");
