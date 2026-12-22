import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  serverExternalPackages: ["pg"],
  // card image uploads are capped at 2 MB (see actions.ts); leave room for the other form fields
  experimental: { serverActions: { bodySizeLimit: "3mb" } },
};
export default nextConfig;
