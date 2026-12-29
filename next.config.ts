import type { NextConfig } from "next";
import { execSync } from "child_process";
import packageJson from "./package.json";

let gitCommit = "unknown";
let lastUpdate = "";
try {
  gitCommit = execSync("git rev-parse --short HEAD").toString().trim();
  lastUpdate = execSync("git log -1 --format=%cd --date=format:'%Y-%m-%d %H:%M'").toString().trim();
} catch (e) {
  // Ignorer l'erreur si git n'est pas disponible
}

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.1.*"],
  env: {
    NEXT_PUBLIC_APP_VERSION: packageJson.version,
    NEXT_PUBLIC_GIT_COMMIT: gitCommit,
    NEXT_PUBLIC_LAST_UPDATE: lastUpdate,
  },
};

export default nextConfig;
