import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// Pin the workspace root so Next does not infer it from stray lockfiles
// elsewhere on disk (e.g. ~/package-lock.json). Mirrors the kimba-fitness
// trap: a wrong root inflates output-file tracing and Turbopack file watching.
const projectRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: projectRoot,
  experimental: {
    // Rewrite lucide-react barrel imports to per-icon deep imports so the dev
    // compiler does not pull all ~3,900 icon modules into the watcher.
    optimizePackageImports: ["lucide-react"]
  }
};

export default nextConfig;
