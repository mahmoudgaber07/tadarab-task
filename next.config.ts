import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
            {
                protocol: "https",
                hostname: "staging-api.tadarab.com",
            },
            {
                protocol: "https",
                hostname: "s3.me-south-1.amazonaws.com",
            },
        ]
    }
};

export default nextConfig;
