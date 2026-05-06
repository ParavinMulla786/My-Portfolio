import React from 'react';

function Contact() {
  return (
    <div className="container py-5">

      {/* TITLE */}
      <h2 className="fw-bold text-center mb-4">
        Contact Me
      </h2>

      <div className="row justify-content-center">

        <div className="col-md-6">

          <form className="shadow p-4 rounded bg-light">

            {/* NAME */}
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
              />
            </div>

            {/* EMAIL */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
              />
            </div>

            {/* MESSAGE */}
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Write your message..."
              ></textarea>
            </div>

            {/* BUTTON */}
            <button type="submit" className="btn btn-primary w-100">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default Contact;