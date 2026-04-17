import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import btc from "../assets/btc.png";
import usdt from "../assets/usdt.png";
import chat from "../assets/22.png";

import shadowLeft from "../assets/shadow-left.svg";
import shadowRight from "../assets/shadow-right.svg";

export default function HeroSection() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 60,
    });
  }, []);

  return (
    <section className="hero-section">

      {/* Left Shadow */}
      <img 
        src={shadowLeft} 
        className="shadow-left" 
        alt="shadow left" 
        data-aos="fade-right"
      />

      {/* Right Shadow */}
      <img 
        src={shadowRight} 
        className="shadow-right" 
        alt="shadow right" 
        data-aos="fade-left"
      />

      {/* Floating Coins */}
      <img 
        src={btc} 
        alt="BTC" 
        className="coin btc-coin" 
        data-aos="zoom-in"
        data-aos-delay="200"
      />

      <img 
        src={usdt} 
        alt="USDT" 
        className="coin usdt-coin"
        data-aos="zoom-in"
        data-aos-delay="350"
      />

      {/* Heading */}
      <h1 className="hero-heading" data-aos="fade-up">
        Best <span className="crypto-text">Crypto</span> Signals Platform
      </h1>

      <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
        Get the most accurate crypto trading signals & boost your profits.
      </p>

      {/* Bottom Section */}
      <div className="hero-bottom">

        <div className="members" data-aos="fade-right">
          <img src="https://i.pravatar.cc/40?img=1" alt="" />
          <img src="https://i.pravatar.cc/40?img=2" alt="" />
          <img src="https://i.pravatar.cc/40?img=3" alt="" />

          <div className="plus">+5</div>

          <div className="members-text">
            <h4>12k+ Members</h4>
            <p>Joined community</p>
          </div>
        </div>

        <div className="rating-box" data-aos="fade-left">
          <h2>⭐ 4.9 Rating</h2>
          <p>Based on 8,000+ reviews</p>
        </div>

      </div>

      {/* Chat Box */}
      <div className="chat-box" data-aos="zoom-in" data-aos-delay="300">
        <img src={chat} alt="chat" />
      </div>

    </section>
  );
}
