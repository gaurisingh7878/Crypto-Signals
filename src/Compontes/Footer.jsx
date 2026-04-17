import React from "react";

import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-content">

        {/* LEFT SIDE LOGO + TEXT */}
        <div className="footer-left">
          <h2 className="footer-logo">Gurpreet singh </h2>
          <p className="footer-tagline">Trade wisely, grow quickly</p>
          <p className="footer-copy">
            © Stem - Built by Grooic × Framer
          </p>
        </div>

        {/* RIGHT SIDE SOCIAL LINKS */}
        <div className="footer-right">
          <h3 className="footer-heading">Community</h3>

          <div className="footer-icons">
            <FaFacebookF className="icon" />
            <RxCross2 className="icon" />
            <FaInstagram className="icon" />
            <FaLinkedinIn className="icon" />
          </div>

          {/* Bottom links */}
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
