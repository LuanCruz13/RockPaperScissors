import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import './App.css'

import Header from './components/Header'
import Play from './components/Play'
import Game from './components/Game'


function App() {
  //global states
  const [score, setScore] = useState(0);
  const [userChoice, setUserChoice] = useState("")

  return (
    <main>
      <Header score={score}/>
      <Routes>
        <Route 
          path='/' 
          element={<Play setUserChoice={setUserChoice} />}
        />
        <Route 
          path='/game' 
          element={
            <Game 
              userChoice={userChoice}
              score={score}
              setScore={setScore}
            />
          }
          />
      </Routes>
    </main>
  )
}

export default App
