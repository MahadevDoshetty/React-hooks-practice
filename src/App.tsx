import React, { useContext, } from 'react'
import NumberContext, { counterContext, type ContextType } from './Context/Context'

const App = () => {

  const context = useContext(counterContext);
  if (!context) {
    throw Error("Invalid Type ");
  }
  const { num, setNum } = context;
  return (
    <div>
      {num}
      <button value={num} onClick={() => {
        let newNum = num + 1;
        setNum(newNum);
      }} >+</button>
    </div>
  )
}

export default App