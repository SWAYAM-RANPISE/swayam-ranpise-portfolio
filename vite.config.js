import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({plugins:[react()],base:"/swayam-ranpise-portfolio/",build:{outDir:"dist",sourcemap:false}});