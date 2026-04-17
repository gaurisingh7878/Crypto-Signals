import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/* USE ONLY ONE ICON */
import featureIcon from "../assets/feature.png";

const FeaturesSection = () => {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 40,
    });
  }, []);

  const features = [
    { icon: featureIcon, title: "Spot Trading", text: "Boost trading with pro tools." },
    { icon: featureIcon, title: "Buy Crypto", text: "Crypto purchases with cards or banks." },
    { icon: featureIcon, title: "Crypto Derivatives", text: "Easy advanced futures trading." },
    { icon: featureIcon, title: "StemCoin Earn", text: "Grow your wealth effortlessly." },
    { icon: featureIcon, title: "Trading Bot", text: "Higher profits even while you sleep." },
    { icon: featureIcon, title: "Margin Trading", text: "Borrow, trade, and repay with ease." },
  ];

  return (
    <section className="features-section" data-aos="fade-up">

      <p className="features-top" data-aos="fade-up" data-aos-delay="100">
        Features
      </p>

      <div className="featureicon2" data-aos="fade-up" data-aos-delay="200">
        <h2 className="features-title">Power of Stem</h2>
        <img src={featureIcon} alt="" className="feature-icon" data-aos="zoom-in" data-aos-delay="300" />
      </div>

      <div className="features-grid">
        {features.map((item, index) => (
          <div
            className="feature-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 150}   // Stagger Animation
          >
            <div className="feature-icon-box">
              <img src={item.icon} alt="" className="feature-icon" />
            </div>

            <h3 className="feature-title">{item.title}</h3>
            <p className="feature-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
