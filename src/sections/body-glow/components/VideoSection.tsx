import media from "@/config/media.json";

const benefits = [
  "Personalized weight loss assessment",
  "Expert-guided slimming sessions",
  "Healthy inch loss and body transformation",
];

function VideoSection() {
  return (
    <section className="weight-loss-video-section mobile-padding">
      <div className="container">
        <div className="weight-loss-grid">
          <div className="weight-loss-video-column">
            <div className="weight-loss-video-wrapper">
              <img
                width="540"
                height="960"
                className="weight-loss-video-background"
                src={media["body-glow"].poster}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
              />

              <iframe
                className="weight-loss-video"
                src="https://www.youtube-nocookie.com/embed/GZax5ImXzMg"
                title="Kolors Luxe weight management video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          <div className="weight-loss-content">
            <h2 className="mobile-heading weight-loss-title">
              Transform Your Body With Guided Weight Loss Care
            </h2>

            <p className="weight-loss-description">
              Watch how Kolors weight loss programs support people with expert
              guidance, personalized plans, and ongoing care.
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