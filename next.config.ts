import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    qualities: [75, 85],
  },
  async redirects() {
    return [
      {
        source: "/collection/graff-signature-four-row-ring",
        destination: "/collection/four-row-layered-ring",
        permanent: true,
      },
      {
        source: "/collection/tildas-bow-diamond-bracelet",
        destination: "/collection/bow-link-bracelet",
        permanent: true,
      },
      {
        source: "/collection/follow-me-diamond-lariat-necklace",
        destination: "/collection/leaf-necklace",
        permanent: true,
      },
      {
        source: "/collection/vintage-alhambra-necklace",
        destination: "/collection/celestial-10-motif-necklace",
        permanent: true,
      },
      {
        source: "/collection/small-move-romane-pendant-necklace",
        destination: "/collection/ring-pendant-necklace",
        permanent: true,
      },
      {
        source: "/collection/medium-move-noa-engraved-bangle",
        destination: "/collection/linear-spark-bangle",
        permanent: true,
      },
      {
        source: "/collection/vendome-louis-cartier-wedding-band",
        destination: "/collection/three-row-layered-ring",
        permanent: true,
      },
      {
        source: "/collection/love-unlimited-bracelet",
        destination: "/collection/timeless-love-bracelet",
        permanent: true,
      },
      {
        source: "/collection/destinee-sleeper-earrings",
        destination: "/collection/classic-radiance-earrings",
        permanent: true,
      },
      {
        source: "/collection/lumiere-halo-ring",
        destination: "/collection/clou-ring",
        permanent: true,
      },
      {
        source: "/collection/fiorever-ring",
        destination: "/collection/floral-ring",
        permanent: true,
      },
      {
        source: "/collection/fiorever-necklace",
        destination: "/collection/floral-necklace",
        permanent: true,
      },
      {
        source: "/collection/divas-dream-earrings",
        destination: "/collection/mosaic-earrings",
        permanent: true,
      },
      {
        source: "/collection/bvlgari-bvlgari-bracelet",
        destination: "/collection/onyx-bracelet",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
