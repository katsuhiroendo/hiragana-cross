const durationMs = 3300;
const retryDurationMs = 4900;
let removalTimer;
let finishPlayback;

export function clearCelebration(container) {
  clearTimeout(removalTimer);
  container.replaceChildren();
  const finish = finishPlayback;
  finishPlayback = undefined;
  finish?.();
}

export function showCelebration(container, { start, finish, retry = false } = {}) {
  clearCelebration(container);
  finishPlayback = finish;
  const clip = retry ? 'retry-gods' : 'clear-dragon';
  const portrait = !retry && container.clientHeight > container.clientWidth;
  const movingClip = clip + (portrait ? '-portrait' : '');
  const version = retry ? '2' : '3';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showImage(animated) {
    const image = document.createElement('img');
    image.src = 'assets/' + (animated ? movingClip + '.webp' : clip + '-still.webp') + '?v=' + version;
    image.alt = '';
    image.className = animated ? 'dragon-film' : 'dragon-still';
    image.addEventListener('load', () => {
      if (container.firstElementChild === image) start?.();
    }, { once: true });
    container.replaceChildren(image);
    clearTimeout(removalTimer);
    removalTimer = setTimeout(() => clearCelebration(container), animated ? (retry ? retryDurationMs : durationMs) : 1400);
  }

  if (reducedMotion) {
    showImage(false);
    return;
  }

  const video = document.createElement('video');
  if (navigator.vendor.includes('Apple') || !video.canPlayType('video/webm; codecs="vp9"')) {
    showImage(true);
    return;
  }
  video.src = 'assets/' + movingClip + '.webm?v=' + version;
  video.className = 'dragon-film';
  if (retry) video.playbackRate = 2 / 3;
  video.muted = true;
  video.playsInline = true;
  const stillShowing = () => container.firstElementChild === video;
  const fallback = () => { if (stillShowing()) showImage(true); };
  container.append(video);
  video.addEventListener('playing', () => { if (stillShowing()) start?.(); }, { once: true });
  video.addEventListener('ended', () => { if (stillShowing()) clearCelebration(container); }, { once: true });
  video.addEventListener('error', fallback, { once: true });
  removalTimer = setTimeout(() => { if (stillShowing()) clearCelebration(container); }, 6500);
  void video.play().catch(fallback);
}
