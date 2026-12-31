/** @type {import("next").NextConfig} */
const nextConfig = {
  // Pictures up to 4 MB are uploaded through a server action.
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  serverExternalPackages: ["mysql2"],
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
