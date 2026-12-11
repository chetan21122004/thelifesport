/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['www.thelifesports.in'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'images.pexels.com', pathname: '/**' },
      { protocol: 'https', hostname: 'plus.unsplash.com', pathname: '/**' },
    ],
  },
  async redirects() {
    return [
      {
        source: '/activities/cricketNet',
        destination: '/activities/batting-lab',
        permanent: true,
      },
      {
        source: '/solo-cricket-practice-net-bowling-machine',
        destination: '/activities/batting-lab',
        permanent: true,
      },
      {
        source: '/padel-court-baner-pune',
        destination: '/activities/padel',
        permanent: true,
      },
      {
        source: '/corporate-wellness-family-program',
        destination: '/corporate-events',
        permanent: true,
      },
      {
        source: '/activities/mini-pro-turf',
        destination: '/',
        permanent: true,
      },
      {
        source: '/rhythm-studio-pune',
        destination: '/rent-a-studio',
        permanent: true,
      },
      {
        source: '/activities/dance-and-performing-arts',
        destination: '/activities/dance',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
