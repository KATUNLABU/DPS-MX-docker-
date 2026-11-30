import { extractYouTubeId, getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from './youtube';

let preconnected = false;
let bound = false;

function warmYouTubeOrigin() {
  if (preconnected) return;
  preconnected = true;
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = 'https://www.youtube-nocookie.com';
  document.head.appendChild(link);
}

export function mountYouTubeIframe(facade: HTMLElement) {
  if (facade.dataset.ytLoaded === '1') return;
  const videoId = facade.dataset.videoId || '';
  const title = facade.dataset.videoTitle || 'Video demostrativo';
  const embedUrl = getYouTubeEmbedUrl(videoId, true);
  if (!embedUrl) return;

  facade.dataset.ytLoaded = '1';
  const iframe = document.createElement('iframe');
  iframe.src = embedUrl;
  iframe.title = title;
  iframe.className = 'w-full h-full border-0';
  iframe.allow =
    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;

  facade.replaceChildren(iframe);
}

export function initYouTubeFacades() {
  if (bound || typeof document === 'undefined') return;
  bound = true;

  document.addEventListener(
    'pointerover',
    (event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-youtube-facade]')) {
        warmYouTubeOrigin();
      }
    },
    { passive: true }
  );

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const facade = target?.closest('[data-youtube-facade]') as HTMLElement | null;
    if (facade) {
      mountYouTubeIframe(facade);
    }
  });
}

/**
 * Builds a lightweight click-to-load YouTube facade element for dynamic containers (e.g. modals).
 */
export function createYouTubeFacadeElement(
  rawVideo: string,
  title: string,
  posterFallback = ''
): HTMLElement | null {
  const videoId = extractYouTubeId(rawVideo);
  if (!videoId) return null;

  initYouTubeFacades();

  const wrapper = document.createElement('div');
  wrapper.className =
    'yt-facade relative aspect-video w-full h-full bg-slate-950 overflow-hidden group cursor-pointer select-none';
  wrapper.dataset.youtubeFacade = '';
  wrapper.dataset.videoId = videoId;
  wrapper.dataset.videoTitle = title;

  const img = document.createElement('img');
  img.src = getYouTubeThumbnailUrl(videoId, 'hqdefault');
  img.alt = title;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.className =
    'w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500';
  if (posterFallback) {
    img.addEventListener('error', () => {
      if (img.src !== posterFallback) img.src = posterFallback;
    }, { once: true });
  }

  const scrim = document.createElement('div');
  scrim.className =
    'absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/20 pointer-events-none';

  const button = document.createElement('button');
  button.type = 'button';
  button.className =
    'yt-facade-btn absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-3 p-4 text-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#00aeef] cursor-pointer';
  button.setAttribute('aria-label', `Reproducir ${title}`);

  const playBox = document.createElement('span');
  playBox.className =
    'w-16 h-16 bg-[#00aeef] group-hover:bg-[#ff0033] text-white flex items-center justify-center shadow-2xl border-2 border-white/80 transition-all duration-300 group-hover:scale-110';

  const icon = document.createElement('span');
  icon.className = 'material-symbols-outlined text-4xl translate-x-0.5';
  icon.textContent = 'play_arrow';
  playBox.appendChild(icon);

  const label = document.createElement('span');
  label.className =
    "bg-slate-950/90 border border-slate-700 px-3 py-1.5 text-[11px] font-['Space_Grotesk',monospace] font-bold uppercase tracking-wider text-white";
  label.textContent = 'Reproducir Video Demostrativo';

  button.append(playBox, label);
  wrapper.append(img, scrim, button);
  return wrapper;
}
