import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Controlform1 from './controlforms/Controlforms'
import Uncontrolform from './uncontrolform/Uncontrolform'

function App() {
  const [count, setCount] = useState(0)



  const usersave=(e)=>{
    e.preventDefault()
    console.log("Save user")
  }
  return (
    <>
    {/* <Controlform1></Controlform1> */}
    <Uncontrolform></Uncontrolform>

    
    </>
  )
}

export default App
