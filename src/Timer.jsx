import React, { useEffect, useState } from 'react';
import BackBtn from './BackBtn.jsx';

export default function Timer({ goBack }) {
  const [time, setTime] = useState(0);
  const [delay, setDelay] = useState(1000);
  const [isRunning, setRunning] = useState(true);

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => setTime(t => t + 1), delay);
      return () => clearInterval(interval);
    }
  }, [delay, isRunning]);

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Timer</h2>
      <h3 id="timer-display" style={{ display: 'inline-block' }}>
        {time} s
      </h3>
      <button onClick={() => setRunning(!isRunning)} style={{ marginLeft: '10px', padding: '5px 10px' }}>
        {isRunning ? "Pause" : "Resume"}
      </button>
      <br /><br />
      <label htmlFor="delayInput">time gap(ms): </label>
      <input
        type="number"
        id="delayInput"
        value={delay}
        min={100}
        onChange={(e) => setDelay(Math.max(100, Number(e.target.value)))}
        style={{ marginLeft: '5px', width: '100px', padding: '5px' }}
      />
      <br /><br />
      <BackBtn label="Back" onClick={goBack} />
    </div>
  );
}