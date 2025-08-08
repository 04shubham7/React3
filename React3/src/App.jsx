import React from 'react';
import ErrorBoundary from './assets/ErrorBoundary';
function App() {
 return <div style={{display: "flex",backgroundColor: "gray", padding: 20, flexDirection: "row", alignItems: "center"}}>
  <Card>
    <div style={{color: 'blue', fontSize: '20px'}}>
      What do you want to Post <br /> <br />
      <input type={"text"} />
    </div>
  </Card>
  <div>
    
  <Card>
    hi there
  </Card>
  <ErrorBoundary>
  <Card1 />
  </ErrorBoundary>
  <Card2 />
  </div>
 </div>
  
}

function Card({ children }) {
  return <div style={{background:"white",borderRadius:10, padding:20, margin:10}}>
    {children}
  </div>
}

function Card1(){
  // throw new Error("Card1 is broken");
  return <div style={{background:"red",borderRadius:10, padding:20, margin:10}}>
    Card1
  </div>
}

function Card2(){
  return <div style={{background:"white",borderRadius:10, padding:20, margin:10}}>
    Card2
  </div>
}

export default App
