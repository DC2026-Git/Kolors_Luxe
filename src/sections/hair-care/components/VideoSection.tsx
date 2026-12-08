import media from "@/config/media.json";

const benefits = [
  "Detailed hair and scalp assessment",
  "Customized hairline and transplant planning",
  "Expert guidance from consultation to recovery",
];

function VideoSection() {
  return (
    <section className="weight-loss-video-section">
      <div className="container">
        <div className="weight-loss-grid">
          <div className="weight-loss-video-column">
            <div className="weight-loss-video-wrapper">
              <img
                width="540"
                height="960"
                className="weight-loss-video-background"
                src={media["hair-care"].poster}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
              />

              <iframe
                className="weight-loss-video"
                src="https://www.youtube-nocookie.com/embed/DUE43Qk71A8"
                title="Kolors Luxe hair transplant care video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          <div className="weight-loss-content">
            <h2 className="weight-loss-title">
              Restore Your Hair With Advanced Hair Transplant Care
            </h2>

            <p className="weight-loss-description">
              Explore personalized hair transplant solutions designed to address
              hair thinning and hair loss with expert planning, precise
              techniques, and dedicated post-treatment support.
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