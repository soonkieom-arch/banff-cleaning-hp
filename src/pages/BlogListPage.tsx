import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Tag, ArrowRight, BookOpen, MessageCircle, Phone } from 'lucide-react';
import { Header } from '../components/Header';
import { MobileFloatingBar } from '../components/MobileFloatingBar';
import { supabase, type BlogPost } from '../lib/supabase';
import { SITE_CONFIG } from '../data/banffData';

export function BlogListPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = '케어 가이드 & 작업 후기 | 밴프클리닝 (BANFF CLEANING)';

    async function fetchPosts() {
      const { data } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });
      setPosts(data || []);
      setLoading(false);
    }

    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-banff-navy pb-16 md:pb-0">
      <Header />

      <main className="flex-1">
        {/* 상단 배너 */}
        <section className="bg-gradient-to-b from-banff-mint/40 via-banff-ice to-white py-12 sm:py-16 border-b border-banff-mint/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-banff-navy text-banff-mint text-xs font-extrabold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>BANFF CARE GUIDE & FIELD LOG</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-banff-navy mt-3">
              밴프클리닝 케어 가이드 · 작업 후기
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              매트리스·소파 얼룩 관리법부터 강아지·고양이 소변 냄새 제거 바이오 공정까지, 실제 현장 데이터와 전문 관리 노하우를 공유합니다.
            </p>
          </div>
        </section>

        {/* 게시글 목록 */}
        <section className="py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {loading ? (
              <div className="text-center py-16 text-slate-500 font-bold">
                케어 가이드를 불러오는 중입니다...
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-16 bg-banff-ice/60 rounded-3xl border border-banff-mint p-8 max-w-xl mx-auto">
                <p className="text-lg font-extrabold text-banff-navy">
                  첫 번째 케어 가이드를 준비하고 있습니다.
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  급하신 매트리스·소파·반려동물 오염 상담은 카카오톡 또는 전화로 즉시 도와드리겠습니다.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
                  <a
                    href={SITE_CONFIG.kakaoChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-banff-coral text-white font-extrabold text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>카톡 1분 사진 견적</span>
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-banff-navy text-white font-bold text-sm"
                  >
                    <Phone className="w-4 h-4 text-banff-mint" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-banff-sky hover:shadow-lg transition-all"
                  >
                    <div>
                      <Link to={`/blog/${post.slug}`} className="block overflow-hidden bg-banff-ice h-48">
                        {post.cover_image ? (
                          <img
                            src={post.cover_image}
                            alt={post.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-banff-sky font-extrabold text-sm">
                            BANFF CLEANING CARE GUIDE
                          </div>
                        )}
                      </Link>

                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                          <Calendar className="w-3.5 h-3.5 text-banff-sky" />
                          <time dateTime={post.created_at}>
                            {new Date(post.created_at).toLocaleDateString('ko-KR')}
                          </time>
                        </div>

                        <Link to={`/blog/${post.slug}`}>
                          <h2 className="text-lg font-extrabold text-banff-navy hover:text-banff-sky transition-colors line-clamp-2">
                            {post.title}
                          </h2>
                        </Link>

                        <p className="text-sm text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                          {post.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {(post.tags || []).slice(0, 2).map((tag, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-banff-ice text-banff-sky text-xs font-bold"
                          >
                            <Tag className="w-3 h-3" />
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-banff-navy hover:text-banff-coral shrink-0"
                      >
                        <span>자세히 보기</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <MobileFloatingBar />
    </div>
  );
}