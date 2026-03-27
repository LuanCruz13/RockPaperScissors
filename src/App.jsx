import { useState } from 'react'
import './App.css'

import Header from './components/Header'
import Play from './components/Play'
import Game from './components/Game'


function App() {

  return (
    <>
      <div>
        <Header score={4}/>
        <Play />
        <Game />
      </div>
    </>
  )
}

export default App
