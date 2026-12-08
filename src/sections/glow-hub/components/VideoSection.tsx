import media from "@/config/media.json";

const benefits = [
  "Personalized skin analysis and treatment planning",
  "Expert care for dullness, uneven tone, and texture",
  "Support for healthier, smoother, and radiant-looking skin",
];

function VideoSection() {
  return (
    <section className="weight-loss-video-section">
      <div className="container mobile-padding">
        <div className="weight-loss-grid">
          <div className="weight-loss-video-column">
            <div className="weight-loss-video-wrapper">
              <img
                width="540"
                height="960"
                className="weight-loss-video-background"
                src={media["glow-hub"].poster}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
              />

              <iframe
                className="weight-loss-video"
                src="https://www.youtube-nocookie.com/embed/c8ceEoQi1lU"
                title="Kolors Luxe skin care video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          <div className="weight-loss-content">
            <h2 className="mobile-heading weight-loss-title">
              Reveal Healthier, Brighter Skin With Expert Care
            </h2>

            <p className="weight-loss-description">
              Discover personalized skin treatments designed to improve texture,
              clarity, hydration, and overall skin health with expert guidance
              and consistent care.
            </p>

            <ul className="weight-loss-benefits">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span className="benefit-icon">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VideoSection;