import { useRef } from "react";
import { gsap } from "gsap";
import "./Navigation.css";

export default function Navigation() {
  const menuRef = useRef(null);
  const tl = useRef();

  const toggleMenu = () => {
    if (!tl.current) {
      tl.current = gsap.timeline({ paused: true });
      tl.current.to(menuRef.current, {
        duration: 0.7,
        y: "0%",
        ease: "power4.out",
      });
    }

    if (menuRef.current.classList.contains("active")) {
      tl.current.reverse();
      menuRef.current.classList.remove("active");
    } else {
      tl.current.play();
      menuRef.current.classList.add("active");
    }
  };

  return (
    <>
      <nav className="nav-bar">
        <div className="nav-logo">
          <img src="./logo.png" alt="Home heaven estate" />
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Contact</a>
          <a href="#">Menu</a>
        </div>

        <div className="nav-cta">
          <a href="#" className="explore-btn">
            Explore
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="arrow-icon"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      <div className="fullscreen-menu" ref={menuRef}>
        <div className="menu-links">
          <a href="#">Home</a>
          <a href="#">Contact</a>
          <a href="#">Menu</a>
          <a href="#">Explore</a>
        </div>
      </div>
    </>
  );
}
