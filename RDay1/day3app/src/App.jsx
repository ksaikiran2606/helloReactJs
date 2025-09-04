import { useState } from 'react'
import First from './Props/First'
import Second from './Props/Second'
import Third from './Props/Third'
import Fourth from './Props/Fourth'
import Counter from './Props/Counter'
function App() {
  const myObject = {
    name : "Sai Kiran",
    Age : 25,
    Subject : "Props Destructuring",
  }

  return (
    <>
     <Counter />
    </>
  )
}

export default App
