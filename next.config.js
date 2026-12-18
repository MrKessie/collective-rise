/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't let `next dev` create or update AGENTS.md.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};
module.exports = nextConfig;
