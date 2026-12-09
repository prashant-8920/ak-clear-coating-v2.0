// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: { formats: ["image/avif", "image/webp"] },
//   poweredByHeader: false,
// };
// export default nextConfig;



/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
