import type { NextConfig } from "next";

// The site is plain files in public/. Each of these has a small page of its own,
// so a shared link shows the right title and cover before it opens the site.
const pages = [
  "boathouse",
  "booking",
  "bringing-me-joy",
  "burn-out",
  "crazy",
  "dance",
  "deepest-red",
  "delusional",
  "do-it",
  "dreaming",
  "elsk",
  "fall-apart",
  "guard-down",
  "info",
  "let-this-one-ride",
  "links",
  "mino",
  "money",
  "music",
  "music-is-my-god",
  "mwaki",
  "photos",
  "right-here",
  "shadows",
  "shattered-mirror",
  "superman",
  "tell-me",
  "that-feeling",
  "times-we-shared",
  "vetle",
  "who-am-i-to-you",
  "wrong-for-me",
  "you-thought-id-notice",
];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        ...pages.map((p) => ({ source: `/${p}`, destination: `/${p}.html` })),
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    // addresses from the old site
    return [{ source: "/music/:slug", destination: "/:slug", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/:dir(covers|img|fonts)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

export default nextConfig;
