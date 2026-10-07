import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-small">DAVCOM MINING RESOURCES LIMITED</p>

        <h1>
          Powering Progress
          <br />
          Through <span>Mining</span>
        </h1>

        <p className="hero-description">
          Delivering responsible mining solutions, mineral exploration,
          resource development and industrial excellence.
        </p>

        <div className="hero-buttons">
          <Link to="/services" className="gold-btn">
            Explore Services
          </Link>

          <Link to="/contact" className="outline-btn">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;