function ServiceCard({ number, title, description }) {
  return (
    <div className="service-card">
      <span>{number}</span>

      <h3>{title}</h3>

      <p>{description}</p>
    </div>
  );
}

export default ServiceCard;