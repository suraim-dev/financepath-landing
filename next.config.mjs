/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'ospxwcncgbftfqcibyxz.supabase.co',
            },
        ],
    },
    // Reduce webpack worker threads to minimize Node.js process spawning
    webpack: (config, { dev }) => {
        if (dev) {
            config.parallelism = 1;
        }
        return config;
    },
};

export default nextConfig;
