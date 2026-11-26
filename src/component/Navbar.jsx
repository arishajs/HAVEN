import { Link, NavLink } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import "./Navbar.css";

function Navbar() {
  const { cartCount, wishlist } = useStore();

  return (
    <nav className="haven-navbar navbar navbar-expand-lg">
      <div className="container">

        <Link className="navbar-brand haven-logo" to="/">
          HAVEN<span>.</span>
          <small>INTERIORS & LIVING</small>
        </Link>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#havenMenu"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list"></i>
        </button>

        <div className="collapse navbar-collapse" id="havenMenu">

          <ul className="navbar-nav mx-auto gap-lg-4">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">Home</NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/shop" className="nav-link">Shop</NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link">Our Story</NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">Contact</NavLink>
            </li>
          </ul>

          <div className="haven-actions">
            <Link to="/shop" className="nav-icon" aria-label="Shop">
              <i className="bi bi-search"></i>
            </Link>

            <Link to="/shop?view=wishlist" className="nav-icon position-relative" aria-label="Wishlist">
              <i className="bi bi-heart"></i>
              {wishlist.length > 0 && <span className="nav-count">{wishlist.length}</span>}
            </Link>

            <Link to="/cart" className="nav-icon position-relative" aria-label="Cart">
              <i className="bi bi-bag"></i>
              <span className="nav-count">{cartCount}</span>
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;