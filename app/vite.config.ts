import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const profileProcess = (globalThis as unknown as {process?: {env?: Record<string, string | undefined>}}).process;
const profileSourceMaps = profileProcess?.env?.LABVERSE_PROFILE_SOURCEMAPS === "1";

export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    fs: {
      // The dashboard inventory JSON remains the single maintained source.
      allow: [".."]
    }
  },
  build: {
    outDir: profileSourceMaps ? "../dist-profile" : "../dist",
    emptyOutDir: true,
    sourcemap: profileSourceMaps ? "hidden" : false
  }
});