import { useState } from 'react'
import './App.css'

import Header from './components/Header'
import Play from './components/Play'


function App() {

  return (
    <>
      <div>
        <Header score={4}/>
        <Play />
      </div>
    </>
  )
}

export default App
