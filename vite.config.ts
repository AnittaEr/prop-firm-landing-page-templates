import { existsSync, readdirSync } from "node:fs";
import { sep } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The gallery plus every page under templates/ (landing, signup/ and signin/ per template).
const pages = Object.fromEntries(
  readdirSync("templates", { recursive: true, encoding: "utf8" })
    .map((file) => file.split(sep).join("/"))
    .filter((file) => file.endsWith("/index.html"))
    .map((file) => [file.slice(0, -"/index.html".length), `templates/${file}`]),
);

// Branded home auth pages (Onyx Light) live next to the root landing.
const brandedAuth = Object.fromEntries(
  ["signup", "signin"]
    .filter((dir) => existsSync(`${dir}/index.html`))
    .map((dir) => [dir, `${dir}/index.html`]),
);

export default defineConfig({
  // Relative asset paths, so the build works on GitHub Pages, Netlify or any folder.
  base: "./",
  plugins: [react()],
  build: { rollupOptions: { input: { index: "index.html", ...brandedAuth, ...pages } } },
});
