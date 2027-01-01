import type { NextConfig } from "next";

/**
 * Two build targets:
 * - default: the normal Next.js server build (SSR, `app/api/*` route handlers).
 * - `NEXT_PUBLIC_DEPLOY_TARGET=pages`: a fully static export for GitHub Pages, served from
 *   https://shahbazteam.github.io/ShahBaz-DashBoard/. There is no server there, so the route
 *   handlers are left out (they end in `.api.ts`, an extension only the server build reads) and
 *   RTK Query answers from the same mock handlers in the browser (lib/store/mock-base-query.ts).
 */
const isPages = process.env.NEXT_PUBLIC_DEPLOY_TARGET === "pages";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/ShahBaz-DashBoard";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  pageExtensions: isPages ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  ...(isPages
    ? {
        output: "export",
        basePath,
        assetPrefix: `${basePath}/`,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  experimental: {
    agentUpgrade: false,
    // Tree-shake per-component imports from these packages (smaller client bundles).
    optimizePackageImports: ["antd", "lucide-react", "@react-three/drei"],
  },
};

export default nextConfig;
