import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <>
      <section className="page-heading">
        <span className="section-label">WE'D LOVE TO HEAR FROM YOU</span>
        <h1 className="mt-3">Let's talk interiors.</h1>
        <p>Questions, ideas or just a hello — we're listening.</p>
      </section>

      <section className="section-padding contact-section">
        <div className="container">
          <div className="row g-5">

            <div className="col-lg-5">
              <span className="section-label">GET IN TOUCH</span>
              <h2 className="section-heading mt-3">
                Let's make your space special.
              </h2>

              <p className="contact-description">
                Have a question about our collection?
                Send us a message through our contact form.
              </p>

              <div className="contact-detail">
                <i className="bi bi-envelope"></i>
                <div>
                  <h6>Email</h6>
                  <p>hello@haven.example</p>
                </div>
              </div>

              <div className="contact-detail">
                <i className="bi bi-geo-alt"></i>
                <div>
                  <h6>Location</h6>
                  <p>Karachi, Pakistan</p>
                </div>
              </div>

              <div className="contact-detail">
                <i className="bi bi-clock"></i>
                <div>
                  <h6>Business Hours</h6>
                  <p>Monday – Saturday</p>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3>Send us a message</h3>

                {submitted && (
                  <div className="alert alert-success">
                    Thank you! Your demo message has been received.
                  </div>
                )}

                <div className="row g-3">

                  <div className="col-md-6">
                    <label>Your Name</label>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="col-12">
                    <label>Subject</label>
                    <input
                      required
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What is this about?"
                    />
                  </div>

                  <div className="col-12">
                    <label>Your Message</label>
                    <textarea
                      required
                      rows="5"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                    />
                  </div>

                  <div className="col-12">
                    <button className="primary-btn" type="submit">
                      SEND MESSAGE
                      <i className="bi bi-arrow-up-right"></i>
                    </button>
                  </div>

                </div>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;