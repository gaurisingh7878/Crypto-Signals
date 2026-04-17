import { useState, useEffect } from 'react'

import './App.css'
import Hero from './Compontes/Hero'
import StatsSection from './Compontes/StatsSection'
import CryptoMarket from './Compontes/CryptoMarket'
import ReasonsSection from './Compontes/ReasonsSection'
import StepsSection from './Compontes/StepsSection'
import FeaturesSection from './Compontes/FeaturesSection'
import ReviewsSection from './Compontes/ReviewsSection'
import FAQSection from './Compontes/FAQSection'
import Navbar from './Compontes/Navbar'
import TradingBanner from './Compontes/TradingBanner'
import Footer from './Compontes/Footer'

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // LOADER TIME (1.5 sec)
    setTimeout(() => {
      setLoading(false);
    }, 5000);
  }, []);

  return (
    <>
      {loading ? (
        <div className="loader-wrapper">
          <div className="ui-abstergo">
            <div className="abstergo-loader">
              <div></div>
              <div></div>
              <div></div>
            </div>

            <div className="ui-text">
              Synchronization
              <div className="ui-dot"></div>
              <div className="ui-dot"></div>
              <div className="ui-dot"></div>
            </div>
          </div>

        </div>

      ) : (
        <>
          <Hero />
          <StatsSection />
          <CryptoMarket />
          <ReasonsSection />
          <StepsSection />
          <FeaturesSection />
          <ReviewsSection/>
          <FAQSection/>
          <Navbar/>
          <TradingBanner/>
          <Footer/>
        </>
      )}
    </>
  )
}

export default App
