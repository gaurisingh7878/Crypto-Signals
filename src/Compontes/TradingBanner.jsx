import React from "react";

import coinsRight from "../assets/coins-right.png";
import wheelLeft from "../assets/feature.png";
import bannerBg from "../assets/banner-bg.svg";   // 🔥 BACKGROUND IMAGE IMPORT

const TradingBanner = () => {
  return (
    <div className="banner-container">
      <div
        className="banner-box"
        style={{
          backgroundImage: `url(${bannerBg})`,   // 🔥 APPLY BACKGROUND IMAGE
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >

        {/* Left Image */}
        <img src={wheelLeft} className="banner-left-img" alt="left" />

        {/* Right Coins */}
        <img src={coinsRight} className="banner-right-img" alt="right" />

        {/* Text */}
        <div className="banner-content">
          <h1 className="banner-title">Start Trading Today</h1>

          <p className="banner-subtext">
            Ready to make your move? Sign up now and take the first step toward
            financial freedom.
          </p>

          <button className="banner-btn">Start Trading Today →</button>
        </div>

        <div className="banner-chart"></div>
      </div>
    </div>
  );
};

export default TradingBanner;
