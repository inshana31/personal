import React from "react";

export default function Contact() {
  const showEnthusiasm = () => {
    document.getElementById("msg-contact").innerText =
      "Hello from inshana! I love this page!";
    document.getElementById("heading-contact").style.backgroundColor = "lightblue";
  };

  return (
    <div className="card p-4 mb-4">
      <h1 id="heading-contact">This is the Contact Page</h1>
      <p id="msg-contact">Click the button to see my enthusiasm!</p>
      <button className="btn btn-primary" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>
    </div>
  );
}