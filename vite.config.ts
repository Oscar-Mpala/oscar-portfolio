import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import Sitemap from 'vite-plugin-sitemap';

const STATIC_ROUTES = [
  // ================= CORE PAGES =================
  '/',
  '/projects',
  '/research',

  // ================= CLIENT WEBSITES =================
  '/project/tradeaxis',
  '/project/kova-solar',
  '/project/calder-motor-works',
  '/project/nola-and-bloom',
  '/project/maren-dental-clinic',
  '/project/crest-commercial',
  '/project/harrison-vance',
  '/project/zenith',

  // ================= WEB APPS & TOOLS =================
  '/project/smart-closet-manager',
  '/project/proflow',

  // ================= ENGINEERING & HARDWARE =================
  '/project/eee3106-central-pivot',
  '/project/eee2206-lm35-monitor',
  '/project/eee2256-fm-transmitter',
  '/project/eee2106-traffic-controller',
];

async function fetchSanityResearchRoutes(
  projectId?: string,
  dataset = 'production'
): Promise<string[]> {
  if (!projectId) return [];

  // Confirm `_type == "researchNote"` matches the _type in src/lib/sanity.ts
  const query = encodeURIComponent(
    `*[_type == "researchNote" && defined(slug.current) && !(_id in path("drafts.**"))].slug.current`
  );
  const url = `https://${projectId}.api.sanity.io/v2024-01-01/data/query/${dataset}?query=${query}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`[sitemap] Sanity fetch returned ${res.status}; skipping research slugs.`);
      return [];
    }

    const json = (await res.json()) as { result?: unknown };
    if (!Array.isArray(json.result)) return [];

    return json.result
      .filter((slug): slug is string => typeof slug === 'string' && slug.trim().length > 0)
      .map((slug) => `/research/${slug.trim()}`);
  } catch (err) {
    console.warn('[sitemap] Could not reach Sanity API during build; skipping research slugs.', err);
    return [];
  }
}

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const projectId = env.VITE_SANITY_PROJECT_ID || process.env.VITE_SANITY_PROJECT_ID;
  const dataset = env.VITE_SANITY_DATASET || process.env.VITE_SANITY_DATASET || 'production';

  const researchRoutes = await fetchSanityResearchRoutes(projectId, dataset);
  const dynamicRoutes = Array.from(new Set([...STATIC_ROUTES, ...researchRoutes]));

  return {
    plugins: [
      react(),
      tailwindcss(),
      Sitemap({
        hostname: 'https://oscarmpala.co.zw',
        dynamicRoutes,
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
