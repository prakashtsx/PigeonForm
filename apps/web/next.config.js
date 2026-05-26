import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const trpcReactQueryPackageJson = require.resolve("@trpc/react-query/package.json");
const trpcReactQueryEntry = `./${path.relative(
    __dirname,
    path.join(path.dirname(trpcReactQueryPackageJson), "dist/index.mjs"),
)}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ["@repo/trpc", "@trpc/react-query"],
    turbopack: {
        resolveAlias: {
            "@trpc/react-query": trpcReactQueryEntry,
        },
        root: path.resolve(__dirname, "../.."),
    },
};

export default nextConfig;
