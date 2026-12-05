/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/blog", destination: "/work", permanent: true },
      {
        source: "/blog/building-salted-focaccia-with-ai-agents",
        destination: "/work/salted-focaccia",
        permanent: true,
      },
      {
        source: "/blog/building-a-human-review-workflow-with-ai",
        destination: "/work/ttb-label-verification",
        permanent: true,
      },
      {
        source: "/blog/building-benji-bakes-online-ordering",
        destination: "/work/benji-bakes",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "charts-static.billboard.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "github.com",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;
