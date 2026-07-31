import React, { useState, useRef } from "react";
import ReactDOM from "react-dom";

function App() {
  const [seconds, setSeconds] = useState(0);

  const intervalID = useRef(null);

  //setInterval helps keep repeatedly/running
  //setTimeout run once that why used setInterval

  const handleStartClicked = () => {
    intervalID.current = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);
  };

  const handleStopClicked = () => {
    clearInterval(intervalID.current);
  };

  //clearInterval stop repeatedly
  //Luckily JavaScript provides built in functions like setInterval and clearInterval.

  const handleReset = () => {
    clearInterval(intervalID.current);
    setSeconds(0);
  };

  return (
    <div>
      <h1>{seconds}</h1>
      <button onClick={handleStartClicked}>Start</button>
      <button onClick={handleStopClicked}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default App;
