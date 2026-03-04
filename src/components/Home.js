import React from "react";

export default function Home() {
  const showEnthusiasm = () => {
    document.getElementById("msg-home").innerText =
      "Hello from React! I love this page!";
    document.getElementById("heading-home").style.backgroundColor = "lightblue";
  };

  return (
    <div className="card p-4 mb-4">
      <h1 id="heading-home">This is the Home Page</h1>
      <p id="msg-home">Click the button to see my enthusiasm!</p>
      <button className="btn btn-primary" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>
    </div>
  );
}