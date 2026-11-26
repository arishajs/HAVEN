import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="haven-footer">
      <div className="container">

        <div className="row g-4">

          <div className="col-lg-4">
            <h2 className="footer-logo">HAVEN.</h2>
            <span className="footer-tagline">
              INTERIORS & LIVING
            </span>

            <p className="footer-description">
              Creating spaces that inspire comfort,
              beauty and meaningful everyday moments.
            </p>

            <div className="social-links">
              <a href="https://instagram.com/" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://pinterest.com/" aria-label="Pinterest">
                <i className="bi bi-pinterest"></i>
              </a>
              <a href="https://facebook.com/" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h6>EXPLORE</h6>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">Our Story</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="col-6 col-lg-2">
            <h6>COLLECTIONS</h6>
            <Link to="/shop">Furniture</Link>
            <Link to="/shop">Living</Link>
            <Link to="/shop">Decor</Link>
            <Link to="/shop">Bedroom</Link>
          </div>

          <div className="col-lg-4">
            <h6>THE HAVEN JOURNAL</h6>
            <p className="footer-description">
              Discover inspiration for your beautiful home.
            </p>

            <Link to="/contact" className="footer-contact-link">
              GET IN TOUCH <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© 2026 HAVEN. All rights reserved.</span>
          <span>DESIGNED WITH CARE 🌿</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;