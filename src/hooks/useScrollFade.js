import { useEffect, useState } from 'react';

const MIN_OPACITY = 0.25;
const MAX_OPACITY = 1;

/**
 * Tracks scroll position and computes per-section opacities and the active section ID.
 * Uses a single requestAnimationFrame-throttled listener with full cleanup.
 */
function useScrollFade(sectionIds) {
  const [state, setState] = useState(() => ({
    opacities: Object.fromEntries(sectionIds.map((id) => [id, MAX_OPACITY])),
    activeSection: sectionIds[0] || '',
  }));

  const idsKey = sectionIds.join(',');

  useEffect(() => {
    const ids = idsKey ? idsKey.split(',') : [];
    if (ids.length === 0) return undefined;

    let frameId = null;

    const update = () => {
      frameId = null;
      const vh = window.innerHeight || document.documentElement.clientHeight || 1;
      const viewportCenter = vh / 2;

      const nextOpacities = {};
      let closestId = ids[0];
      let smallestDistance = Infinity;

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) {
          nextOpacities[id] = MAX_OPACITY;
          return;
        }

        const rect = el.getBoundingClientRect();
        const distance =
          rect.top <= viewportCenter && rect.bottom >= viewportCenter
            ? 0
            : rect.top > viewportCenter
            ? rect.top - viewportCenter
            : viewportCenter - rect.bottom;
        const maxDistance = vh * 0.85;
        const normalized = Math.min(distance / maxDistance, 1);

        nextOpacities[id] = Number(
          (MAX_OPACITY - normalized * (MAX_OPACITY - MIN_OPACITY)).toFixed(3)
        );

        if (distance < smallestDistance) {
          smallestDistance = distance;
          closestId = id;
        }
      });

      setState({
        opacities: nextOpacities,
        activeSection: closestId,
      });
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [idsKey]);

  return state;
}

export default useScrollFade;
