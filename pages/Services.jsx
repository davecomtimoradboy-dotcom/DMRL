import { useEffect, useState, useCallback } from "react";
import api from "../src/api";
import ServiceCard from "../components/ServiceCard";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const getServices = useCallback(async () => {
    try {
      const response = await api.get("/services/");

      setServices(response.data);
    } catch (error) {
      console.error("Unable to load services:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      await getServices();
    })();
  }, [getServices]);

  return (
    <main>
      <section className="page-banner">
        <p>OUR EXPERTISE</p>
        <h1>Mining Services</h1>
      </section>

      <section className="section">
        <p className="section-label">WHAT WE DO</p>

        <h2>
          Complete mining
          <span> solutions.</span>
        </h2>

        {loading ? (
          <p>Loading services...</p>
        ) : (
          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                number={`0${index + 1}`}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Services;