import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import Sitemap from 'vite-plugin-sitemap';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    Sitemap({
      hostname: 'https://oscarmpala.co.zw',
      dynamicRoutes: [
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

        // ================= RESEARCH & LAB NOTES (Sanity Slugs) =================
        // Drop each published note here as '/research/<slug>'
        '/research/bench-emi-mitigation-on-3-phase-contactor-drives',
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
