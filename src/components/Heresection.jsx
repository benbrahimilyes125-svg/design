import React from "react";
import "../components/heresection.css";
import banner from "../assets/banner.avif";
import bannner from "../assets/bannner.webp";

const here_section = () => {
  return (
    <div className="here_section">
      <div className="hore-image">
        <img className="bannner" src={bannner} alt="image  of the entate" />
        <img className="banner" src={banner} alt="image  of the entate" />
      </div>
      {/* <div className="hero-text">
        <h1>JAMES WILLIAMSaa</h1>
        <p>web Designer / Devloper</p>
        <button className="her-btn">Get in touch→</button>
      </div> */}
    </div>
  );
};

export default here_section;
