import { getSupabase } from '../supabase/client';

export async function uploadFile(bucket: string, path: string, file: File) {
  return getSupabase().storage.from(bucket).upload(path, file, { upsert: true });
}

export function getPublicUrl(bucket: string, path: string) {
  return getSupabase().storage.from(bucket).getPublicUrl(path).data.publicUrl;
}
