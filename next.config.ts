/*
 * Copyright (c) Igor Wiśniewski <igor@wisstack.pl>
 * Własność kodu źródłowego: Igor Wiśniewski (igor@wisstack.pl)
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Code-Owner',
            value: 'Igor Wisniewski <igor@wisstack.pl>',
          },
        ],
      },
    ];
  },
  // Dozwolone originy dla Server Actions (produkcja i dev)
  allowedDevOrigins: [
    'localhost:3000',
    'localhost:3001',
    'lwro.pl',
    '*.lwro.pl',
  ],
  experimental: {
    serverActions: {
      allowedOrigins: [
        'localhost:3000',
        'localhost:3001',
        'lwro.pl',
        '*.lwro.pl',
      ],
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'qyvwaoionwiebofipofv.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'lwro.pl',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
