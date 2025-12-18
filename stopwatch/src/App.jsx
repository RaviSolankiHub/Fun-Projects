import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running]);

  const minutes = String(Math.floor(time / 60000) % 60).padStart(2, "0");
  const seconds = String(Math.floor(time / 1000) % 60).padStart(2, "0");
  const centiseconds = String(Math.floor(time / 10) % 100).padStart(2, "0");

  return (
    <>
      <h1>Stopwatch</h1>

      <div className="time-box">
        <span>{minutes}:</span>
        <span>{seconds}:</span>
        <span>{centiseconds}</span>
      </div>

      <div className="buttons">
        {running ? (
          <button onClick={() => setRunning(false)}>Stop</button>
        ) : (
          <button onClick={() => setRunning(true)}>Start</button>
        )}

        <button onClick={() => setTime(0)}>Reset</button>
      </div>
    </>
  );
}

export default App;
