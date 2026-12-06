import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

function escapeHtml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

  if (slug && supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data: post } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .single();

    if (post) {
      const pageUrl = `https://banffcleaning.co.kr/blog/${encodeURIComponent(post.slug)}`;
      const pageTitle = `${post.title} | 밴프클리닝 케어 가이드`;
      const pageDesc = post.summary;
      const pageImage = post.cover_image || 'https://banffcleaning.co.kr/images/logo-banff.jpg';

      const articleJsonLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.summary,
        image: [pageImage],
        datePublished: post.created_at,
        dateModified: post.updated_at || post.created_at,
        author: {
          '@type': 'Organization',
          name: '밴프클리닝 (BANFF CLEANING)',
          url: 'https://banffcleaning.co.kr',
        },
        publisher: {
          '@type': 'Organization',
          name: '밴프클리닝 (BANFF CLEANING)',
          logo: {
            '@type': 'ImageObject',
            url: 'https://banffcleaning.co.kr/images/logo-banff.jpg',
          },
        },
        mainEntityOfPage: pageUrl,
      });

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
        );
    }
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(html);
}