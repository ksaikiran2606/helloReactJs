import { useState } from 'react'
import First from './Props/First'
import Second from './Props/Second'
import Third from './Props/Third'
import Fourth from './Props/Fourth'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <First name = "Anji"/>
     <Second name = "Sai Kiran"/>
     <Third name = "B Sai Kiran"/>
     <Fourth name = "Chandra Shekar"/>
    </>
  )
}

export default App
