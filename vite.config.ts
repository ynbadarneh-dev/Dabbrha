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

function replaceMetaAndLinks(
  baseHtml: string,
  opts: {
    langAttr: string;
    dirAttr: string;
    title: string;
    desc: string;
    canonicalUrl: string;
    enUrl: string;
    arUrl: string;
    ogLocale: string;
    ogLocaleAlt: string;
    schema?: unknown;
    staticBody?: string;
  }
): string {
  let out = baseHtml;
  out = out.replace(
    /<html lang="[^"]*" dir="[^"]*" class="dark">/,
    `<html lang="${opts.langAttr}" dir="${opts.dirAttr}" class="dark">`
  );
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(opts.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(opts.desc)}" />`
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${opts.canonicalUrl}" />`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="en" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="en" href="${opts.enUrl}" />`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="ar" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="ar" href="${opts.arUrl}" />`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="x-default" href="${opts.enUrl}" />`
  );
  out = out.replace(
    /<meta property="og:url" content="[\s\S]*?" \/>/,
    `<meta property="og:url" content="${opts.canonicalUrl}" />`
  );
  out = out.replace(
    /<meta property="og:title" content="[\s\S]*?" \/>/,
    `<meta property="og:title" content="${escapeHtml(opts.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(opts.desc)}" />`
  );
  out = out.replace(
    /<meta property="og:locale" content="[^"]*" \/>/,
    `<meta property="og:locale" content="${opts.ogLocale}" />`
  );
  out = out.replace(
    /<meta property="og:locale:alternate" content="[^"]*" \/>/,
    `<meta property="og:locale:alternate" content="${opts.ogLocaleAlt}" />`
  );
  out = out.replace(
    /<meta name="twitter:title" content="[\s\S]*?" \/>/,
    `<meta name="twitter:title" content="${escapeHtml(opts.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(opts.desc)}" />`
  );

  if (opts.schema) {
    out = out.replace(
      /(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/,
      `$1\n${JSON.stringify(opts.schema, null, 2)}\n    $2`
    );
  }
  if (opts.staticBody) {
    out = out.replace(
      /<div id="root">[\s\S]*?<\/div>\s*(?=<script type="module")/,
      `${opts.staticBody}\n    `
    );
  }
  return out;
}

function buildProjectsSchema(url: string, title: string, desc: string, lang: 'en' | 'ar') {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description: desc,
        inLanguage: lang,
        isPartOf: {'@id': 'https://dabbrha.agency/#website'},
      },
      {
        '@type': 'ItemList',
        name: lang === 'ar' ? 'مشاريع dabbrha الهندسية (محمية بـ NDA)' : 'dabbrha Engineered Systems (NDA Protected)',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name:
              lang === 'ar'
                ? 'منصة مزادات إلكترونية متكاملة متعددة التجار (+500 منتج)'
                : 'Multi-Vendor Online Auctions & E-Commerce Operations Platform (500+ Products)',
            description:
              lang === 'ar'
                ? 'نظام مزادات مخصص بقواعد ديناميكية وربط مع الدفع والتوصيل عبر Supabase/PostgreSQL و n8n/Make.com.'
                : 'Custom auction operations platform with dynamic bidding rules, Supabase/PostgreSQL, n8n/Make.com automation, and payment/courier integrations.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name:
              lang === 'ar'
                ? 'مساعد استقبال ذكي وإدارة حالات لعيادة تخصصية في عمّان (MVP)'
                : 'AI Reception Assistant & Case Triage MVP for a Specialty Clinic in Amman, Jordan',
            description:
              lang === 'ar'
                ? 'موجه رسائل ذكي عبر Telegram / WhatsApp لقاعدة معرفة العيادة وحجز المواعيد والتصعيد مع RBAC.'
                : '24/7 Telegram/WhatsApp AI router handling clinic FAQ RAG, calendar booking, and RBAC staff escalation.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name:
              lang === 'ar'
                ? 'نظام أتمتة وتنسيق لاستيراد وتوزيع المواد الغذائية (FMCG)'
                : 'Automation & Coordination Architecture for Food Import & Distribution (FMCG)',
            description:
              lang === 'ar'
                ? 'توحيد البيانات في APIs ومسارات n8n/Make.com والتحقق الخلفي وتنبيهات النواقص المبكرة.'
                : 'Unified APIs, n8n/Make.com pipelines, backend validation, and early inventory shortage alerts.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name:
              lang === 'ar'
                ? 'بنية تحتية لأتمتة دورة الطلبات ولوحة قيادة تنفيذية (+500 معاملة متزامنة)'
                : 'Order Lifecycle Automation & Executive BI Dashboard Infrastructure (500+ Concurrent Tx)',
            description:
              lang === 'ar'
                ? 'اجتياز اختبار 500+ معاملة متزامنة، تقليص زمن المعالجة 85%، وخفض الأخطاء لقرابة 0% مع Power BI و RBAC/RLS.'
                : 'Stress-tested for 500+ concurrent transactions, cutting processing time by 85% and near-0% errors with Power BI and RBAC/RLS.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name:
              lang === 'ar'
                ? 'نظام أتمتة تعليمي ووكلاء متابعة للطلاب والمعلمين في تبوك، السعودية'
                : 'EdTech Automation & Dual AI Agents for Schools in Tabuk, Saudi Arabia',
            description:
              lang === 'ar'
                ? 'ربط الموقع بمنصة التعليم الإلكتروني السعودية مع شات بوت لكل طالب ووكيل AI لكل معلم.'
                : 'Integration bridge with the Saudi e-learning platform providing dedicated student chatbots and per-teacher AI follow-up agents.',
          },
          {
            '@type': 'ListItem',
            position: 6,
            item: {
              '@type': 'ScholarlyArticle',
              name:
                lang === 'ar'
                  ? 'إطار تدقيق واختبار موثوقية نماذج الذكاء الاصطناعي (6,980 محاكاة)'
                  : 'Automated Reliability & Calibration Auditing Framework for LLMs (6,980 Simulation Trials)',
              url: 'https://zenodo.org/records/24899686',
              sameAs: 'https://zenodo.org/records/24899686',
              description:
                lang === 'ar'
                  ? 'إطار تدقيق آلي بلغة Python لتقييم 6,980 تجربة محاكاة لنماذج Qwen2.5-3B و 7B على بيانات البطالة الأردنية (2020-2021).'
                  : 'Automated Python auditing framework evaluating 6,980 trials across Qwen2.5-3B-Instruct and Qwen2.5-7B-Instruct on Jordan quarterly unemployment data (2020-2021).',
            },
          },
        ],
      },
    ],
  };
}

