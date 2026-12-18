import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqData {
  ar: FaqItem[];
  en: FaqItem[];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // Keeps FAQPage JSON-LD and static crawler HTML in sync with src/data/faq.json (single source of truth).
      {
        name: 'sync-faq-single-source',
        transformIndexHtml(html: string): string {
          const faqPath = path.resolve(__dirname, 'src/data/faq.json');
          if (!fs.existsSync(faqPath)) {
            return html;
          }
          const faq = JSON.parse(fs.readFileSync(faqPath, 'utf-8')) as FaqData;
          const allFaq = [...faq.ar, ...faq.en];
          const entities = allFaq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          }));

          let updated = html.replace(
            /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
            (_match, open: string, jsonText: string, close: string) => {
              const doc = JSON.parse(jsonText) as {'@graph'?: Array<{'@type'?: string; mainEntity?: unknown}>};
              const faqNode = doc['@graph']?.find((node) => node['@type'] === 'FAQPage');
              if (faqNode) {
                faqNode.mainEntity = entities;
              }
              return `${open}\n${JSON.stringify(doc, null, 2)}\n    ${close}`;
            }
          );

          const dlItems = faq.ar
            .map((item) => `            <dt>${escapeHtml(item.q)}</dt>\n            <dd>${escapeHtml(item.a)}</dd>`)
            .join('\n');

          updated = updated.replace(
            /(<dl data-faq-source="single">)[\s\S]*?(<\/dl>)/,
            `$1\n${dlItems}\n          $2`
          );

          return updated;
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
