import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    output: isDev ? undefined : 'export',
    trailingSlash: true,
    images: {
      unoptimized: true
    },
    basePath,
    assetPrefix: basePath ? `${basePath}/` : undefined,
    ...(isDev
      ? {
          rewrites: async () => [
            {
              source: '/app',
              destination: '/app/index.html'
            },
            {
              source: '/app/',
              destination: '/app/index.html'
            }
          ]
        }
      : {})
  };
}
