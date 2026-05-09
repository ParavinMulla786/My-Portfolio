import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    setShowSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <div className="container py-5">
      {/* TITLE */}
      <h2 className="fw-bold text-center mb-4">
        Contact Me 📬
      </h2>

      <div className="row justify-content-center">
        <div className="col-md-6">
          {/* SUCCESS MESSAGE */}
          {showSuccess && (
            <div className="alert alert-success text-center">
              ✅ Message sent successfully! I'll get back to you soon.
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
            {/* NAME */}
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* EMAIL */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* MESSAGE */}
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                name="message"
                className="form-control"
                rows="4"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            {/* BUTTON */}
            <button type="submit" className="btn btn-primary w-100">
              Send Message ✉️
            </button>
          </form>

          {/* CONTACT INFO */}
          <div className="text-center mt-4">
            <p className="text-muted">
              Or reach me at: <br />
              <strong>paravinmulla2004@gmail.com</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;