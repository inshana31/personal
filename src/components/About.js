import React from "react";

export default function About() {
  const showEnthusiasm = () => {
    document.getElementById("msg-about").innerText =
      "Hello from React! I love this page!";
    document.getElementById("heading-about").style.backgroundColor = "lightblue";
  };

  return (
    <div className="card p-4 mb-4">
      <h1 id="heading-about">This is the About Page</h1>
      <p id="msg-about">Click the button to see my enthusiasm!</p>
      <button className="btn btn-primary" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>
    </div>
  );
}