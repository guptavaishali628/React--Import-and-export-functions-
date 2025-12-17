// first we will import react 
import React from "react";

//importing navbar on app.jsx
import Navbar from './Navbar'

//Now create arrow function
let App=()=>{
  return(
    // function always return single lement so we will wrap all elemnts into one element inside </div>
    <div>
      {/* position of navbar to display: */}
      <Navbar></Navbar>
    <h1>Hello First React Function</h1>
    <p>Hello my name is vaishali</p>
    </div>
  )
}

let App2=()=>{
  return(
  <h1>Hello Second React Function</h1>
  )
}

// default export function App (used for the single function export)
 export default App

// named export function App , App2 (used for export multiple functions)
// export {App, App2}