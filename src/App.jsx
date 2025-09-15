import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const funFacts = [
    "Honey never spoils. Archaeologists have found edible honey in ancient tombs!",
    "Bananas are berries, but strawberries aren’t.",
    "Octopuses have three hearts and blue blood.",
    "Sharks existed before trees.",
    "A day on Venus is longer than a year on Venus.",
    "Sloths can hold their breath longer than dolphins.",
    "Wombat poop is cube-shaped.",
  ];

  const [fact, setFact] = useState("Click the button to see a fun fact!");

  const showRandomFact = () => {
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    setFact(funFacts[randomIndex]);
  };

  return (
    <div className="container text-center mt-5">
      <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: 600 }}>
        <h2 className="mb-4">🎉 Random Fun Fact App</h2>
        <p className="lead">{fact}</p>
        <button className="btn btn-primary mt-3" onClick={showRandomFact}>
          Show Random Fact
        </button>
      </div>
    </div>
  );
}

export default App;
