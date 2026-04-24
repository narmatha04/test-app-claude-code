import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="contact section" id="contact">
      <div className="container container-narrow">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Have a project in mind or just want to say hi? I'd love to hear from you.</p>

        {submitted ? (
          <div className="success-message">
            <span className="success-icon">✓</span>
            <h3>Message sent!</h3>
            <p>Thanks for reaching out — I'll get back to you soon.</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                rows={6}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full">Send Message</button>
          </form>
        )}
      </div>
    </section>
  )
}
