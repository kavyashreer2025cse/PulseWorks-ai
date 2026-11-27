// import Watches from "./compnents/Watches";
// import Mobile from "./compnents/Mobile"
// function App(){
//   return(
//     <>
//     <Watches/>
//     <Mobile/>
//     </>
//   )
// }

// export default App;
import { useState } from "react";

function App(){

  let[student , setStudent] = useState("jessia");
  let[age,setAge] = useState("23")
  let name = "kavya"
  function change(){
    setStudent("Haritha")
    name = "malathi";
    console.log(name)
  }
  function changeage()
  {
    setAge("34")
  }
  return(
    <>
      <h1>{student}</h1>
      <h1>{name}</h1>
      <h1>{age}</h1>
      <button onClick={change}>Change Name</button>
      <button onClick={changeage}>Change age</button>
    </>
  )
}

export default App;