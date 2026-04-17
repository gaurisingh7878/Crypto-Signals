import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const StepsSection = () => {

  useEffect(() => {
    AOS.init({
      duration: 900,
      offset: 60,
      once: true,
    });
  }, []);

  return (
    <section className="steps-section" data-aos="fade-up">

      <p className="steps-top" data-aos="fade-up" data-aos-delay="100">
        How It Works
      </p>

      <h2 className="steps-title" data-aos="fade-up" data-aos-delay="200">
        Easy Steps to Start Trading
      </h2>

      <div className="steps-grid">

        {/* Step 1 */}
        <div
          className="step-card active-step"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <div className="step-number white-num">01</div>
          <h3 className="step-heading">Sign Up</h3>
          <p className="step-text">Create your account in just a few minutes.</p>

          <button className="step-btn">Start Trading →</button>
        </div>

        {/* Step 2 */}
        <div
          className="step-card dark-card"
          data-aos="fade-up"
          data-aos-delay="350"
        >
          <div className="step-number green-num">02</div>
          <h3 className="step-heading">Add Funds</h3>
          <p className="step-text">Seamless Deposits: Bank/Card, Crypto.</p>

          <div className="dark-sub-btn">Add funds....</div>
        </div>

        {/* Step 3 */}
        <div
          className="step-card dark-card"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          <div className="step-number green-num">03</div>
          <h3 className="step-heading">Start Trading</h3>
          <p className="step-text">Explore the market and trade your way.</p>

          <div className="dark-sub-btn">Buy and HODL</div>
        </div>

      </div>
    </section>
  );
};

export default StepsSection;
