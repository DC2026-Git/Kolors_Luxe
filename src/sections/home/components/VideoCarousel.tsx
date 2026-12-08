import React, { useRef, useState } from "react";

type VideoItem = {
  id: string;
  title: string;
  key: string;
};

const initialVideos: VideoItem[] = [
  {
    id: "GZax5ImXzMg",
    title: "Patient Experience 1",
    key: "video-1",
  },
  {
    id: "DUE43Qk71A8",
    title: "Patient Experience 2",
    key: "video-2",
  },
  {
    id: "c8ceEoQi1lU",
    title: "Patient Experience 1",
    key: "video-3",
  },
  {
    id: "crVHSBNL_6Y",
    title: "Patient Experience 2",
    key: "video-4",
  },
];

const ANIMATION_SPEED = 600;

const VideoCarousel = () => {
  const [items, setItems] = useState<VideoItem[]>(initialVideos);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const animatingRef = useRef(false);

  const getStepWidth = () => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".video-card");

    if (!track || !card) return 0;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 24;

    return card.getBoundingClientRect().width + gap;
  };

  const moveNext = () => {
    const track = trackRef.current;
    if (!track || animatingRef.current) return;

    const step = getStepWidth();
    if (!step) return;

    animatingRef.current = true;
    track.style.transition = `transform ${ANIMATION_SPEED}ms ease`;
    track.style.transform = `translateX(-${step}px)`;

    window.setTimeout(() => {
      setItems((current) => [...current.slice(1), current[0]]);

      track.style.transition = "none";
      track.style.transform = "translateX(0)";
      animatingRef.current = false;
    }, ANIMATION_SPEED);
  };

  const movePrev = () => {
    const track = trackRef.current;
    if (!track || animatingRef.current) return;

    const step = getStepWidth();
    if (!step) return;

    animatingRef.current = true;
    track.style.transition = "none";
    track.style.transform = `translateX(-${step}px)`;

    setItems((current) => [
      current[current.length - 1],
      ...current.slice(0, -1),
    ]);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        track.style.transition = `transform ${ANIMATION_SPEED}ms ease`;
        track.style.transform = "translateX(0)";
      });
    });

    window.setTimeout(() => {
      animatingRef.current = false;
    }, ANIMATION_SPEED);
  };

  return (
    <section className="video-carousel-section">
      <div className="video-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
  <span className="inline-block text-secondary font-semibold tracking-wider uppercase text-sm mb-4">
    Video Testimonials
  </span>

  <h2 className="mobile-heading text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
    Hear Our Customer&apos;s Experience
  </h2>

  <p className="text-lg text-muted-foreground">
    Watch patient experiences with Kolors Luxe.
  </p>
</div>

        <div className="carousel-wrapper">
          <button
            className="carousel-btn carousel-btn-left"
            type="button"
            onClick={movePrev}
            aria-label="Previous video"
          >
            ‹
          </button>

          <div className="video-carousel">
            <div className="video-track" ref={trackRef}>
              {items.map((video) => (
                <div className="video-card" key={video.key}>
                  <div className="video-box">
                    <iframe
                      className="block w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="carousel-btn carousel-btn-right"
            type="button"
            onClick={moveNext}
            aria-label="Next video"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;