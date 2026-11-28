import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import fs from "node:fs";
import { defineConfig, type Plugin } from "vite";

// Only publish files explicitly consumed by the dashboard. Never expose the
// repository root, environment files, build binaries or node_modules.
const dataFiles = [
  "input_data/input.json",
  "Backend/testdata/output.json",
  "Backend/suggestions/most_optimal.json",
  "Backend/suggestions/max_supply.json",
  "Backend/suggestions/min_cost.json",
  "Backend/suggestions/min_time.json",
];

function simulationData(): Plugin {
  const source = (file: string) => path.resolve(__dirname, "..", file);
  return {
    name: "simulation-data",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = (req.url || "").split("?")[0].replace(/^\//, "");
        if (!dataFiles.includes(file)) return next();
        if (!fs.existsSync(source(file))) {
          res.statusCode = 404;
          return res.end("Simulation result not generated");
        }
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        res.end(fs.readFileSync(source(file)));
      });
    },
    generateBundle() {
      for (const file of dataFiles) {
        if (fs.existsSync(source(file))) {
          this.emitFile({ type: "asset", fileName: file, source: fs.readFileSync(source(file)) });
        }
      }
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), simulationData()],
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
  server: { host: true },
});
