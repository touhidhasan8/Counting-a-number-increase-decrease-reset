import React, { useState } from "react";

const CounterApp = () => {
  let [count, setScore] = useState(0);
  
  const handelerIncrease = ()=>{
    console.log("I am Increase")
    setScore( count = count+1)
 
  }
  const handelerDecrease = ()=>{
    console.log("I am Decrease ")
    if (count > 0)setScore( count = count-1)
    
  }
  const handelerReset = ()=>{
    console.log("I am Reset")
    setScore( count = 0)
   
  }
  return (
    <div>
  <div>
    <h1 className="text-4xl text-center bg-amber-800 px-5 py-2 font-bold text-white">
      Simple Counter App
    </h1>
    <h1 className="text-4xl text-center mt-10 mb-10">Now Run is: {count}</h1>
      <div className="flex flex-col md:flex-row gap-4 mt-5 justify-center items-center">
      <button onClick={handelerIncrease}className="w-48 text-3xl border-2 border-amber-600 bg-blue-700 text-white px-5 py-3 cursor-pointer active:shadow-inner active:scale-95">
        Increase
      </button>
      <button onClick={handelerDecrease} className="w-48 text-3xl border-2 border-amber-600 bg-blue-700 text-white px-5 py-3 cursor-pointer active:shadow-inner active:scale-95">
        Decrease
      </button>
      <button onClick={handelerReset} className="w-48 text-3xl border-2 border-amber-600 bg-blue-700 text-white px-5 py-3 cursor-pointer active:shadow-inner active:scale-95">
        Reset
      </button>
    </div>
  </div>
</div>

  );
};

export default CounterApp;
