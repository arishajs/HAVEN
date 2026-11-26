import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../component/ProductCard";
import "./Home.css";

function Home() {
  const { products, loading, error } = useStore();

  const featured = products.slice(0, 4);

  return (
    <>
      {/* HERO SECTION */}
      <section className="haven-hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 hero-content">
              <span className="section-label">
                THE ART OF BEAUTIFUL LIVING
              </span>

              <h1>
                Create a space
                <br />
                that feels like
                <br />
                <em>home.</em>
              </h1>

              <p>
                Thoughtfully curated furniture and timeless
                designs to transform your everyday living.
              </p>

              <Link to="/shop" className="primary-btn">
                EXPLORE COLLECTION
                <i className="bi bi-arrow-up-right"></i>
              </Link>

              <div className="hero-note">
                <span>01</span> DESIGNED FOR YOUR LIFESTYLE
              </div>
            </div>

            <div className="col-lg-6 hero-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
                alt="Elegant modern living room"
                className="hero-image"
              />

              <div className="hero-floating">
                <span>CURATED WITH CARE</span>
                <h5>Live beautifully.</h5>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-section">
        <div className="container">
          <div className="row g-4 text-center">

            <div className="col-6 col-lg-3">
              <i className="bi bi-box-seam"></i>
              <h6>Thoughtful Design</h6>
              <p>Made for everyday living</p>
            </div>

            <div className="col-6 col-lg-3">
              <i className="bi bi-gem"></i>
              <h6>Timeless Style</h6>
              <p>Beauty that lasts</p>
            </div>

            <div className="col-6 col-lg-3">
              <i className="bi bi-truck"></i>
              <h6>Easy Shopping</h6>
              <p>A seamless experience</p>
            </div>

            <div className="col-6 col-lg-3">
              <i className="bi bi-heart"></i>
              <h6>Made with Love</h6>
              <p>Details that matter</p>
            </div>

          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="section-padding">
        <div className="container">

          <div className="text-center mb-5">
            <span className="section-label">EXPLORE OUR WORLD</span>
            <h2 className="section-heading mt-3">
              Spaces that inspire.
            </h2>
          </div>

          <div className="row g-4">

            <div className="col-md-6">
              <Link to="/shop" className="collection-card">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
                  alt="Living room collection"
                />
                <div>
                  <span>01 / RELAX & UNWIND</span>
                  <h3>Living Room</h3>
                  <p>EXPLORE COLLECTION →</p>
                </div>
              </Link>
            </div>

            <div className="col-md-6">
              <Link to="/shop" className="collection-card">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900"
                  alt="Bedroom collection"
                />
                <div>
                  <span>02 / REST & RECHARGE</span>
                  <h3>Bedroom</h3>
                  <p>EXPLORE COLLECTION →</p>
                </div>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured-section section-padding">
        <div className="container">

          <div className="d-flex justify-content-between align-items-end mb-5">
            <div>
              <span className="section-label">OUR SELECTION</span>
              <h2 className="section-heading mt-2">
                Pieces you'll love.
              </h2>
            </div>

            <Link to="/shop" className="view-all">
              VIEW ALL <i className="bi bi-arrow-up-right"></i>
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success"></div>
              <p className="mt-3">Preparing your collection...</p>
            </div>
          ) : error ? (
            <p className="text-center text-danger">{error}</p>
          ) : (
            <div className="row g-4">
              {featured.map(product => (
                <div className="col-6 col-lg-3" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* BRAND STORY */}
      <section className="story-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
                alt="Beautiful interior design"
                className="story-image"
              />
            </div>

            <div className="col-lg-6 story-content">
              <span className="section-label">THE HAVEN PHILOSOPHY</span>

              <h2 className="section-heading mt-3">
                Less clutter.
                <br />
                More meaning.
              </h2>

              <p>
                We believe that your surroundings shape how
                you feel. HAVEN brings together thoughtful
                design, elegant details and everyday comfort.
              </p>

              <Link to="/about" className="primary-btn">
                DISCOVER OUR STORY
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Home;