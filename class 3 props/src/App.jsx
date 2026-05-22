import React from 'react'
import Card from './components/Card'


const App = () => {
  return (
  <div className='parent'>
      
    <Card  user="md aihsan" age={25}/>
    <Card  user="shahjad" age={25}/>
  </div>
  )
}

export default App