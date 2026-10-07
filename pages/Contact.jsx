
import { useState } from "react";
import api from "../src/api";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // Handle all form inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Sending message...");

    try {
      const response = await api.post("/contact/", formData);

      setStatus(response.data.message);

      // Clear the form after successful submission
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.error(error);

      setStatus(
        "Message could not be sent. Please try again."
      );
    }
  };

  return (
    <main>

      {/* =========================
          CONTACT PAGE HEADER
      ========================== */}

      <section className="page-banner">

        <p>GET IN TOUCH</p>

        <h1>Contact DAVCOM</h1>

      </section>


      {/* =========================
          CONTACT SECTION
      ========================== */}

      <section className="section contact-layout">


        {/* =========================
            LEFT SIDE
        ========================== */}

        <div className="contact-information">

          <p className="section-label">
            CONTACT US
          </p>

          <h2>
            Let's discuss your
            <span> next project.</span>
          </h2>

          <p>
            Have a question, project idea, partnership
            opportunity or mining enquiry? Send us a
            message and our team will get back to you.
          </p>

          <div className="contact-item">

            <h3>Company</h3>

            <p>
              DAVCOM Mining Resources Limited
            </p>

          </div>


          <div className="contact-item">

            <h3>Location</h3>

            <p>
              Nigeria
            </p>

          </div>


          <div className="contact-item">

            <h3>Phone</h3>

            <p>
              +234 800 000 0000
            </p>

          </div>


          <div className="contact-item">

            <h3>Email</h3>

            <p>
              info@davcom.com
            </p>

          </div>

        </div>


        {/* =========================
            RIGHT SIDE - FORM
        ========================== */}

        <div className="contact-form-container">

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            {/* NAME */}

            <div className="form-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />

            </div>


            {/* EMAIL */}

            <div className="form-group">

              <label>
                Email Address
              </label>

              <input
                type="text"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />

            </div>


            {/* PHONE */}

            <div className="form-group">

              <label>
                Phone Number
              </label>

              <input
                type="text"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />

            </div>


            {/* SUBJECT */}

            <div className="form-group">

              <label>
                Subject
              </label>

              <input
                type="text"
                name="subject"
                placeholder="Enter your subject"
                value={formData.subject}
                onChange={handleChange}
              />

            </div>


            {/* =========================
                DESCRIPTION / MESSAGE
            ========================== */}

            <div className="form-group">

              <label>
                Description
              </label>

              <textarea
                name="message"
                rows="10"
                placeholder="Type anything you want here..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>

            </div>


            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="gold-btn"
            >
              Send Message
            </button>


            {/* STATUS MESSAGE */}

            {status && (
              <p className="form-status">
                {status}
              </p>
            )}

          </form>

        </div>

      </section>

    </main>
  );
}

export default Contact;

