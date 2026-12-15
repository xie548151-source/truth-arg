import { useEffect, useState } from 'react';
import { IMAGES } from '../data/argData';
import { JumpscarePayload, subscribeJumpscare } from '../utils/jumpscareBus';
import { soundFx } from '../utils/soundFx';

export function JumpscareOverlay() {
  const [active, setActive] = useState<JumpscarePayload | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const unsub = subscribeJumpscare((payload) => {
      if (timer) clearTimeout(timer);
      soundFx.playJumpscare();
      setActive(payload);
      const duration = payload.durationMs ?? 1350;
      timer = setTimeout(() => {
        setActive(null);
      }, duration);
    });
    return () => {
      unsub();
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  if (!active) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label="Horror jumpscare"
      onClick={() => setActive(null)}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden cursor-pointer select-none"
    >
      {/* Rapid crimson/black strobe aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(185,28,28,0.45)_0%,rgba(0,0,0,0.96)_72%)] animate-pulse"
      />

      {/* Shaking, lunging terrifying face */}
      <div className="relative w-full h-full flex items-center justify-center animate-jumpscare-shake">
        <img
          src={IMAGES.deityJumpscare}
          alt=""
          className="w-full h-full max-w-[100vw] max-h-[100vh] object-cover sm:object-contain animate-jumpscare-lunge"
        />
      </div>

      {/* Subtle scanline static */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.65)_0px,rgba(0,0,0,0.65)_2px,transparent_2px,transparent_4px)]"
      />

      {active.caption && (
        <div className="absolute bottom-8 inset-x-4 text-center pointer-events-none">
          <p className="inline-block px-4 py-2 bg-black/85 border border-red-600/60 text-red-400 font-display text-lg sm:text-2xl font-bold tracking-wider shadow-2xl">
            {active.caption}
          </p>
        </div>
      )}
    </div>
  );
}
