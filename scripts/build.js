const { execSync } = require("node:child_process");
const { cpSync, mkdirSync, rmSync } = require("node:fs");
const { join } = require("node:path");

const root = join(__dirname, "..");
const dist = join(root, "dist");

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, "css"), { recursive: true });

execSync(
  "tailwindcss -i ./src/input.css -o ./dist/css/styles.css --minify",
  { cwd: root, stdio: "inherit" }
);

cpSync(join(root, "index.html"), join(dist, "index.html"));
cpSync(join(root, "_headers"), join(dist, "_headers"));
cpSync(join(root, "js"), join(dist, "js"), { recursive: true });
cpSync(join(root, "assets"), join(dist, "assets"), { recursive: true });

console.log("Build complete → dist/");
