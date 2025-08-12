import React from "react";
import "./style.css";
import img5 from "../images/img5.png";
import profile from "../images/profile.png";

export const Dashboard = () => {
  return (
    <div className="container">
      <div className="first-sec">
        <div className="content">
          <div className="heading">
            <h1>Trade Forex with Confidence</h1>
          </div>
          <div className="desc">
            <p>
              Join millions of traders using our secure and fast trading
              platform
            </p>
          </div>
          <div className="btn">
            <button className="btns">Start Trading Now</button>
            <button className="btns">Learn More</button>
          </div>
        </div>
        <div className="chart">
          <img src={img5} alt="Forex chart" />
        </div>
      </div>

      <div className="sec-section">
        <div className="services">
          <div className="ser">
            <i className="fa-solid fa-gauge-high"></i>
            <p>Tight Spreads & Fast Execution</p>
          </div>
          <div className="ser">
            <i className="fa-solid fa-star"></i>

            <p>Regulated & Secure Platform</p>
          </div>
          <div className="ser">
            <i className="fa-solid fa-chart-line"></i>
            <p>Real Time Analytics & Insights</p>
          </div>
          <div className="ser">
            <i className="fa-solid fa-mobile-screen-button"></i>
            <p>Mobile Desktop Apps</p>
          </div>
        </div>
      </div>

      <div className="third-sec">
        <h2>Why Choose Us</h2>
        <div className="choose-opt">
          <div className="opt">
            <i class="fas fa-calendar-alt fa-2x"></i>
            <p> Years in the industry</p>
          </div>
          <div className="opt">
            <p style={{ fontSize: "24px", fontWeight: 700 }}>1M+</p>
            <p>Active Traders</p>
          </div>
          <div className="opt">
            <p style={{ fontSize: "24px", fontWeight: 700 }}>$5B</p>
            <p>Daily Volume</p>
          </div>
          <div className="opt">
            <i class="fas fa-headset fa-2x"></i>
            <p>24/7 Multingual Support</p>
          </div>
        </div>
      </div>

      <div className="four-sec">
        <div className="review">
          <div className="profile">
            <img src={profile} />
          </div>
          <div className="rev-desc">
            <p>
              The platform offers great tools and excellent support for traders
              at all levels. I really recommend this.You should experiece this
              atleast once.
            </p>
            <p>Susiane Anderson</p>
          </div>
        </div>
      </div>

      <div className="fifth-sec">
        <h2>Temossonals</h2>
        <div className="temos">
          <div className="choice">
            <div className="top">
              <i class="far fa-file-alt fa-2x"></i>
            </div>
            <div className="down">
              <span>Beginner's </span>
              <span>Guide</span>
            </div>
          </div>

          <div className="choice">
            <div className="top">
              <i class="far fa-play-circle fa-2x"></i>
            </div>
            <div className="down">
              <span>Webinar</span>
              <span>Video Tutorials</span>
            </div>
          </div>
          <div className="choice">
            <div className="top">
              <i class="far fa-calendar-alt fa-2x"></i>
            </div>
            <div className="down">
              <span>Economic </span>
              <span> Calendar</span>
            </div>
          </div>
          <div className="choice">
            <div className="top">
              <i class="far fa-book-open fa-2x"></i>
            </div>
            <div className="down">
              <span>Forex </span>
              <span>Glossary</span>
            </div>
          </div>
        </div>
      </div>

     <div className="sixth-sec">
        <h2>Education  & Resources</h2>
        <div className="temos">
          <div className="choice">
            <div className="top">
              <i class="fa-solid fa-file fa-2x"></i>
            </div>
            <div className="down">
              <span>Beginner's </span>
              <span>Guide</span>
            </div>
          </div>

          <div className="choice">
            <div className="top">
              <i class=" fa-solid fa-circle-play fa-2x"></i>
            </div>
            <div className="down">
              <span>Webinar</span>
              <span>Video Tutorials</span>
            </div>
          </div>
          <div className="choice">
            <div className="top">
              <i class=" fa-solid fa-calendar fa-2x"></i>
            </div>
            <div className="down">
              <span>Economic </span>
              <span> Calendar</span>
            </div>
          </div>
          <div className="choice">
            <div className="top">
              <i class=" fa-solid fa-book-open fa-2x"></i>
            </div>
            <div className="down">
              <span>Forex </span>//1 2 4 6 8
              <span>Glossary</span>
            </div>
          </div>
        </div>
      </div>


      <div className="seven-sec">
        <div className="footer">
          <div className="cont">
            <h2>Start Trading Today with Zero Commision</h2>
          </div>
          <div className="btn">
            <button className="btns">Open Account</button>
          </div>
        </div>
      </div>
    </div>
  );
};


/*
Woocommerce is a plugin - for selling
sshopress is  aplugin - for design and customization
kata is a theme
*/