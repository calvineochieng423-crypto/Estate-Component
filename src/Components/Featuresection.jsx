import { motion, useScroll, useTransform } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { FaUsers, FaBuilding, FaLightbulb } from "react-icons/fa";
import "./Featuresection.css";

export default function Featuresection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 100]); 
  const y2 = useTransform(scrollY, [0, 300], [0, 150]); 
  const y3 = useTransform(scrollY, [0, 300], [0, 200]); 

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  return (
    <main className="feature-section">
      <div className="marque">
        <img src="./logo1 (1).png" alt="logo" />
        <img src="./logo2 (1).png" alt="logo" />
        <img src="./logo3 (1).png" alt="logo" />
        <img src="./logo4 (1).png" alt="logo" />
        <img src="./logo5 (1).png" alt="logo" />
        <img src="./logo6 (1).png" alt="logo" />
      </div>

      {/* About + Fund Section */}
      <section className="content">
        <motion.div className="about-us" style={{ y: y1 }}>
          <h2><FaUsers className="icon" /> About Us</h2>
          <p>
            At The NAC Center, we believe in empowering dreams through access to
            financial support. Our mission is to bridge the gap between ambition
            and opportunity helping individuals, startups, and small businesses
            turn bold ideas into thriving realities.
          </p>
          <button className="content-btn">Properties</button>
        </motion.div>

        <motion.div className="fund" style={{ y: y2 }} ref={ref}>
          <h1>WE'VE FOUND LUXURY HOMES FOR CLIENTS FOR DECADE.</h1>
          <p>
            Each project we fund represents more than numbers—it’s a story of
            transformation. From local innovators to small business owners, our
            funding has created jobs, inspired creativity, and strengthened
            communities.
          </p>

          <div className="figures" ref={ref}>
  <span>
    <strong className="figure">
      <span className="count">
        {inView && <CountUp end={850} duration={3} />}
      </span>
      <span className="plus">+</span>
    </strong>
    <p>Lives Changed</p>
  </span>
  <span>
    <strong className="figure">
      <span className="count">
        {inView && <CountUp end={320} duration={3.2} />}
      </span>
      <span className="plus">+</span>
    </strong>
    <p>Businesses Empowered</p>
  </span>
  <span>
    <strong className="figure">
      <span className="count">
        {inView && <CountUp end={150} duration={3.5} />}
      </span>
      <span className="plus">+</span>
    </strong>
    <p>Projects Supported</p>
  </span>
</div>

        </motion.div>
      </section>

      {/* Indoor Section */}
      <motion.section className="indoor" style={{ y: y3 }}>
        <div className="indoor-intro">
          <h2><FaLightbulb className="icon" /> Our Quality</h2>
          <h1>DESIGN A COZY AND FRESH INTERIOR.</h1>
          <p>
            Create inviting spaces that reflect comfort, elegance, and your
            unique style. Our team blends modern design with timeless warmth to
            craft interiors that truly feel like home.
          </p>
          <button className="indoor-btn">View Portfolio</button>
        </div>

        <div className="indoor-image">
          <a href="">
            <img src="./image4.jpeg" alt="interior" />
            <div className="svg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </div>
          </a>
        </div>
      </motion.section>
    </main>
  );
}
