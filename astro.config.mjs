// @ts-check

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
    vite: {
        plugins: [tailwindcss()],
        resolve: {
            alias: {
                "gsap/ScrollTrigger": "gsap/ScrollTrigger.js",
            },
        },
        optimizeDeps: {
            // ogl is only imported by the journey gallery; pre-bundle it so the dev
            // server doesn't discover it late and serve a stale (504) optimized dep.
            include: ["@appletosolutions/reactbits", "ogl"],
        },
        ssr: { noExternal: ["@appletosolutions/reactbits", "gsap"] },
    },
    site: "https://caiohenrique.vercel.app",
    trailingSlash: "ignore",
    prefetch: { prefetchAll: true, defaultStrategy: "hover" },
    integrations: [
        react(),
        sitemap({
            // Emits <xhtml:link rel="alternate" hreflang> pairs for every page.
            i18n: {
                defaultLocale: "en",
                locales: { en: "en", "pt-BR": "pt-BR" },
            },
            filter: (page) => !page.includes("/404"),
            serialize(item) {
                // /journey <-> /pt-BR/jornada don't share a slug, so link them by hand.
                const pairs = {
                    "/journey": "/pt-BR/jornada",
                    "/pt-BR/jornada": "/journey",
                };
                const path = new URL(item.url).pathname.replace(/\/$/, "");
                const other = pairs[/** @type {keyof typeof pairs} */ (path)];
                if (other) {
                    const origin = new URL(item.url).origin;
                    item.links = [
                        { lang: "en", url: `${origin}/journey` },
                        { lang: "pt-BR", url: `${origin}/pt-BR/jornada` },
                    ];
                }
                // Match the canonical URLs, which have no trailing slash.
                const strip = (/** @type {string} */ url) =>
                    url.replace(/(?<=[^/])\/$/, "").replace(/(\.app)$/, "$1/");
                item.url = strip(item.url);
                item.links = item.links?.map((link) => ({ ...link, url: strip(link.url) }));
                item.lastmod = new Date().toISOString();
                return item;
            },
        }),
    ],
});
