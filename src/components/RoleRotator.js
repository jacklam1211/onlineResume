import { useEffect, useState } from 'react';

const INITIAL_PAUSE_MS = 1200;
const HOLD_PAUSE_MS = 1800;
const EMPTY_PAUSE_MS = 250;
const TYPE_SPEED_MS = 80;
const DELETE_SPEED_MS = 45;

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Displays a terminal-style typewriter role animation cycling from initialRole through roles.
 */
function RoleRotator({ initialRole, roles }) {
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [roleIndex, setRoleIndex] = useState(-1);
  const [text, setText] = useState(initialRole.title);
  const [phase, setPhase] = useState('pausing');

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReducedMotion(event.matches);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onChange);
      return () => mediaQuery.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (reducedMotion || roles.length === 0) return undefined;

    let timerId;

    if (phase === 'pausing') {
      const delay = roleIndex === -1 ? INITIAL_PAUSE_MS : HOLD_PAUSE_MS;
      timerId = setTimeout(() => {
        setPhase('deleting');
      }, delay);
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        timerId = setTimeout(() => {
          setText((prev) => prev.slice(0, -1));
        }, DELETE_SPEED_MS);
      } else {
        timerId = setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setPhase('typing');
        }, EMPTY_PAUSE_MS);
      }
    } else if (phase === 'typing') {
      const targetTitle = roles[roleIndex].title;
      if (text.length < targetTitle.length) {
        timerId = setTimeout(() => {
          setText(targetTitle.slice(0, text.length + 1));
        }, TYPE_SPEED_MS);
      } else {
        setPhase('pausing');
      }
    }

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [phase, text, roleIndex, roles, reducedMotion]);

  if (reducedMotion) {
    return (
      <p className="min-h-[1.25em] leading-tight">
        A <span className="underline">{roles.map((r) => r.title).join(' · ')}</span>
      </p>
    );
  }

  const currentArticle =
    roleIndex === -1 ? initialRole.article : roles[roleIndex].article;

  return (
    <p className="min-h-[1.25em] leading-tight whitespace-nowrap">
      <span>{currentArticle} </span>
      <span className="underline decoration-2 underline-offset-8">{text}</span>
      <span
        className="inline-block ml-1 font-normal animate-blink"
        aria-hidden="true"
      >
        _
      </span>
    </p>
  );
}

export default RoleRotator;
