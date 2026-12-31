export type Slide = {
  src: string;
  alt: string;
};

export function Slideshow({ slides }: { slides: Slide[] }) {
  const slide = slides[0];
  if (!slide) return null;

  return (
    <section className="hero-slideshow" aria-label="Thông báo">
      <img src={slide.src} alt={slide.alt} width={1024} height={576} />
    </section>
  );
}
