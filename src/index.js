import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

let greet = "";
let message = "";
let emoji = "";
let styling = {};

let cd = new Date(2026, 10, 29, 22, 20);
let time = cd.getHours();

if (time >= 5 && time < 12) {

  greet = "Good Morning!";
  message = "A beautiful day is waiting for you. Make it count!";
  emoji = "🌅";

  styling = {
    background: "linear-gradient(135deg, #f59e0b, #fb7185)"
  };

}

else if (time >= 12 && time < 17) {
  greet = "Good Afternoon!";
  message = "Keep going, you are doing great. Stay focused and hydrated.";
  emoji = "☀️";
  
  styling = {
    background: "linear-gradient(135deg, #0ea5e9, #38bdf8)"
  };

}

else if (time >= 17 && time < 21) {
  greet = "Good Evening!";
  message = "Time to slow down and enjoy the golden hour.";
  emoji = "🌇";

  styling = {
    background: "linear-gradient(135deg, #7c3aed, #f97316)"
  };

}

else {
  greet = "Good Night!";
  message = "Relax your mind and get ready for a fresh tomorrow.";
  emoji = "🌙";

  styling = {
    background: "linear-gradient(135deg, #2a1a4a, #5b4a94)"
  };

}
// Current date
let day = String(cd.getDate());
let month = String(cd.getMonth() + 1);
let year = String(cd.getFullYear());

// Current time
let hours = String(cd.getHours());
let minutes = String(cd.getMinutes());

if (hours.length < 2) {
  hours = "0" + hours;
}
if (minutes.length < 2) {
  minutes = "0" + minutes;
}
// React rendering
let root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <div className="app" style={styling}>
    <header className="header">
      <h1 className="logo">MY DAY</h1>
      <p className="tagline">A FRESH START EVERY DAY ✨</p>
    </header>
    <main className="main">
      <div className="card">
        <p className="card-label">YOUR DAILY INSPIRATION ✌️</p>
        <div className="emoji">{emoji}</div>
        <h2 className="greet">{greet}</h2>
        <p className="message">{message}</p>
        <hr className="divider" />
        <div className="info">
          <div className="info-box">
            <span className="info-label">📅 DATE</span>
            <span className="info-value">{day} / {month} / {year}
            </span>
          </div>
          <div className="info-box">
            <span className="info-label">⏰ TIME</span>
            <span className="info-value">{hours} : {minutes}
            </span>
          </div>
        </div>
        <button className="btn">ENJOY YOUR MOMENT 😊</button>
      </div>
    </main>
  </div>
);
