'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Website detail page ki image gallery:
//  - badi image pe left/right swipe (ya arrows) se photo badalti hai
//  - neeche chhoti photos pe tap karo to wahi photo badi dikhti hai
//  - badi photo pe tap karo to fullscreen khulti hai (swipe / arrows / keyboard se change)
export default function Gallery({ images, title, fallback }) {
  const n = images.length;
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const track = useRef(null);
  const thumbs = useRef(null);
  const raf = useRef(0);
  const touchX = useRef(null);

  useEffect(() => setMounted(true), []);

  // Jab hum khud (arrow / thumbnail se) scroll karwate hain, tab beech ke scroll events ko ignore karte hain
  const lock = useRef(null);
  const lockTimer = useRef(0);
  const releaseLock = useCallback(() => {
    lock.current = null;
    clearTimeout(lockTimer.current);
  }, []);

  const scrollTo = useCallback((i, smooth = true) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  const go = useCallback(
    (i) => {
      if (!n) return;
      const next = ((i % n) + n) % n;
      setIdx(next);
      const el = track.current;
      if (!el) return;
      if (Math.abs(el.scrollLeft - next * el.clientWidth) > 2) {
        lock.current = next;
        clearTimeout(lockTimer.current);
        lockTimer.current = setTimeout(() => (lock.current = null), 1200); // safety
        scrollTo(next, !open);
      }
    },
    [n, scrollTo, open]
  );

  // swipe / scroll ke baad kaun si photo dikh rahi hai
  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = track.current;
      if (!el || !el.clientWidth) return;
      if (lock.current !== null) {
        // apna scroll chal raha hai: target tak pahunchne par lock hatao
        if (Math.abs(el.scrollLeft - lock.current * el.clientWidth) <= 2) releaseLock();
        return;
      }
      setIdx(Math.min(n - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
    });
  };

  // active thumbnail ko strip me dikhao (page ko vertically scroll kiye bina)
  useEffect(() => {
    const strip = thumbs.current;
    const t = strip?.children[idx];
    if (!strip || !t) return;
    const left = t.offsetLeft - (strip.clientWidth - t.clientWidth) / 2;
    strip.scrollTo({ left, behavior: 'smooth' });
  }, [idx]);

  // window resize pe slide aligned rahe
  useEffect(() => {
    const h = () => scrollTo(idx, false);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, [idx, scrollTo]);

  // fullscreen: keyboard + page scroll lock
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === 'Escape') setOpen(false);
      else if (e.key === 'ArrowRight') go(idx + 1);
      else if (e.key === 'ArrowLeft') go(idx - 1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
      document.body.style.overflow = prev;
    };
  }, [open, idx, go]);

  if (!n) return <div className="detail-hero">{fallback}</div>;

  const multi = n > 1;

  const lbTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const lbTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="gal">
      <div className="gal-main">
        <div
          className="gal-track"
          ref={track}
          onScroll={onScroll}
          onTouchStart={releaseLock}
          onWheel={releaseLock}
          onPointerDown={releaseLock}
          aria-roledescription="carousel"
        >
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              className="gal-slide"
              aria-label={`${title} - photo ${i + 1} badi karke dekho`}
              onClick={() => setOpen(true)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${title} ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} draggable={false} />
            </button>
          ))}
        </div>

        {multi && (
          <>
            <button type="button" className="gal-arrow prev" aria-label="Pichli photo" onClick={() => go(idx - 1)}>‹</button>
            <button type="button" className="gal-arrow next" aria-label="Agli photo" onClick={() => go(idx + 1)}>›</button>
            <div className="gal-count">{idx + 1} / {n}</div>
          </>
        )}
        <div className="gal-zoom" aria-hidden="true">⤢ Tap to zoom</div>
      </div>

      {multi && (
        <div className="gal-thumbs" ref={thumbs}>
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              className={`gal-thumb ${i === idx ? 'on' : ''}`}
              aria-label={`Photo ${i + 1} dekho`}
              aria-current={i === idx}
              onClick={() => go(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" draggable={false} />
            </button>
          ))}
        </div>
      )}

      {open &&
        mounted &&
        createPortal(
          <div className="lb" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(false)}>
            <button type="button" className="lb-close" aria-label="Band karo" onClick={() => setOpen(false)}>✕</button>
            <div className="lb-count">{idx + 1} / {n}</div>
            <div className="lb-stage" onTouchStart={lbTouchStart} onTouchEnd={lbTouchEnd}>
              {/* image pe tap se band nahi hota; aas-paas ki kaali jagah pe tap se band hota hai */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images[idx]} alt={`${title} ${idx + 1}`} draggable={false} onClick={(e) => e.stopPropagation()} />
            </div>
            {multi && (
              <>
                <button type="button" className="lb-arrow prev" aria-label="Pichli photo" onClick={(e) => { e.stopPropagation(); go(idx - 1); }}>‹</button>
                <button type="button" className="lb-arrow next" aria-label="Agli photo" onClick={(e) => { e.stopPropagation(); go(idx + 1); }}>›</button>
                <div className="lb-thumbs" onClick={(e) => e.stopPropagation()}>
                  {images.map((src, i) => (
                    <button key={src + i} type="button" className={`gal-thumb ${i === idx ? 'on' : ''}`} onClick={() => go(i)} aria-label={`Photo ${i + 1}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="" draggable={false} />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>,
          document.body
        )}
    </div>
  );
}
