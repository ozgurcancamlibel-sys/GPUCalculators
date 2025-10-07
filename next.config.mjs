export default {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/', destination: '/menu', permanent: false },
    ];
  },
};
