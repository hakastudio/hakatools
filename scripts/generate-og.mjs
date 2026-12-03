import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const { ImageResponse } = require('../node_modules/next/dist/compiled/@vercel/og/index.node.js');

const ROOT = process.cwd();
const FONT_PATH = path.join(ROOT, 'node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf');
const fontData = fs.readFileSync(FONT_PATH);

function loadTsModule(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const mod = { exports: {} };
  const localRequire = (id) => {
    if (id.startsWith('.')) return loadTsModule(path.join(path.dirname(relPath), id));
    return require(id);
  };
  new Function('exports', 'require', 'module', transpiled)(mod.exports, localRequire, mod);
  return mod.exports;
}

const { TOOLS_LIST, CATEGORIES } = loadTsModule('src/lib/tools-data.ts');
const { BLOG_POSTS } = loadTsModule('src/lib/blog-data.ts');

const CATEGORY_LABELS = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));

const el = (type, props, ...children) => ({
  type,
  props: {
    ...props,
    children: children.length === 0 ? undefined : children.length === 1 ? children[0] : children,
  },
});

function truncateText(str, max) {
  if (!str) return '';
  const clean = str.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

async function renderCardToPng(outFile, { badge, title, subtitle, footerLeft, footerRight }) {
  const titleLen = title.length;
  const titleFontSize = titleLen > 62 ? 42 : titleLen > 38 ? 50 : 58;

  const tree = el(
    'div',
    {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 64px',
        background: 'linear-gradient(135deg, #090d14 0%, #111827 55%, #1c1917 100%)',
        color: '#f8fafc',
        fontFamily: 'Geist',
        position: 'relative',
      },
    },
    // Top Row: Brand + Pill Badge
    el(
      'div',
      {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        },
      },
      el(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          },
        },
        el(
          'div',
          {
            style: {
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #ea580c 0%, #f59e0b 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              fontWeight: 700,
              color: '#ffffff',
            },
          },
          'H'
        ),
        el(
          'div',
          { style: { display: 'flex', alignItems: 'baseline', gap: '4px' } },
          el(
            'span',
            { style: { fontSize: '30px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.5px' } },
            'HakaTools'
          ),
          el(
            'span',
            { style: { fontSize: '26px', fontWeight: 700, color: '#fb923c' } },
            '.net'
          )
        )
      ),
      el(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            padding: '10px 22px',
            borderRadius: '999px',
            backgroundColor: 'rgba(234, 88, 12, 0.16)',
            border: '1px solid rgba(251, 146, 60, 0.45)',
            color: '#fdba74',
            fontSize: '20px',
            fontWeight: 700,
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
          },
        },
        badge
      )
    ),
    // Center Row: Title & Subtitle
    el(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          maxWidth: '1040px',
        },
      },
      el(
        'div',
        {
          style: {
            fontSize: `${titleFontSize}px`,
            fontWeight: 700,
            lineHeight: 1.15,
            color: '#ffffff',
            letterSpacing: '-1px',
          },
        },
        truncateText(title, 95)
      ),
      el(
        'div',
        {
          style: {
            fontSize: '26px',
            lineHeight: 1.45,
            color: '#cbd5e1',
          },
        },
        truncateText(subtitle, 150)
      )
    ),
    // Bottom Row: Privacy & Domain Pills
    el(
      'div',
      {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '24px',
          borderTop: '1px solid rgba(148, 163, 184, 0.22)',
          width: '100%',
        },
      },
      el(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '21px',
            color: '#fb923c',
            fontWeight: 600,
          },
        },
        footerLeft
      ),
      el(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            padding: '8px 18px',
            borderRadius: '10px',
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            fontSize: '20px',
            color: '#e2e8f0',
          },
        },
        footerRight
      )
    )
  );

  const response = new ImageResponse(tree, {
    width: 1200,
    height: 630,
    fonts: [{ name: 'Geist', data: fontData, style: 'normal', weight: 400 }],
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, buffer);
}

async function main() {
  // 1. Site root default card
  await renderCardToPng(path.join(ROOT, 'public/og-image.png'), {
    badge: `${TOOLS_LIST.length}+ Free Online Tools`,
    title: 'Fast Privacy-First Micro-Tools & PDF Suite',
    subtitle:
      'Compress PDF, PDF to JPG, Sign PDF, ATS Resume Builder, JSON Formatter, QRIS, and 49+ client-side utilities.',
    footerLeft: '100% Client-Side • Zero Server Uploads',
    footerRight: 'hakatools.net',
  });

  // 2. Blog index card
  await renderCardToPng(path.join(ROOT, 'public/og/blog.png'), {
    badge: 'Blog & Guides',
    title: 'Digital Productivity, PDF Workflows & Privacy Guides',
    subtitle:
      'Step-by-step tutorials covering client-side PDF editing, ATS resumes, web performance, and cybersecurity.',
    footerLeft: `${BLOG_POSTS.length} Practical Articles`,
    footerRight: 'hakatools.net/blog',
  });

  // 3. Tools catalog card
  await renderCardToPng(path.join(ROOT, 'public/og/tools.png'), {
    badge: 'Tools Catalog',
    title: `Explore ${TOOLS_LIST.length}+ Free Browser-Based Utilities`,
    subtitle:
      'Instant PDF tools, converters, text utilities, developer helpers, calculators, and security generators.',
    footerLeft: 'Runs Locally in Browser Memory',
    footerRight: 'hakatools.net/tools',
  });

  // 4. Per-tool cards
  for (const tool of TOOLS_LIST) {
    await renderCardToPng(path.join(ROOT, `public/og/tools/${tool.slug}.png`), {
      badge: CATEGORY_LABELS[tool.category] || 'Online Tool',
      title: tool.englishName || tool.name,
      subtitle: tool.englishDescription || tool.description,
      footerLeft: '100% Client-Side • Free & Instant',
      footerRight: `hakatools.net/tools/${tool.slug}`,
    });
  }

  // 5. Per-blog article cards
  for (const post of BLOG_POSTS) {
    await renderCardToPng(path.join(ROOT, `public/og/blog/${post.slug}.png`), {
      badge: post.categoryEn || post.category,
      title: post.titleEn || post.title,
      subtitle: post.excerptEn || post.excerpt,
      footerLeft: `${post.readTimeEn || post.readTime} • HakaTools Editorial`,
      footerRight: 'hakatools.net/blog',
    });
  }

  console.log(`Generated OG PNGs: 3 core + ${TOOLS_LIST.length} tools + ${BLOG_POSTS.length} blog posts.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
