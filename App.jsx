import React from "react";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>My React App</h1>
      <Home />
      <About />
      <Contact />
    </div>
  );
}

export default App;
