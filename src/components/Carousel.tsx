import { ReactNode, useRef } from "react";

export function Carousel({
  children,
  label,
  className,
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  }

  return (
    <div className={className ? `carousel ${className}` : "carousel"} aria-label={label}>
      <button className="carousel-nav prev" type="button" onClick={() => scroll(-1)} aria-label="Xem trước">
        ‹
      </button>
      <div className="carousel-track" ref={trackRef}>
        {children}
      </div>
      <button className="carousel-nav next" type="button" onClick={() => scroll(1)} aria-label="Xem tiếp">
        ›
      </button>
    </div>
  );
}
