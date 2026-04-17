import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import img1 from "../assets/faq1.svg";
import img2 from "../assets/faq2.svg";
import img3 from "../assets/faq3.svg";
import img4 from "../assets/faq4.svg";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0); // Default: first item open

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 60 });
  }, []);

  const images = [img1, img2, img3, img4];

  const faqs = [
    {
      q: "What is Stem?",
      a: "Stem is a crypto exchange where users can trade multiple cryptocurrencies.",
    },
    {
      q: "How Safe Is Stem for Crypto Trading?",
      a: "Stem uses advanced encryption and multi-factor authentication to keep your funds secure.",
    },
    {
      q: "How Can I Make a Deposit?",
      a: "You can deposit through bank transfer, card, or supported crypto wallets.",
    },
    {
      q: "Do I Need Experience to Use Stem?",
      a: "No — Stem is designed for both beginners and pro traders with easy and advanced tools.",
    },
  ];

  const handleClick = (index) => {
    setOpenIndex(index); 
  };

  return (
    <section className="faq-section">

      <p className="faq-top" data-aos="fade-up">FAQs</p>

      <h2 className="faq-title" data-aos="fade-up" data-aos-delay="80">
        Frequently Asked Questions
      </h2>

      <div className="faq-row">

        {/* LEFT IMAGE */}
        <div className="faq-image-box" data-aos="fade-right">
          <img
            src={images[openIndex]}
            alt="FAQ Visual"
            className="faq-big-image"
            key={openIndex} 
          />
        </div>

        {/* RIGHT ACCORDION */}
        <div className="faq-list" data-aos="fade-left">

          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`faq-item ${isOpen ? "open" : ""}`}
                onClick={() => handleClick(index)}
              >
                <div className="faq-question">
                  <h3>{item.q}</h3>

                  <span className={`arrow ${isOpen ? "open" : ""}`}>▾</span>
                </div>

                <div className="faq-answer" style={{
                  maxHeight: isOpen ? "250px" : "0px",
                  opacity: isOpen ? 1 : 0,
                  marginTop: isOpen ? "12px" : "0px",
                }}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}

        </div>
      </div>

    </section>
  );
};

export default FAQSection;
