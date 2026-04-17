import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/* --- ICON IMPORTS --- */
import icon1 from "../assets/choose1.png";
import icon2 from "../assets/choose2.png";
import icon3 from "../assets/choose3.png";
import icon4 from "../assets/choose4.png";
import icon5 from "../assets/choose5.png";
import icon6 from "../assets/choose6.png";

const ReasonsSection = () => {

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      offset: 80,
    });
  }, []);

  const reasons = [
    {
      icon: icon1,
      title: "Fast & Easy",
      text: "Buy and sell your favorite cryptocurrencies in seconds.",
    },
    {
      icon: icon2,
      title: "Safe & Secure",
      text: "We use the latest tech to keep your funds and data safe.",
    },
    {
      icon: icon3,
      title: "Open to Everyone",
      text: "Trade on our platform 24/7, anytime, anywhere.",
    },
    {
      icon: icon4,
      title: "Pro Tools",
      text: "From simple to pro trading features, we've got everything.",
    },
    {
      icon: icon5,
      title: "Trends & Insights",
      text: "Get the latest crypto news, insights, & trends from experts.",
    },
    {
      icon: icon6,
      title: "24/7 Support",
      text: "Our friendly support team is here to help anytime.",
    },
  ];

  return (
    <section className="reasons-section" data-aos="fade-up">

      {/* Heading Line + Title */}
      <div className="boxline" data-aos="fade-right">
        <div className="boxflex">
          <p className="top-text" data-aos="fade-up">Why Stem?</p>

          <h2 className="reasons-title" data-aos="fade-up" data-aos-delay="150">
            Reasons to Choose
          </h2>
        </div>
      </div>

      {/* Grid Cards */}
      <div className="reasons-grid" data-aos="fade-up">
        {reasons.map((item, index) => (
          <div
            key={index}
            className="reason-card"
            data-aos="fade-up"
            data-aos-delay={index * 150}   // Staggered animation effect
          >
            <img src={item.icon} alt="" className="reason-icon" />
            <div>
              <h3 className="reason-title">{item.title}</h3>
              <p className="reason-text">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default ReasonsSection;
