import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/dashboard", destination: "/cockpit", permanent: true },
      { source: "/habitos", destination: "/treino", permanent: true },
      { source: "/progresso", destination: "/corrida", permanent: true },
      { source: "/assistente", destination: "/agente", permanent: true },
    ];
  },
};

export default nextConfig;
