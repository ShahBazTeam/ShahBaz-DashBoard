import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    // Tree-shake per-component imports from these packages (smaller client bundles).
    optimizePackageImports: ["antd", "lucide-react", "@react-three/drei"],
  },
};

export default nextConfig;
