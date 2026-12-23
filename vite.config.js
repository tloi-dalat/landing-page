import { cpSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const staticAssets = ["data", "img", "favicon.ico", "robots.txt", "sitemap.xml", "site.webmanifest"];

function shouldCopyAsset(filePath) {
    return !filePath.endsWith(".DS_Store");
}

export default defineConfig({
    publicDir: false,
    build: {
        cssMinify: false,
    },
    plugins: [
        react(),
        {
            name: "copy-static-assets",
            closeBundle() {
                for (const asset of staticAssets) {
                    cpSync(
                        fileURLToPath(new URL(asset, import.meta.url)),
                        fileURLToPath(new URL(`dist/${asset}`, import.meta.url)),
                        { recursive: true, filter: shouldCopyAsset },
                    );
                }
            },
        },
    ],
});
