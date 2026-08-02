import "./App.css";
import frame from "./assets/frame.png";
import start from "./assets/start.png";
import stop from "./assets/stop.png";
import reset from "./assets/reset.png";
import screen from "./assets/screen.png";
import clickSound from "./assets/audio/click.mp3";
import React, { useState, useRef } from "react";


function App() {
  const [seconds, setSeconds] = useState(0);
  const[showGuide, setShowGuide]=useState(true);
  const click = new Audio(clickSound);

  const intervalID = useRef(null);


  const handleGuideClose = () => {
    click.currentTime = 0;
    click.play();
    setShowGuide(false);
  };

  const handleStartClicked = () => {
    click.currentTime = 0;
    click.play();
    intervalID.current = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);
  };

  const handleStopClicked = () => {
    click.currentTime = 0;
    click.play();
    clearInterval(intervalID.current);

  };


  const handleReset = () => {
    click.currentTime = 0;
    click.play();
    clearInterval(intervalID.current);
    setSeconds(0);
  };

  if (showGuide) {
  return (
    <div className="guide">
      <h2>Welcome!!! </h2><h2>Before you begin,
        learn what each button does..</h2>

      <p><img src={start} alt="Start Button"/> = Start</p>
      <p><img className="stopGuide" src={stop} alt="Stop Button"/> = Stop</p>
      <p><img src={reset} alt="Reset Button"/>  = Reset</p>
      <button onClick={handleGuideClose}>
          Got it!
      </button>
    </div>
  );
}
  return (
    
    <div className="container">
      
      <img className="frame" src={frame} alt="Frame" />

      <div className="timeScreen">
        <img src={screen} alt="Number display screen"/>

      </div>
      <div className="time" ><h1>{seconds}</h1></div>

      <div className="buttons">


        <img className="startBtn" src={start} alt="Start the timer" onClick={handleStartClicked}/>
        <img className="stopBtn" src={stop} alt="Stop the timer" onClick={handleStopClicked}/>
        <img className="resetBtn" src={reset} alt="reStart the timer" onClick={handleReset}/>

  
      </div>
    </div>
  );
}
export default App;
