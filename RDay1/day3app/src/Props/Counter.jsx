import React from 'react'
import { useState } from 'react'
const Counter = () => {
  const [count, setCount] = useState(0);
  const inCreament = ()=> setCount(count +1 );
  const deCreament = ()=> {
    if (count > 0){
      setCount(count -1)
    }
  };

  const reset = ()=> setCount(0);

  return (
      <div 
      style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "100vh", 
        width: "100%",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1>Counter : {count}</h1>
        <button onClick={inCreament}>+</button>
        <button onClick={reset}>Reset</button>
        <button onClick={deCreament}>-</button>
      </div>
    </div>

  )
}

export default Counter

