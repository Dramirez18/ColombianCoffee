import { useEffect, useRef } from 'react';
import { Language } from '../types';
import { content } from '../content';

/**
 * Vertical "reel" video section (9:16, shot on phone). The source has no audio track.
 * The 3 MB file is not downloaded until the reel scrolls into view; it then plays muted
 * and in a loop while visible. With reduced motion it waits for the visitor to press play.
 */
export default function RoastVideo({ lang }: { lang: Language }) {
  const v = content(lang).home.roastVideo;
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.controls = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-coffee-900 text-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Vertical 9:16 reel */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-[300px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <video
                ref={ref}
                src="/video/grano-tostado.mp4"
                poster="/products/grano-tostado-medio.jpg"
                muted
                loop
                playsInline
                preload="none"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 leading-tight">{v.title}</h2>
            <p className="text-coffee-200 leading-relaxed mb-6">{v.text}</p>
            <p className="text-sm text-coffee-100">{v.chips.join(' · ')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
