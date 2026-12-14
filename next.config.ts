import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/nda/\\[slug\\]/\\[file\\]": ["./content/nda/**/*"],
    "/\\[locale\\]/cases/\\[slug\\]": ["./content/nda/**/*.mdx.enc"],
  },
};

export default withNextIntl(nextConfig);
