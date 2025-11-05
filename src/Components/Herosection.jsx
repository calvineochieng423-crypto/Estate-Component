import "./Herosection.css";

export default function Herosection() {
  return (
    <header className="hero-section">
      <div className="hero-content">
        <h1>Discover Your Dream Home</h1>
        <p>
          Access a selection of high-quality properties developed with exceptional
          attention to detail and enduring value, reflecting the perfect balance
          between elegance and functionality.
        </p>
        <button className="hero-btn">Book a Call</button>

        {/* Arrow + Avatar container */}
        <div className="arrow-avatar">
          <div className="arrow"></div>

          <div className="avatar-section">
            <h4>Trusted by Happy Homeowners</h4>
            <div className="avatar">
              <div className="wrapper">
                <img src="img.jpeg" alt="avatar" />
                <img src="img1.jpeg" alt="avatar" />
                <img src="img2.jpeg" alt="avatar" />
                <img src="img3.jpeg" alt="avatar" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
