import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
const base = process.env.GITHUB_PAGES === "true" ? "/swayam-ranpise-portfolio/" : "/";
export default defineConfig({ plugins:[react()], base, build:{outDir:"dist",sourcemap:false} });
