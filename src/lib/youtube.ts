const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const ALLOWED_YT_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
  'youtu.be',
]);

/**
 * Extracts a validated 11-character YouTube video ID from an <iframe> embed snippet,
 * YouTube watch/shorts/live/embed/youtu.be URL, or raw 11-character ID.
 */
export function extractYouTubeId(input?: string | null): string | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  const iframeSrcMatch = trimmed.match(/<iframe\b[^>]*\bsrc\s*=\s*(['"])(.*?)\1/i);
  const rawUrl = iframeSrcMatch ? iframeSrcMatch[2].trim() : trimmed;
  const normalizedUrl = rawUrl.startsWith('//') ? `https:${rawUrl}` : rawUrl;

  let parsed: URL;
  try {
    parsed = new URL(normalizedUrl);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_YT_HOSTS.has(host)) return null;

  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
    return YOUTUBE_ID_REGEX.test(id) ? id : null;
  }

  const vParam = parsed.searchParams.get('v');
  if (vParam && YOUTUBE_ID_REGEX.test(vParam)) {
    return vParam;
  }

  const pathMatch = parsed.pathname.match(/^\/(?:embed|shorts|live|v)\/([a-zA-Z0-9_-]{11})(?:\/|$)/i);
  if (pathMatch && YOUTUBE_ID_REGEX.test(pathMatch[1])) {
    return pathMatch[1];
  }

  return null;
}

/**
 * Normalizes a YouTube embed/URL/ID into a canonical embed URL.
 * Preserves safe local relative paths (e.g. legacy /videos/*.mp4) for backwards compatibility.
 */
export function normalizeVideoInput(input?: string | null): string {
  if (!input || typeof input !== 'string') return '';
  const trimmed = input.trim();
  if (!trimmed) return '';

  const ytId = extractYouTubeId(trimmed);
  if (ytId) {
    return `https://www.youtube.com/embed/${ytId}`;
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !/[<>]/.test(trimmed)) {
    return trimmed;
  }

  return '';
}

export function isLocalVideoPath(videoUrl?: string | null): boolean {
  if (!videoUrl) return false;
  return videoUrl.startsWith('/videos/') || videoUrl.startsWith('/uploads/');
}

export function getYouTubeEmbedUrl(videoId: string, autoplay = true): string {
  const safeId = extractYouTubeId(videoId);
  if (!safeId) return '';
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });
  if (autoplay) params.set('autoplay', '1');
  return `https://www.youtube-nocookie.com/embed/${safeId}?${params.toString()}`;
}

export function getYouTubeThumbnailUrl(
  videoId: string,
  quality: 'hqdefault' | 'mqdefault' | 'sddefault' | 'maxresdefault' = 'hqdefault'
): string {
  const safeId = extractYouTubeId(videoId);
  if (!safeId) return '';
  return `https://i.ytimg.com/vi/${safeId}/${quality}.jpg`;
}
