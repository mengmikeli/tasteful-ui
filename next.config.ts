import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: [
    "@tasteful-ui/react",
    "@paper-design/shaders-react",
    "@paper-design/shaders",
  ],
}

export default nextConfig
