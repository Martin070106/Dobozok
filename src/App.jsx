
import { useState } from 'react';
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";


export const App = ()=>{
  
  return(
    <>
    <div className='border'>
      Dobozok App
      <BoxComponent hatterSzin="green" kiindulo={2}/>
      <BoxComponent hatterSzin="blue" kiindulo={3}/>
      <BoxComponent hatterSzin="red" kiindulo={4}/>
    </div>

</>
  );
}
const BoxComponent=({kiindulo,hatterSzin})=>{
  const[getSzamlalo, setSzamlalo]=useState(kiindulo);
  return(
    <div
      style={{
        width:"150px",
        height:"150px",
        backgroundColor: hatterSzin,
      }}
      className="p-2 m-5 rounded"
      onClick={() => {
        setSzamlalo(getSzamlalo +1);
      }}><br /><br />
        <h1>{getSzamlalo}</h1>
      
      </div>
  );
}


//  function App(){
//   return(
//     <div>
//     <h1>Vite + React</h1>
//     <Hello name="Gyula" age={20}/>
//     </div>
//   );
//  }

export default App
// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }


