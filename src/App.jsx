import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Component/Counter'
import Greetings from './Component/Greetings'

function App() {
  return (
    <>  
    <Greetings/>
    <Counter/>
    </>
  )
}

export default App
