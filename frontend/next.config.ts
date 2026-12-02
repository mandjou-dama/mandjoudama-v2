import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Docker image only ships the server files that `next build` traces (see Dockerfile).
  output: "standalone",
  // The repo root has a lockfile too; without this, Next traces from there and nests the server one folder down.
  outputFileTracingRoot: import.meta.dirname,
  // lib/content.ts reads content/ with Keystatic. Static pages do it at build time, but routes rendered on
  // demand (the 404 catch-all, unknown /work slugs) do it at runtime, and the tracer can't see those reads.
  outputFileTracingIncludes: {
    "/**": ["./content/**/*"],
  },
  // In GitHub mode Keystatic moves the local admin from localhost to 127.0.0.1, its OAuth callback host. The
  // dev server blocks dev resources (HMR) for other origins by default, and the admin then never renders.
  allowedDevOrigins: ["127.0.0.1"],
  // www is the main host, as it was on Vercel: the bare domain sends every path there.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "mandjoudama.com" }],
        destination: "https://www.mandjoudama.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
