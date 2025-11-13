import React from "react";
import NavBar from "./Components/NavBar/NavBar";
import Hero from "./Components/Hero/Hero";
import Programs from "./Components/Programs/Programs";
import Titles from "./Components/Title/Titles";
import About from "./Components/About/About";
import Campos from "./Components/Campos/Campos";
import Testim from "./Components/Testim/Testim";
import Contect from "./Components/Contect/Contect";
import Footer from "./Components/Footer/Footer";

const App = () => {
  return (
    <div>
      <NavBar />
      <Hero />
      <div className="container">
        <Titles subTitle="Our PROGRAM" title="What We Offer" />
        <Programs />
        <About />
        <Titles subTitle="Gallery" title="Campus Photos" />
        <Campos />
        <Titles subTitle="TESTIMONIALS" title="What Student Says" />
        <Testim />
        <Titles subTitle="Contect Us " title="Get in Touch" />
        <Contect />
        <Footer />
      </div>
    </div>
  );
};

export default App;
