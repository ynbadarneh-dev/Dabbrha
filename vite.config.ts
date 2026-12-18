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

function buildProjectsHtml(baseHtml: string): string {
  const projectsTitle = 'Our Projects | dabbrha — Custom Operational Systems & AI Automation (NDA)';
  const projectsDesc =
    'Explore 6 production operational architectures engineered by dabbrha across Jordan and Saudi Arabia: multi-vendor auctions, clinic AI triage in Amman, FMCG imports, SME BI, Tabuk EdTech, and published AI reliability research.';
  const projectsUrl = 'https://dabbrha.agency/projects/';

  const projectsSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://dabbrha.agency/projects/#webpage',
        url: projectsUrl,
        name: projectsTitle,
        description: projectsDesc,
        inLanguage: ['en', 'ar'],
        isPartOf: {'@id': 'https://dabbrha.agency/#website'},
      },
      {
        '@type': 'ItemList',
        name: 'dabbrha Engineered Systems (NDA Protected)',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Multi-Vendor Online Auctions & E-Commerce Operations Platform (500+ Products)',
            description:
              'Custom auction operations platform with dynamic bidding rules, Supabase/PostgreSQL, n8n/Make.com automation, and payment/courier integrations.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'AI Reception Assistant & Case Triage MVP for a Specialty Clinic in Amman, Jordan',
            description:
              '24/7 Telegram/WhatsApp AI router handling clinic FAQ RAG, calendar booking, and RBAC staff escalation.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Automation & Coordination Architecture for Food Import & Distribution (FMCG)',
            description:
              'Unified APIs, n8n/Make.com pipelines, backend validation, and early inventory shortage alerts.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Order Lifecycle Automation & Executive BI Dashboard Infrastructure (500+ Concurrent Tx)',
            description:
              'Stress-tested for 500+ concurrent transactions, cutting processing time by 85% and near-0% errors with Power BI and RBAC/RLS.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'EdTech Automation & Dual AI Agents for Schools in Tabuk, Saudi Arabia',
            description:
              'Integration bridge with the Saudi e-learning platform providing dedicated student chatbots and per-teacher AI follow-up agents.',
          },
          {
            '@type': 'ListItem',
            position: 6,
            item: {
              '@type': 'ScholarlyArticle',
              name: 'Automated Reliability & Calibration Auditing Framework for LLMs (6,980 Simulation Trials)',
              url: 'https://zenodo.org/records/24899686',
              sameAs: 'https://zenodo.org/records/24899686',
              description:
                'Automated Python auditing framework evaluating 6,980 trials across Qwen2.5-3B-Instruct and Qwen2.5-7B-Instruct on Jordan quarterly unemployment data (2020-2021).',
            },
          },
        ],
      },
    ],
  };

  const staticBody = `<div id="root">
      <main lang="en">
        <header>
          <h1>Our Projects | dabbrha (دبّرها) — NDA-Protected Operational Systems Across Jordan &amp; Saudi Arabia</h1>
          <p>${escapeHtml(projectsDesc)}</p>
        </header>
        <section>
          <h2>Selected Systems (NDA Protected)</h2>
          <ol>
            <li><strong>Multi-Vendor Online Auctions Platform (Jordan · NDA):</strong> Automated bidding, payments, and delivery across 500+ products using PostgreSQL/Supabase and n8n/Make.com.</li>
            <li><strong>Specialty Clinic AI Reception &amp; Triage MVP (Amman, Jordan · NDA):</strong> 24/7 three-track AI router for FAQ RAG, calendar booking, and RBAC staff escalation.</li>
            <li><strong>Food Import &amp; Distribution Automation (FMCG · NDA):</strong> Unified APIs, backend validation, and inventory shortage alerts.</li>
            <li><strong>SME Order Automation &amp; Executive BI (NDA):</strong> Stress-tested for 500+ concurrent transactions, -85% processing time, near-0% errors, RBAC/RLS &amp; Power BI.</li>
            <li><strong>EdTech Automation &amp; AI Agents (Tabuk, Saudi Arabia · NDA):</strong> Saudi e-learning platform integration with student bots and per-teacher AI follow-up agents.</li>
            <li><strong>Independent Applied AI Reliability Research (Zenodo):</strong> 6,980-trial Python audit on Qwen2.5-3B &amp; 7B (<a href="https://zenodo.org/records/24899686">https://zenodo.org/records/24899686</a>).</li>
          </ol>
        </section>
        <section lang="ar" dir="rtl">
          <h2>مشاريعنا والأنظمة الهندسية — dabbrha (محمية بـ NDA)</h2>
          <ol>
            <li><strong>منصة مزادات إلكترونية متعددة التجار:</strong> أتمتة المزادات والدفع والتوصيل لأكثر من 500 منتج (Supabase / PostgreSQL و n8n / Make.com).</li>
            <li><strong>مساعد استقبال ذكي لعيادة تخصصية في عمّان (MVP):</strong> توجيه رسائل المرضى 24/7 عبر 3 مسارات (معرفة، حجز تقويم، تصعيد بصلاحيات RBAC).</li>
            <li><strong>نظام أتمتة استيراد وتوزيع المواد الغذائية (FMCG):</strong> توحيد APIs والتحقق الخلفي وتنبيهات النواقص.</li>
            <li><strong>أتمتة دورة الطلبات ولوحة قيادة تنفيذية (SMEs):</strong> اجتياز 500+ معاملة متزامنة، تقليص الزمن 85%، وخفض الأخطاء لقرابة 0%.</li>
            <li><strong>نظام أتمتة تعليمي ووكلاء ذكاء اصطناعي (تبوك، السعودية):</strong> ربط بمنصة التعليم السعودية مع شات بوت للطلاب ووكيل AI لكل معلم.</li>
            <li><strong>بحث مستقل لتدقيق موثوقية نماذج AI:</strong> تقييم 6,980 تجربة محاكاة لنماذج Qwen2.5 على بيانات البطالة الأردنية (<a href="https://zenodo.org/records/24899686">Zenodo</a>).</li>
          </ol>
        </section>
      </main>
    </div>`;

  let out = baseHtml;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(projectsTitle)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(projectsDesc)}" />`
  );
  out = out.replace(
    /<link rel="canonical" href="https:\/\/dabbrha\.agency\/" \/>/,
    `<link rel="canonical" href="${projectsUrl}" />`
  );
  out = out.replaceAll(
    'href="https://dabbrha.agency/"',
    `href="${projectsUrl}"`
  );
  out = out.replace(
    /<meta property="og:url" content="[\s\S]*?" \/>/,
    `<meta property="og:url" content="${projectsUrl}" />`
  );
  out = out.replace(
    /<meta property="og:title" content="[\s\S]*?" \/>/,
    `<meta property="og:title" content="${escapeHtml(projectsTitle)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(projectsDesc)}" />`
  );
  out = out.replace(
    /<meta name="twitter:title" content="[\s\S]*?" \/>/,
    `<meta name="twitter:title" content="${escapeHtml(projectsTitle)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(projectsDesc)}" />`
  );
  out = out.replace(
    /(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/,
    `$1\n${JSON.stringify(projectsSchema, null, 2)}\n    $2`
  );
  out = out.replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<script type="module")/, `${staticBody}\n    `);
  return out;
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
      // Generates dist/projects/index.html so /projects/ returns HTTP 200 with dedicated SEO & Schema on GitHub Pages.
      {
        name: 'generate-projects-route-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const builtIndex = path.join(distDir, 'index.html');
          if (!fs.existsSync(builtIndex)) {
            return;
          }
          const baseHtml = fs.readFileSync(builtIndex, 'utf-8');
          const projectsDir = path.join(distDir, 'projects');
          fs.mkdirSync(projectsDir, {recursive: true});
          fs.writeFileSync(path.join(projectsDir, 'index.html'), buildProjectsHtml(baseHtml), 'utf-8');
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
