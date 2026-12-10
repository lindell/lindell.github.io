import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "cv-lindell-me",
    compatibilityDate: "2026-12-10",
    domains: ["cv.lindell.me"],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
