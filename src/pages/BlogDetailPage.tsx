import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, Tag, ArrowLeft, MessageCircle, Phone, FileText } from 'lucide-react';
import { Header } from '../components/Header';
import { MobileFloatingBar } from '../components/MobileFloatingBar';
import { supabase, type BlogPost } from '../lib/supabase';
import { SITE_CONFIG } from '../data/banffData';

// 마크다운 이미지(![설명](URL)) 및 소제목(## ), 줄바꿈을 깔끔하게 렌더링
function renderFormattedContent(content: string) {
  const blocks = content.split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      return (
        <figure key={idx} className="my-6 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
          <img src={imgMatch[2]} alt={imgMatch[1] || '현장 케어 사진'} className="w-full max-h-[520px] object-cover" />
          {imgMatch[1] && (
            <figcaption className="px-4 py-2.5 text-xs font-bold text-slate-600 text-center">
              {imgMatch[1]}
            </figcaption>
          )}
        </figure>
      );
    }

    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={idx} className="text-lg sm:text-xl font-extrabold text-banff-navy mt-7 mb-2.5">
          {trimmed.replace(/^###\s+/, '')}
        </h3>
      );
    }

    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={idx} className="text-xl sm:text-2xl font-extrabold text-banff-navy mt-8 mb-3 pb-2 border-b border-banff-mint">
          {trimmed.replace(/^##\s+/, '')}
        </h2>
      );
    }

    return (
      <p key={idx} className="text-base text-slate-700 leading-[1.85] whitespace-pre-line my-4">
        {trimmed}
      </p>
    );
  });
}

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      if (!slug) return;
      const { data } = await supabase
        .from('posts')
        .select('*')
        .eq('slug', slug)
        .single();

      if (data) {
        setPost(data);
        document.title = `${data.title} | 밴프클리닝`;
      }
      setLoading(false);
    }
    loadPost();
  }, [slug]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-banff-navy pb-16 md:pb-0">
      <Header />

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-banff-sky hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>케어 가이드 목록으로 돌아가기</span>
          </Link>

          {loading ? (
            <div className="py-20 text-center text-slate-500 font-bold">글을 불러오는 중입니다...</div>
          ) : !post ? (
            <div className="py-20 text-center">
              <h1 className="text-2xl font-extrabold text-banff-navy">요청하신 글을 찾을 수 없습니다.</h1>
              <Link
                to="/blog"
                className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-banff-navy text-white font-bold text-sm"
              >
                목록으로 이동
              </Link>
            </div>
          ) : (
            <article>
              <header className="pb-6 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {(post.tags || []).map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-banff-ice text-banff-sky text-xs font-extrabold"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 ml-auto">
                    <Calendar className="w-3.5 h-3.5" />
                    <time dateTime={post.created_at}>
                      {new Date(post.created_at).toLocaleDateString('ko-KR')}
                    </time>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-banff-navy leading-tight">
                  {post.title}
                </h1>

                <p className="mt-4 p-4 rounded-2xl bg-banff-ice/70 border border-banff-mint text-sm sm:text-base text-slate-700 leading-relaxed">
                  {post.summary}
                </p>
              </header>

              {post.cover_image && (
                <div className="my-6 rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="w-full max-h-[480px] object-cover"
                  />
                </div>
              )}

              {/* 본문 콘텐츠 */}
              <div className="mt-6">{renderFormattedContent(post.content)}</div>

              {/* 글 하단 상담 전환 배너 */}
              <aside className="mt-12 p-6 sm:p-8 rounded-3xl bg-banff-navy text-white shadow-xl">
                <span className="text-xs font-extrabold uppercase tracking-wider text-banff-mint">
                  SEOUL · INCHEON · GYEONGGI
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
                  우리 집 매트리스·소파도 전문가 케어가 필요하신가요?
                </h2>
                <p className="text-sm text-slate-200 mt-2">
                  오염 부위 사진을 보내주시면 정찰제 기준 정확한 견적과 방문 가능 일정을 30분 이내 안내해 드립니다.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mt-5">
                  <a
                    href={SITE_CONFIG.kakaoChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-banff-coral text-white font-extrabold text-sm sm:text-base hover:opacity-95"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>카톡 1분 사진 견적</span>
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-white text-banff-navy font-extrabold text-sm sm:text-base hover:bg-banff-ice"
                  >
                    <Phone className="w-4 h-4 text-banff-sky" />
                    <span>{SITE_CONFIG.phoneDisplay} 상담</span>
                  </a>
                  <Link
                    to="/#quote"
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl border border-banff-mint text-banff-mint font-bold text-sm hover:bg-white/10"
                  >
                    <FileText className="w-4 h-4" />
                    <span>온라인 견적</span>
                  </Link>
                </div>
              </aside>
            </article>
          )}
        </div>
      </main>

      <MobileFloatingBar />
    </div>
  );
}