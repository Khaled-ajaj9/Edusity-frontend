import React from "react";
import "./About.css";
import about_img from "../../assets/about.png";
import play_icon from "../../assets/play-icon.png";
const About = () => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about_img} className="about-img" />
        <img src={play_icon} className="play-icon" />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sed aperiam
          quas pariatur eius porro labore ipsam at voluptatem atque nemo.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
          tenetur tempore, quidem illum quibusdam repellat est iusto fugiat.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi veniam
          perferendis maiores mollitia, corporis quas.
        </p>
      </div>
    </div>
  );
};

export default About;
