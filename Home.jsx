import React, { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Home Component</h2>
      <p>Counter Value: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        Decrement
      </button>
    </div>
  );
}

export default Home;
