import React from "react";

function App() {
  const array = [1, 2, "Harsh", 3, 4, 5, 6, 7, 8];

  return (
    <ul>
      {array.map((v, inx) => {
        return <li key={inx}>{v}</li>;
      })}
    </ul>
  );
}
export default App;
