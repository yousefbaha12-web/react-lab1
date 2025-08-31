import React, { useState } from "react";

function About() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateRandom = () => {
    setRandomNumber(Math.floor(Math.random() * 100));
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>About Component</h2>
      <button onClick={generateRandom}>Generate Random Number</button>
      {randomNumber !== null && <p>Random Number: {randomNumber}</p>}
    </div>
  );
}

export default About;
