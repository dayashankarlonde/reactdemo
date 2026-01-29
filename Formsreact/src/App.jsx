import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Controlformcomp1 from './controlform/Controlformcomp'
import Uncontrolformcomp from './uncontrolform/Uncontrolfromcomp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h2>App Component</h2>

     {/* <Controlformcomp1></Controlformcomp1> */}
     <Uncontrolformcomp></Uncontrolformcomp>
    </>
  )
}

export default App
