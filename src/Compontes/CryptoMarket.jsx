import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/* --- IMAGES --- */
import coinIcon from "../assets/frog.png"; 
import frogIcon from "../assets/eth.png";
import chartLine from "../assets/chart-line.png";

const CryptoMarket = () => {

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 80,
      once: true,
    });
  }, []);

  const data = [
    { name: "BTC", price: "$91343", change: "+3.45%", chart: chartLine },
    { name: "ETH", price: "$926.85", change: "+1.12%", chart: chartLine },
    { name: "USDT", price: "$0.999824", change: "+0.01%", chart: chartLine },
    { name: "XRP", price: "$0.288127", change: "+2.80%", chart: chartLine },
  ];

  return (
    <section className="market-section" data-aos="fade-up">

      <h2 className="market-title" data-aos="fade-up">
        Today's Crypto Market
      </h2>

      {/* Highlight Box */}
      <div className="highlight-box" data-aos="zoom-in">
        <div className="coin-info">
          <img src={frogIcon} className="frog-icon" alt="FrogCoin" />
          <div>
            <p className="new-listing">New Listing · FROG</p>
            <h3 className="frog-title">FROGCOIN</h3>
          </div>
        </div>

        <h3 className="time-up">Time's up!</h3>

        <button className="sub-btn">Subscribe Now →</button>
      </div>

      {/* Tabs */}
      <div className="tabs" data-aos="fade-right">
        <button className="active">Hot List →</button>
        <button>New Coins →</button>
        <button>Top Gainers →</button>
      </div>

      {/* Table */}
      <div className="table-wrapper" data-aos="fade-up">
        <table className="crypto-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>24h Change</th>
              <th>Charts</th>
              <th>Trade</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, i) => (
              <tr key={i} data-aos="fade-up" data-aos-delay={i * 150}>
                <td className="coin-cell">
                  <img src={coinIcon} alt="Coin Icon" className="coin-img" />
                  {item.name}
                </td>

                <td>{item.price}</td>
                <td className="green">{item.change}</td>

                <td>
                  <img src={item.chart} alt="chart" className="chart-small" />
                </td>

                <td>
                  <button className="trade-btn">Trade</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </section>
  );
};

export default CryptoMarket;
