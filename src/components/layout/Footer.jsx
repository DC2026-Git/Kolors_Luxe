import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { site } from "@/config/site";
const social = [
  [
    "Facebook",
    "https://www.facebook.com/profile.php?id=61585737717890",
    Facebook,
  ],
  ["Instagram", "https://www.instagram.com/kolorsluxe/", Instagram],
  ["LinkedIn", "https://www.linkedin.com/company/kolorsluxe/", Linkedin],
  ["YouTube", "https://www.youtube.com/@KolorsLuxe", Youtube],
];
/** Shared Hair Care footer structure, reused unchanged across all pages. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="Kolors Luxe homepage">
              <Logo defer />
            </Link>
            <p>
              Explore Kolors Luxe hair, skin and weight management consultations, with travel coordination for international and NRI patients.
            </p>
            <div className="footer-social">
              {social.map(([name, url, Icon]) => (
                <a
                  key={name}
                  href={url}
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>Quick Links</h2>
            <ul>
              {site.navigation
                .filter((x) => x.label !== "FAQs")
                .map((item) => (
                  <li key={item.label}>
                    <Link to={item.href}>
                      {item.label === "Kolors Body Glow"
                        ? "Weight Loss"
                        : item.label === "Kolors Glow Hub"
                          ? "Skin"
                          : item.label === "Kolors Hair Care"
                            ? "Hair"
                            : item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h2>Contact Us</h2>
            <ul>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} <strong>Kolors Healthcare</strong> —
            All Rights Reserved{" "}
            <span>
              {" "}
              | Catalyzed by{" "}
              <a
                href="https://digitalcatalyst.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Digital Catalyst
              </a>
            </span>
          </p>
          <nav aria-label="Legal navigation">
            <a href="/sitemap.xml">Sitemap</a>
            <Link to="/privacy">Enquiry Privacy</Link>
            <Link to="/disclaimer">Disclaimer</Link>
            <Link to="/refund-policy">Refund Policy</Link>
            <Link to="/terms-and-conditions">Terms and Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
