import React from "react";
import "./Contect.css";
import mesage from "../../assets/msg-icon.png";
import mail from "../../assets/mail-icon.png";
import phone from "../../assets/phone-icon.png";
import location from "../../assets/location-icon.png";
import white from "../../assets/white-arrow.png";

const Contect = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "884883b6-2e1c-413b-9427-b8adc5c03560");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className="contact">
      <div className="contact-clo">
        <h3>
          Send us a message <img src={mesage} alt="" />
        </h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur
          officiis iure nihil debitis, rem iusto alias exercitationem quisquam
          accusamus saepe perspiciatis ab beatae dolor nemo.
        </p>
        <ul>
          <li>
            <img src={mail} alt="" />
            Kh199697@gmail.com
          </li>
          <li>
            <img src={phone} alt="" />
            +1 123 456 789
          </li>
          <li>
            <img src={location} alt="" />
            Turkiey Ankara Karapucek 387 sokak
          </li>
        </ul>
      </div>
      <div className="contact-clo">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your number"
            required
          />
          <label>Write your message here</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            Submit now <img src={white} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contect;
