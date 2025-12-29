import React from "react";

function HeavyComponent() {
  console.log("HeavyComponent rendered");

  let total = 0;
  for (let i = 0; i < 100000000; i++) {
    total += i;
  }

  return (
    <div style={{ marginTop: "20px", padding: "10px", border: "1px solid black" }}>
      <h2>Heavy UI Component</h2>
      <p>Heavy calculation result: {total}</p>
    </div>
  );
}

export default React.memo(HeavyComponent);
