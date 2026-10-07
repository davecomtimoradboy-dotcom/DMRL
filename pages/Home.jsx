import Hero from "../components/Hero";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Hero />

      <section className="section intro-section">
        <p className="section-label">WHO WE ARE</p>

        <h2>
          Building the future through
          <span> responsible mining.</span>
        </h2>

        <p>
          DAVCOM Mining Resources Limited provides innovative and responsible
          mining services focused on operational excellence, sustainability,
          safety and long-term development.
        </p>

        <Link to="/about" className="text-link">
          Discover DAVCOM →
        </Link>
      </section>

      <section className="stats">
        <div>
          <h3>100%</h3>
          <p>Commitment</p>
        </div>

        <div>
          <h3>24/7</h3>
          <p>Operations</p>
        </div>

        <div>
          <h3>Safety</h3>
          <p>Driven</p>
        </div>

        <div>
          <h3>Future</h3>
          <p>Focused</p>
        </div>
      </section>
    </>
  );
}

export default Home;