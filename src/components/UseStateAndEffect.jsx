import React, { useState, useEffect } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState('Ciao! Sono apparso!');

  const addOne = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      setMsg('Hai raggiunto un multiplo di 10!');
    } else {
      setMsg('');
    }
  }, [count]);

  return (
    <div>
      <p>Numero: {count}</p>
      <button onClick={addOne}>+1</button>
      <p>{msg}</p>
    </div>
  );
};

export default App;
