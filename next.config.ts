import type { NextConfig } from "next";
import { config } from "./content/config";

if (!config.formEndpoint && !config.emailContact) {
  console.warn(
    "\n[landing] Formulaires non branchés : ni NEXT_PUBLIC_FORM_ENDPOINT ni config.emailContact. " +
      "Les visiteurs verront « L'envoi n'est pas encore branché. »\n",
  );
}

// Export statique : aucun back, aucune route d'API. Images optimisées à la construction
// (WebP et tailles) par next-image-export-optimizer.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  poweredByHeader: false,
  images: {
    loader: "custom",
    imageSizes: [16, 280, 384, 560],
    deviceSizes: [640, 828, 1080, 1440],
  },
  transpilePackages: ["next-image-export-optimizer"],
  env: {
    nextImageExportOptimizer_imageFolderPath: "public/assets/captures",
    nextImageExportOptimizer_exportFolderPath: "out",
    nextImageExportOptimizer_quality: "80",
    nextImageExportOptimizer_storePicturesInWEBP: "true",
    nextImageExportOptimizer_exportFolderName: "nextImageExportOptimizer",
    nextImageExportOptimizer_generateAndUseBlurImages: "false",
    nextImageExportOptimizer_remoteImageCacheTTL: "0",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
