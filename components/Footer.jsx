import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer>
      <div>
        <h2>
          DAV<span>COM</span>
        </h2>

        <p>Mining Resources Limited</p>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} DAVCOM Mining Resources Limited.
      </p>
    </footer>
  );
}

export default Footer;