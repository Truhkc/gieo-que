const isDev = process.env.NODE_ENV === 'development';

// connect-src 'self' là phần quan trọng nhất: mã lạ có chèn được vào trang cũng không fetch key ra ngoài được.
// shortcut: script-src còn 'unsafe-inline' (Next và /kinh-dich.html dùng script inline); muốn bỏ phải dùng nonce, khiến mọi trang mất bản tĩnh.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // font của /kinh-dich.html
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob:", // ảnh chia sẻ lá số (html2canvas)
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['lunar-javascript'],
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
      ],
    }];
  },
};

module.exports = nextConfig;
