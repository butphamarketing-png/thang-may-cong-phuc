import { useEffect, useRef, useState } from "react";

export type Slide = {
  src: string;
  alt: string;
};

export function Slideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const timerRef = useRef<number | null>(null);
  const count = slides.length;
  const loopSlides = count > 1 ? [...slides, slides[0]] : slides;

  function clearTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function scheduleNext() {
    clearTimer();
    if (count < 2) return;
    timerRef.current = window.setTimeout(() => {
      setAnimate(true);
      setIndex((current) => current + 1);
    }, 3000);
  }

  useEffect(() => {
    scheduleNext();
    return clearTimer;
  }, [count]);

  useEffect(() => {
    if (animate) return;
    const frame = window.requestAnimationFrame(() => {
      setAnimate(true);
      scheduleNext();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [animate, count]);

  function handleTransitionEnd() {
    if (index >= count) {
      setAnimate(false);
      setIndex(0);
      return;
    }
    scheduleNext();
  }

  if (!count) return null;

  return (
    <section className="hero-slideshow" aria-label="Thông báo" aria-roledescription="carousel">
      <div
        className="hero-slideshow-track"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transition: animate ? "transform 0.6s ease" : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {loopSlides.map((slide, slideIndex) => (
          <img
            key={`${slide.src}-${slideIndex}`}
            src={slide.src}
            alt={slide.alt}
            width={1024}
            height={576}
          />
        ))}
      </div>
    </section>
  );
}
