import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  cacheComponents: true,
  cacheLife: {
    infinite: {
      stale: Infinity,
      revalidate: Infinity,
      expire: Infinity,
    },
  },
  images: {
    remotePatterns: [
      {
        hostname: "lh3.googleusercontent.com",
      },
      {
        hostname: "avatars.githubusercontent.com",
      },
      {
        hostname: "res.cloudinary.com",
      },
    ],
  },
  // experimental: {
  //   globalNotFound: true,
  //   serverActions: {
  //     bodySizeLimit: "5mb",
  //   },
  // },
};

export default nextConfig;
