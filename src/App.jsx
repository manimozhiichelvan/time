import React, { useState } from 'react';
import Timer from './Timer.jsx';

export default function App() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', textAlign: 'center' }}>
      {showTimer ? <Timer goBack={() => setShowTimer(false)} /> : (
        <>
          <h1>Home Page</h1>
          <button
            onClick={() => setShowTimer(true)}
            style={{ padding: '10px 20px', marginTop: '20px' }}
          >
            Go to Timer
          </button>
        </>
      )}
    </div>
  );
}