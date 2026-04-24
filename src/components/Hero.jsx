export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Narmatha Jayasankar</h1>
        <p className="hero-tagline">Full-Stack Developer · Building things for the web</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-outline">Get In Touch</a>
        </div>
      </div>
      <div className="hero-decoration">
        <div className="circle circle-lg"></div>
        <div className="circle circle-md"></div>
        <div className="circle circle-sm"></div>
      </div>
    </section>
  )
}
