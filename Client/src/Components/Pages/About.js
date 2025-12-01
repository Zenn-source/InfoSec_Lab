import React from "react";
import "../Styles/About.css"; // optional: your CSS file

function AboutSection() {
  return (
    <div className="responsive-container-block bigContainer">
      <div className="responsive-container-block Container bottomContainer">
        <div className="ultimateImg">
          <img
            className="mainImg"
            src="https://workik-widget-assets.s3.amazonaws.com/widget-assets/images/mp4.svg"
            alt="Main visual"
          />
          <div className="purpleBox">
            <p className="purpleText">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget purus
              lectus viverra in semper nec pretium mus.
            </p>
            <img
              className="stars"
              src="https://workik-widget-assets.s3.amazonaws.com/widget-assets/images/mp5.svg"
              alt="Stars"
            />
          </div>
        </div>
        <div className="allText bottomText">
          <p className="text-blk headingText">About Me</p>
          <p className="text-blk subHeadingText">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <p className="text-blk description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fermentum
            pulvinar ullamcorper suspendisse ac eget. Pellentesque tempus leo in
            ullamcorper quis vestibulum ligula elementum ut.
          </p>
          <a href="#" className="explore">
            View Services
          </a>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;


