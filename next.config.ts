import type { NextConfig } from "next";
import { restoreImages } from "./tools/decode-images.mjs";

restoreImages();

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;