function buildProjectsStaticBody(desc: string): string {
  return `<div id="root">
      <main lang="en">
        <header>
          <h1>Our Projects | dabbrha (دبّرها) — NDA-Protected Operational Systems Across Jordan &amp; Saudi Arabia</h1>
          <p>${escapeHtml(desc)}</p>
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
      // Generates dedicated static HTML entrypoints for /projects/, /ar/, and /ar/projects/ with HTTP 200 SEO & Schema.
      {
        name: 'generate-static-routes-html',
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

          const projectsEnTitle =
            'Our Projects | dabbrha — Custom Operational Systems & AI Automation (NDA)';
          const projectsEnDesc =
            'Explore 6 production operational architectures engineered by dabbrha across Jordan and Saudi Arabia: multi-vendor auctions, clinic AI triage in Amman, FMCG imports, SME BI, Tabuk EdTech, and published AI reliability research.';
          const projectsDir = path.join(distDir, 'projects');
          fs.mkdirSync(projectsDir, {recursive: true});
          fs.writeFileSync(
            path.join(projectsDir, 'index.html'),
            replaceMetaAndLinks(baseHtml, {
              langAttr: 'en',
              dirAttr: 'ltr',
              title: projectsEnTitle,
              desc: projectsEnDesc,
              canonicalUrl: 'https://dabbrha.agency/projects/',
              enUrl: 'https://dabbrha.agency/projects/',
              arUrl: 'https://dabbrha.agency/ar/projects/',
              ogLocale: 'en_US',
              ogLocaleAlt: 'ar_JO',
              schema: buildProjectsSchema(
                'https://dabbrha.agency/projects/',
                projectsEnTitle,
                projectsEnDesc,
                'en'
              ),
              staticBody: buildProjectsStaticBody(projectsEnDesc),
            }),
            'utf-8'
          );

          const arHomeTitle =
            'dabbrha | هندسة الأنظمة التشغيلية المخصصة والأتمتة وتحليل البيانات في عمّان';
          const arHomeDesc =
            'وكالة dabbrha تبني أنظمة تشغيلية مخصصة بالكامل (100% Custom) تجمع الأتمتة، ووكلاء الذكاء الاصطناعي، وتحليلات البيانات اللحظية للشركات والعيادات في الأردن لإيقاف الاستنزاف الصامت.';
          const arDir = path.join(distDir, 'ar');
          fs.mkdirSync(arDir, {recursive: true});
          fs.writeFileSync(
            path.join(arDir, 'index.html'),
            replaceMetaAndLinks(baseHtml, {
              langAttr: 'ar',
              dirAttr: 'rtl',
              title: arHomeTitle,
              desc: arHomeDesc,
              canonicalUrl: 'https://dabbrha.agency/ar/',
              enUrl: 'https://dabbrha.agency/',
              arUrl: 'https://dabbrha.agency/ar/',
              ogLocale: 'ar_JO',
              ogLocaleAlt: 'en_US',
            }),
            'utf-8'
          );

          const arProjectsTitle =
            'مشاريعنا | dabbrha — أنظمة تشغيلية وأتمتة ووكلاء ذكاء اصطناعي (NDA)';
          const arProjectsDesc =
            'استعرض 6 مشاريع وبنى تحتية حقيقية هندستها dabbrha في الأردن والسعودية: منصات مزادات، وكلاء ذكاء اصطناعي للعيادات والتعليم في تبوك، وأتمتة الاستيراد والتشغيل.';
          const arProjectsDir = path.join(arDir, 'projects');
          fs.mkdirSync(arProjectsDir, {recursive: true});
          fs.writeFileSync(
            path.join(arProjectsDir, 'index.html'),
            replaceMetaAndLinks(baseHtml, {
              langAttr: 'ar',
              dirAttr: 'rtl',
              title: arProjectsTitle,
              desc: arProjectsDesc,
              canonicalUrl: 'https://dabbrha.agency/ar/projects/',
              enUrl: 'https://dabbrha.agency/projects/',
              arUrl: 'https://dabbrha.agency/ar/projects/',
              ogLocale: 'ar_JO',
              ogLocaleAlt: 'en_US',
              schema: buildProjectsSchema(
                'https://dabbrha.agency/ar/projects/',
                arProjectsTitle,
                arProjectsDesc,
                'ar'
              ),
              staticBody: buildProjectsStaticBody(arProjectsDesc),
            }),
            'utf-8'
          );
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
