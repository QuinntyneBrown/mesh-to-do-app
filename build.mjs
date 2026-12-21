import { readFile, mkdir, writeFile } from "node:fs/promises";
const read = (path) => readFile(path, "utf8");
const css = await read("styles.css");
const js = (await read("model.mjs")) + "\n" + (await read("app.mjs"));
const html = (await read("index.html"))
  .replace("/* styles */", () => css)
  .replace("/* scripts */", () => js);
await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", html);
