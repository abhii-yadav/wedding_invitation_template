import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    // Relative base so the build works on GitHub Pages (username.github.io/repo-name/)
    // as well as on a custom domain or any other static host.
    base: "./",
    plugins: [react(), tailwindcss()],
});
