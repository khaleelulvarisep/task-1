import { useState } from 'react';
import './App.css';

function App() {
  const[dark,setDark]=useState(true)
  const btnClick=()=>{
    setDark(!dark)
  }
  
  const styleB={backgroundColor: dark? "black":"white",
               color:dark?"white":"black"}
  const styleD={backgroundColor: dark? "white":"black",
               color:dark?"black":"white"}
  
  return (
    <div className="App" style={styleD}>
         <button onClick={btnClick} className='btn' style={styleB}>Change Theme</button>
    </div>
  );
}

export default App;
