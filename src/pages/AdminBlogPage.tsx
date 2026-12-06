import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Plus, Trash2, Edit3, ImagePlus, CheckCircle2, ExternalLink } from 'lucide-react';
import { supabase, type BlogPost } from '../lib/supabase';

export function AdminBlogPage() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);

  // 글 작성/수정 폼 상태
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [createdAt, setCreatedAt] = useState(() => new Date().toISOString().split('T')[0]);

  const loadPosts = async () => {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });
    setPosts(data || []);
  };

  useEffect(() => {
    if (authenticated) {
      loadPosts();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/admin-posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({ action: 'verify' }),
      });
      if (res.ok) {
        setAuthenticated(true);
      } else {
        setStatusMsg({ type: 'err', text: '관리자 비밀번호가 일치하지 않습니다.' });
      }
    } catch {
      setStatusMsg({ type: 'err', text: '서버 연결에 실패했습니다.' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSlug('');
    setSummary('');
    setContent('');
    setCoverImage('');
    setTagsInput('');
    setCreatedAt(new Date().toISOString().split('T')[0]);
  };

  const handleEditSelect = (post: BlogPost) => {
    setEditingId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setSummary(post.summary);
    setContent(post.content);
    setCoverImage(post.cover_image || '');
    setTagsInput((post.tags || []).join(', '));
    setCreatedAt(post.created_at.split('T')[0]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageUpload = async (file: File, target: 'cover' | 'content') => {
    setLoading(true);
    setStatusMsg(null);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Full = reader.result as string;
        const base64Data = base64Full.split(',')[1];

        const res = await fetch('/api/admin-posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-password': password,
          },
          body: JSON.stringify({
            action: 'upload',
            fileName: file.name,
            fileType: file.type,
            base64Data,
          }),
        });
        const data = await res.json();
        if (res.ok && data.url) {
          if (target === 'cover') {
            setCoverImage(data.url);
          } else {
            setContent((prev) => `${prev}\n\n![현장 케어 사진](${data.url})\n\n`);
          }
          setStatusMsg({ type: 'ok', text: '이미지가 업로드되었습니다.' });
        } else {
          setStatusMsg({ type: 'err', text: data.error || '이미지 업로드 실패' });
        }
        setLoading(false);
      };
      reader.readAsDataURL(file);
    } catch {
      setLoading(false);
      setStatusMsg({ type: 'err', text: '이미지 처리 중 오류가 발생했습니다.' });
    }
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg(null);

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      const res = await fetch('/api/admin-posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({
          id: editingId,
          slug,
          title,
          summary,
          content,
          cover_image: coverImage,
          tags,
          created_at: createdAt,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMsg({
          type: 'ok',
          text: editingId ? '게시글이 수정되었습니다!' : '새 게시글이 발행되었습니다!',
        });
        resetForm();
        await loadPosts();
      } else {
        setStatusMsg({ type: 'err', text: data.error || '저장에 실패했습니다.' });
      }
    } catch {
      setStatusMsg({ type: 'err', text: '네트워크 오류가 발생했습니다.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, postTitle: string) => {
    if (!window.confirm(`"${postTitle}" 글을 정말 삭제하시겠습니까?`)) return;
    setLoading(true);
    try {
      const res = await fetch('/api/admin-posts', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setStatusMsg({ type: 'ok', text: '게시글이 삭제되었습니다.' });
        if (editingId === id) resetForm();
        await loadPosts();
      }
    } finally {
      setLoading(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-banff-ice flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          aria-label="밴프클리닝 블로그 관리자 로그인"
          className="bg-white p-8 rounded-3xl border border-banff-mint shadow-xl max-w-md w-full space-y-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-banff-navy text-banff-mint flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-extrabold text-banff-navy">밴프클리닝 블로그 관리자</h1>
            <p className="text-xs text-slate-500 mt-1">
              관리자 및 AI 에이전트 전용 콘텐츠 발행 시스템
            </p>
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-extrabold text-banff-navy mb-1">
              관리자 비밀번호
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호를 입력하세요"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-banff-sky"
            />
          </div>

          {statusMsg && (
            <p role="alert" className="text-xs font-bold text-red-600 text-center">
              {statusMsg.text}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-banff-navy text-white font-extrabold text-sm hover:opacity-95"
          >
            {loading ? '확인 중...' : '관리자 로그인'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-banff-navy py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200">
          <div>
            <h1 className="text-xl font-extrabold text-banff-navy">
              밴프클리닝 블로그 콘텐츠 관리자
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              발행 즉시 /blog 목록 및 /sitemap.xml에 자동 반영됩니다.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/blog"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-banff-ice text-banff-navy font-bold text-xs border border-banff-mint"
            >
              <span>블로그 페이지 보기</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-200 text-slate-800 font-bold text-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>새 글 작성 모드</span>
              </button>
            )}
          </div>
        </div>

        {statusMsg && (
          <div
            data-admin-status={statusMsg.type}
            role="status"
            aria-live="polite"
            className={`p-4 rounded-2xl text-sm font-bold flex items-center gap-2 ${
              statusMsg.type === 'ok'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* 글 작성/수정 폼 */}
        <form
          onSubmit={handleSavePost}
          aria-label="블로그 게시글 작성 및 수정 양식"
          className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5"
        >
          <h2 className="text-lg font-extrabold text-banff-navy">
            {editingId ? '게시글 수정하기' : '새 케어 가이드 · 후기 작성'}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="post-title" className="block text-xs font-extrabold mb-1">
                글 제목 (Title) *
              </label>
              <input
                id="post-title"
                name="title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 고양이 소파 소변 얼룩과 지린내 완벽 제거 가이드"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label htmlFor="post-slug" className="block text-xs font-extrabold mb-1">
                고유 URL 주소 (Slug, 영문 하이픈 권장) *
              </label>
              <input
                id="post-slug"
                name="slug"
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="예: cat-urine-sofa-care"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="post-summary" className="block text-xs font-extrabold mb-1">
              요약문 (검색결과 설명 Description) *
            </label>
            <textarea
              id="post-summary"
              name="summary"
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="검색엔진과 목록 카드에 표시될 핵심 요약문 1~2문장을 입력하세요."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="post-cover" className="block text-xs font-extrabold mb-1">
                대표 이미지 URL (또는 우측 파일 업로드)
              </label>
              <div className="flex gap-2">
                <input
                  id="post-cover"
                  name="cover_image"
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <label className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-banff-ice border border-banff-mint text-banff-navy font-bold text-xs cursor-pointer shrink-0">
                  <ImagePlus className="w-4 h-4 text-banff-sky" />
                  <span>대표사진 올리기</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImageUpload(f, 'cover');
                    }}
                  />
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="post-date" className="block text-xs font-extrabold mb-1">
                작성일 *
              </label>
              <input
                id="post-date"
                name="created_at"
                type="date"
                required
                value={createdAt}
                onChange={(e) => setCreatedAt(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="post-tags" className="block text-xs font-extrabold mb-1">
              태그 (쉼표로 구분)
            </label>
            <input
              id="post-tags"
              name="tags"
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="예: 반려동물케어, 소파청소, 김포매트리스청소"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="post-content" className="block text-xs font-extrabold">
                본문 내용 (소제목은 ## 제목, 사진은 본문 사진 삽입 버튼 사용) *
              </label>
              <label className="inline-flex items-center gap-1 text-xs font-bold text-banff-sky cursor-pointer hover:underline">
                <ImagePlus className="w-3.5 h-3.5" />
                <span>본문에 사진 첨부</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImageUpload(f, 'content');
                  }}
                />
              </label>
            </div>
            <textarea
              id="post-content"
              name="content"
              rows={12}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="현장 진단 내용, 4단계 바이오 효소 및 습식 추출 과정, 관리 팁을 작성하세요."
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm leading-relaxed"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-banff-coral text-white font-extrabold text-base shadow-md hover:opacity-95"
          >
            {loading ? '저장 중...' : editingId ? '수정 내용 저장하기' : '블로그 게시글 발행하기'}
          </button>
        </form>

        {/* 발행된 글 목록 관리 */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
          <h2 className="text-lg font-extrabold text-banff-navy">
            발행된 게시글 목록 ({posts.length}건)
          </h2>

          {posts.length === 0 ? (
            <p className="text-sm text-slate-500">아직 등록된 글이 없습니다.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {posts.map((post) => (
                <div key={post.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <Link
                      to={`/blog/${post.slug}`}
                      target="_blank"
                      className="font-extrabold text-sm text-banff-navy hover:text-banff-sky"
                    >
                      {post.title}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      /blog/{post.slug} · {new Date(post.created_at).toLocaleDateString('ko-KR')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEditSelect(post)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-banff-ice text-banff-navy font-bold text-xs"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>수정</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id, post.title)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold text-xs"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>삭제</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}