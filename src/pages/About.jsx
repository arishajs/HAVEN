import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <>
      <section className="page-heading">
        <span className="section-label">A LITTLE ABOUT US</span>
        <h1 className="mt-3">A home, a feeling, a story.</h1>
        <p>We believe beautiful spaces make beautiful moments.</p>
      </section>

      <section className="section-padding about-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <img
                className="about-image"
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
                alt="HAVEN inspired interior"
              />
            </div>

            <div className="col-lg-6">
              <span className="section-label">OUR PHILOSOPHY</span>
              <h2 className="section-heading mt-3">
                Design with purpose.
                <br />
                Live with comfort.
              </h2>

              <p className="about-text">
                HAVEN is built around the idea that your home
                should tell your story. We bring together
                thoughtfully selected furniture, timeless
                inspiration and beautiful everyday details.
              </p>

              <p className="about-text">
                From relaxing living spaces to personal
                corners, our vision is to make every space
                feel a little more like you.
              </p>

              <Link to="/shop" className="primary-btn">
                EXPLORE OUR COLLECTION
              </Link>
            </div>

          </div>
        </div>
      </section>

      <section className="about-values section-padding">
        <div className="container text-center">
          <span className="section-label">WHAT WE BELIEVE IN</span>
          <h2 className="section-heading mt-3 mb-5">
            The little things matter.
          </h2>

          <div className="row g-4">
            {[
              ["bi-flower1", "Thoughtful Living", "Spaces designed around real life."],
              ["bi-stars", "Timeless Beauty", "A style beyond passing trends."],
              ["bi-heart", "Personal Touch", "Every home deserves its own story."]
            ].map(value => (
              <div className="col-md-4" key={value[1]}>
                <div className="value-card">
                  <i className={`bi ${value[0]}`}></i>
                  <h4>{value[1]}</h4>
                  <p>{value[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;