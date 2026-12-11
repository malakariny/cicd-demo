const fs = require("node:fs");
const path = require("node:path");
const { add, greet } = require("./src/utils");

const outputDirectory = path.join(__dirname, "dist");
fs.mkdirSync(outputDirectory, { recursive: true });

let html = fs.readFileSync(path.join(__dirname, "index.template.html"), "utf8");
html = html
  .replace("{{GREETING}}", greet("Team"))
  .replace("{{SUM}}", String(add(2, 3)))
  .replace("{{BUILD_TIME}}", new Date().toISOString())
  .replace("{{COMMIT}}", (process.env.GITHUB_SHA || "local").slice(0, 7));

fs.writeFileSync(path.join(outputDirectory, "index.html"), html);
console.log("Build completed: dist/index.html");
