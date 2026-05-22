import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='card'>  
      <h1>Shahjad</h1>
      
    <Card user="Shahjad" age={25} />
    </div>
  )
}

export default App
