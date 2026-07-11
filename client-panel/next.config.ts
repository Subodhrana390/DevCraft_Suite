import type { NextConfig } from "next";

const getHostname = (urlStr?: string): string | null => {
  if (!urlStr) return null;
  const target = urlStr.includes("://") ? urlStr : `http://${urlStr}`;
  try {
    return new URL(target).host;
  } catch {
    return null;
  }
};

const devOrigins = [
  'client.devcraft.local',
  'admin.devcraft.local',
  'developer.devcraft.local',
  'auth.devcraft.local',
];

const customOrigins = [
  process.env.NEXT_PUBLIC_CLIENT_URL,
  process.env.NEXT_PUBLIC_ADMIN_URL,
  process.env.NEXT_PUBLIC_DEVELOPER_URL,
  process.env.NEXT_PUBLIC_AUTH_URL,
].map(url => getHostname(url)).filter((h): h is string => !!h);

const allowedDevOrigins = Array.from(new Set([
  ...devOrigins,
  ...customOrigins,
  ...(process.env.ALLOWED_DEV_ORIGINS ? process.env.ALLOWED_DEV_ORIGINS.split(',') : [])
]));

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  },
  allowedDevOrigins,
};

export default nextConfig;
