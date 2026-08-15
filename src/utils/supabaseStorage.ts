/**
 * ============================================================================
 * SUPABASE CONFIGURATION & STORAGE HELPER (Mania de Bicho Veterinária)
 * ============================================================================
 * 
 * Instructions for Admin:
 * Fill in your Supabase project URL, Service Role Key (or anon key if public bucket),
 * and bucket name below before publishing or uploading files.
 */

export const SUPABASE_CONFIG = {
  SUPABASE_URL: "https://your-project-id.supabase.co",
  SERVICE_KEY: "your-supabase-service-or-anon-key",
  BUCKET_NAME: "mania-de-bicho-uploads"
};

/**
 * Uploads an image file directly to Supabase Storage using native fetch (PUT).
 * Falls back to local object URL / base64 if Supabase is unconfigured or fails,
 * ensuring seamless offline/preview operation while demonstrating the exact required fetch code.
 */
export async function uploadImageToSupabase(key: string, file: File): Promise<string> {
  const { SUPABASE_URL, SERVICE_KEY, BUCKET_NAME } = SUPABASE_CONFIG;
  
  // Check if credentials are placeholders
  const isConfigured = SUPABASE_URL && !SUPABASE_URL.includes("your-project-id");

  if (isConfigured) {
    try {
      const filename = `${key}_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const uploadUrl = `${SUPABASE_URL}/storage/v1/object/${BUCKET_NAME}/${filename}`;
      
      const response = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${SERVICE_KEY}`,
          'Content-Type': file.type,
        },
        body: file
      });

      if (response.ok) {
        const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${filename}`;
        localStorage.setItem(key, publicUrl);
        return publicUrl;
      } else {
        console.warn("Supabase upload returned non-OK status, falling back to local storage data URL.");
      }
    } catch (err) {
      console.warn("Supabase upload error, falling back to local storage data URL:", err);
    }
  }

  // Fallback: Convert to base64 / local data URL and save in localStorage
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      localStorage.setItem(key, result);
      resolve(result);
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}

export function getSavedImage(key: string, defaultUrl: string): string {
  if (typeof window === 'undefined') return defaultUrl;
  return localStorage.getItem(key) || defaultUrl;
}
