import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

function escapeHtml(str: string) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStaticContent(content: string) {
  return String(content || '')
    .split(/\n\n+/)
    .map((block) => {
      const t = block.trim();
      if (!t) return '';
      const imgMatch = t.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        return `<figure><img src="${escapeHtml(imgMatch[2])}" alt="${escapeHtml(imgMatch[1] || '현장 케어 사진')}" /></figure>`;
      }
      if (t.startsWith('### ')) return `<h3>${escapeHtml(t.replace(/^###\s+/, ''))}</h3>`;
      if (t.startsWith('## ')) return `<h2>${escapeHtml(t.replace(/^##\s+/, ''))}</h2>`;
      return `<p>${escapeHtml(t).replace(/\n/g, '<br />')}</p>`;
    })
    .join('\n');
}

export default async function handler(req: any, res: any) {
  const slug = Array.isArray(req.query?.slug) ? req.query.slug[0] : req.query?.slug;
  let html = '';

  try {
    html = fs.readFileSync(path.join(process.cwd(), 'dist', 'index.html'), 'utf-8');
  } catch {
    const fallbackRes = await fetch('https://banffcleaning.co.kr/index.html');
    html = await fallbackRes.text();
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;
  let post: any = null;

  if (slug && supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .single();
    post = data;
  }

  if (!post) {
    html = html
      .replace(/<title>.*?<\/title>/s, '<title>요청하신 글을 찾을 수 없습니다 (404) | 밴프클리닝</title>')
      .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s, '<link rel="canonical" href="https://banffcleaning.co.kr/404" />')
      .replace('</head>', '  <meta name="robots" content="noindex, nofollow" />\n  </head>')
      .replace(
        /<div id="root">[\s\S]*?<\/div>\s*(?=<noscript>|<script)/i,
        '<div id="root"><main style="max-width:640px;margin:60px auto;padding:24px;text-align:center;"><h1>404 - 요청하신 블로그 글을 찾을 수 없습니다</h1><p><a href="/blog">블로그 목록으로 이동</a></p></main></div>\n'
      );

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(404).send(html);
  }

  const pageUrl = `https://banffcleaning.co.kr/blog/${encodeURIComponent(post.slug)}`;
  const pageTitle = `${post.title} | 밴프클리닝 케어 가이드`;
  const pageDesc = post.summary || `${post.title} - 밴프클리닝 홈케어 관리 가이드`;
  const pageImage =
    post.cover_image && String(post.cover_image).startsWith('http')
      ? post.cover_image
      : 'https://banffcleaning.co.kr/og-banff.jpg';

  const articleJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: pageDesc,
    image: [pageImage],
    datePublished: post.created_at,
    dateModified: post.updated_at || post.created_at,
    author: {
      '@type': 'Organization',
      name: '밴프클리닝 (BANFF CLEANING)',
      url: 'https://banffcleaning.co.kr/',
    },
    publisher: {
      '@type': 'Organization',
      name: '밴프클리닝 (BANFF CLEANING)',
      logo: {
        '@type': 'ImageObject',
        url: 'https://banffcleaning.co.kr/og-banff.jpg',
      },
    },
    mainEntityOfPage: pageUrl,
  });

  const staticBody = `
    <main style="max-width:768px;margin:0 auto;padding:32px 20px;font-family:sans-serif;line-height:1.7;">
      <article>
        <header>
          <p><time datetime="${escapeHtml(post.created_at)}">${escapeHtml(String(post.created_at).split('T')[0])}</time></p>
          <h1>${escapeHtml(post.title)}</h1>
          <p>${escapeHtml(pageDesc)}</p>
        </header>
        ${post.cover_image ? `<img src="${escapeHtml(pageImage)}" alt="${escapeHtml(post.title)}" style="max-width:100%;height:auto;" />` : ''}
        <div>${renderStaticContent(post.content)}</div>
      </article>
    </main>
  `;

  html = html
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(pageTitle)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${escapeHtml(pageDesc)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
      `<link rel="canonical" href="${pageUrl}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/s,
      '<meta property="og:type" content="article" />'
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:url" content="${pageUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:description" content="${escapeHtml(pageDesc)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:image" content="${escapeHtml(pageImage)}" />`
    )
    .replace(
      '</head>',
      `  <script type="application/ld+json">${articleJsonLd}</script>\n  </head>`
    )
    .replace(
      /<div id="root">[\s\S]*?<\/div>\s*(?=<noscript>|<script)/i,
      `<div id="root">${staticBody}</div>\n`
    );

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  return res.status(200).send(html);
}
