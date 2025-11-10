/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // The cross-origin warning is for development only and can be safely ignored
    // if you are not accessing your dev server from other devices on your network.
    // If you are, you can add the origin here.
    // allowedDevOrigins: ["http://10.0.0.21:3000"],
  },
};

export default nextConfig;