import React, { useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const ReviewsSection = () => {
  const sliderRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    AOS.init({
      duration: 900,
      offset: 60,
      once: true,
    });
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    const totalSlides = 4;

    const interval = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % totalSlides;
      slider.style.transform = `translateX(-${indexRef.current * 100}%)`;
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="reviews-section" data-aos="fade-up">

      <p className="reviews-top" data-aos="fade-up" data-aos-delay="100">
        User Reviews
      </p>

      <h2 className="reviews-title" data-aos="fade-up" data-aos-delay="200">
        What Our Users Say
      </h2>

      <div className="slider-wrapper" data-aos="fade-up" data-aos-delay="300">
        <div className="slider-track" ref={sliderRef}>

          {/* SLIDE 1 */}
          <div className="slide" data-aos="fade-right">
            <p className="quote">
              “As a beginner, I found Stem incredibly easy to use. The tools helped me grow my portfolio!”
            </p>
            <div className="user">
              <div className="avatar">X</div>
              <div>
                <h3>Robert F.</h3>
                <p>- Day Trader</p>
              </div>
            </div>
          </div>

          {/* SLIDE 2 */}
          <div className="slide" data-aos="fade-left" data-aos-delay="150">
            <p className="quote">
              “Whenever I’ve had questions, Stem’s customer support has been consistently helpful.”
            </p>
            <div className="user">
              <div className="avatar">X</div>
              <div>
                <h3>Wade W.</h3>
                <p>- Pro Trader</p>
              </div>
            </div>
          </div>

          {/* SLIDE 3 */}
          <div className="slide" data-aos="fade-right" data-aos-delay="300">
            <p className="quote">
              “The trading insights and tools are world-class. Perfect for both beginners and experts.”
            </p>
            <div className="user">
              <div className="avatar">X</div>
              <div>
                <h3>Mariam P.</h3>
                <p>- Crypto Investor</p>
              </div>
            </div>
          </div>

          {/* SLIDE 4 */}
          <div className="slide" data-aos="fade-left" data-aos-delay="450">
            <p className="quote">
              “Stem has helped me take my trading game to the next level. Highly recommended!”
            </p>
            <div className="user">
              <div className="avatar">X</div>
              <div>
                <h3>John K.</h3>
                <p>- Analyst</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default ReviewsSection;
