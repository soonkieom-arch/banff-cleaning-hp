import { createClient } from '@supabase/supabase-js';

export default async function handler(req: any, res: any) {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!supabaseUrl || !serviceRoleKey || !adminPassword) {
    return res.status(500).json({ error: '서버 환경변수가 설정되지 않았습니다.' });
  }

  const providedPassword = req.headers['x-admin-password'];
  if (!providedPassword || providedPassword !== adminPassword) {
    return res.status(401).json({ error: '관리자 비밀번호가 올바르지 않습니다.' });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);

  try {
    if (req.method === 'POST') {
      const { action } = req.body || {};

      // 1) 비밀번호 확인
      if (action === 'verify') {
        return res.status(200).json({ ok: true });
      }

      // 2) 이미지 업로드 (Base64 -> Supabase Storage)
      if (action === 'upload') {
        const { fileName, fileType, base64Data } = req.body;
        if (!fileName || !base64Data) {
          return res.status(400).json({ error: '이미지 데이터가 없습니다.' });
        }
        const safeName = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
        const buffer = Buffer.from(base64Data, 'base64');

        const { error: uploadError } = await supabase.storage
          .from('blog-images')
          .upload(safeName, buffer, {
            contentType: fileType || 'image/jpeg',
            upsert: false,
          });

        if (uploadError) {
          return res.status(400).json({ error: uploadError.message });
        }

        const { data: publicData } = supabase.storage
          .from('blog-images')
          .getPublicUrl(safeName);

        return res.status(200).json({ url: publicData.publicUrl });
      }

      // 3) 게시글 등록 또는 수정
      const { id, slug, title, summary, content, cover_image, tags, created_at } = req.body;
      if (!slug || !title || !summary || !content) {
        return res.status(400).json({ error: '제목, 슬러그, 요약문, 본문은 필수 입력 항목입니다.' });
      }

      const cleanSlug = slug
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9가-힣-_]+/g, '-')
        .replace(/^-+|-+$/g, '');

      const payload: Record<string, any> = {
        slug: cleanSlug,
        title: title.trim(),
        summary: summary.trim(),
        content,
        cover_image: cover_image?.trim() || null,
        tags: Array.isArray(tags) ? tags : [],
        updated_at: new Date().toISOString(),
      };

      if (created_at) {
        payload.created_at = new Date(created_at).toISOString();
      }

      if (id) {
        const { data, error } = await supabase
          .from('posts')
          .update(payload)
          .eq('id', id)
          .select()
          .single();
        if (error) return res.status(400).json({ error: error.message });
        return res.status(200).json({ post: data });
      } else {
        const { data, error } = await supabase
          .from('posts')
          .insert([payload])
          .select()
          .single();
        if (error) return res.status(400).json({ error: error.message });
        return res.status(200).json({ post: data });
      }
    }

    // 4) 게시글 삭제
    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (!id) return res.status(400).json({ error: '삭제할 글 ID가 필요합니다.' });

      const { error } = await supabase.from('posts').delete().eq('id', id);
      if (error) return res.status(400).json({ error: error.message });
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: '허용되지 않은 요청 방식입니다.' });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || '서버 내부 오류' });
  }
}