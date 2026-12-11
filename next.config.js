const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 배포 시에만 static export 활성화
  ...(process.env.NODE_ENV === 'production' && process.env.STATIC_EXPORT === 'true'
    ? { output: 'export' }
    : {}),


  images: {
    formats: ['image/webp'],
  },

  // Linux(Docker) 대소문자 구분 대응: @/* 전체를 절대 경로로 고정
  webpack: (config) => {
    const srcRoot = path.resolve(__dirname, 'src');
    config.resolve.alias = {
      ...config.resolve.alias,
      '@/shared': path.join(srcRoot, 'shared'),
      '@/features': path.join(srcRoot, 'features'),
      '@/widgets': path.join(srcRoot, 'widgets'),
      '@/entities': path.join(srcRoot, 'entities'),
      '@/app': path.join(srcRoot, 'app'),
    };
    return config;
  },
};

module.exports = nextConfig;
