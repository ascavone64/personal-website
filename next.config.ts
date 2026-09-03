import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The /api/chat route reads content/about-me.md from disk at request time.
  // Next.js can't detect that dependency automatically (the path is built at
  // runtime), so without this the file is missing from the deployed function
  // and the chatbot 500s in production while working fine locally.
  outputFileTracingIncludes: {
    "/api/chat": ["./content/**/*"],
  },
};

export default nextConfig;
