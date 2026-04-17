import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const StatsSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      offset: 50,
      once: true,
    });
  }, []);

  const stats = [
    { value: "154+", label: "Countries Covered" },
    { value: "29 Million", label: "Global Investors" },
    { value: "636+", label: "Coins" },
    { value: "$3.6 Billion", label: "24h Trading Volume" },
  ];

  return (
    <section className="stats-section" data-aos="fade-up">
      {stats.map((item, index) => (
        <div
          key={index}
          className="stats-card"
          data-aos="fade-up"
          data-aos-delay={index * 150}  // stagger animation
        >
          <h2>{item.value}</h2>
          <p>{item.label}</p>
        </div>
      ))}
    </section>
  );
};

export default StatsSection;
