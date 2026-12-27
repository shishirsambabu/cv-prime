/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverComponentsExternalPackages: ['mammoth', 'unpdf'],
    // Next 14 reuses a visited page for 30 seconds, so returning to the job
    // tracker, settings or the AI CV wizard showed it as it was before the
    // user's own change (a moved job back on its old stage, a saved API key as
    // missing). 0 is the default from Next 15 on.
    staleTimes: { dynamic: 0 },
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'cv-prime.vercel.app',
          },
        ],
        destination: 'https://cv-prime.in/:path*',
        permanent: true,
      },
      // SEO canonicalisation: consolidate duplicate pages onto one URL each so
      // Google stops flagging "Duplicate without user-selected canonical".
      // City resume-builder pages standardised on the flat /resume-builder-{city} slug.
      { source: '/resume-builder/bangalore', destination: '/resume-builder-bangalore', permanent: true },
      { source: '/resume-builder/chennai', destination: '/resume-builder-chennai', permanent: true },
      { source: '/resume-builder/delhi', destination: '/resume-builder-delhi', permanent: true },
      { source: '/resume-builder/hyderabad', destination: '/resume-builder-hyderabad', permanent: true },
      { source: '/resume-builder/mumbai', destination: '/resume-builder-mumbai', permanent: true },
      { source: '/resume-builder/pune', destination: '/resume-builder-pune', permanent: true },
      // Duplicate project-manager blog post (same title/keywords) merged into the original.
      { source: '/blog/project-manager-resume-guide-india-2026', destination: '/blog/project-manager-resume-india-2026', permanent: true },
      // Cover-letter tool consolidated onto the keyword-rich generator URL.
      { source: '/cover-letter', destination: '/cover-letter-generator', permanent: true },
      // References article consolidated onto the exact-match keyword URL.
      { source: '/resume-tips/references', destination: '/resume-tips/references-on-resume', permanent: true },
    ];
  },
};

export default nextConfig;
