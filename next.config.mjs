/** @type {import("next").NextConfig} */
const nextConfig = {
  // Pictures up to 4 MB are uploaded through a server action.
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  serverExternalPackages: ["mysql2", "nodemailer"],
  // Addresses of the first version of this website.
  redirects: async () => [
    { source: "/qualify", destination: "/find-your-plan", permanent: true },
    { source: "/services/google-leads", destination: "/services/google-local-ads", permanent: true },
  ],
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
