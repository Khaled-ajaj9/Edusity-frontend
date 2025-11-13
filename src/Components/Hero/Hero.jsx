import React from "react";
import "./Hero.css";
import dark from "../../assets/dark-arrow.png";

const Hero = () => {
  return (
    <div className="hero container">
      <div className="hero-text">
        <h1>Lorem ipsum dolor sit, amet consectetur </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit,
          reprehenderit modi quisquam omnis, voluptatibus aliquam et esse
          delectus quia officiis inventore? Repudiandae quis provident veniam.
        </p>
        <button className="btn">
          Explore more <img src={dark} />
        </button>
      </div>
    </div>
  );
};

export default Hero;
