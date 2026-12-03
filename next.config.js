/** @type {import('next').NextConfig} */
module.exports = {
  // Both languages are rendered by app/[lang]: English is served at / (rewritten to /en) and Urdu at /ur.
  async rewrites() {
    return [{ source: '/', destination: '/en' }];
  },
  // Keep one address per language: /en goes back to /.
  async redirects() {
    return [{ source: '/en', destination: '/', permanent: false }];
  },
};
