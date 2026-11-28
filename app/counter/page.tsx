'use client'

import { useState } from 'react'

function CountButton({ increment, color }) {
  const [count, setCount] = useState(0)

  function handleClick() {
    let newCount = count + increment
    if (newCount > 10) {
      newCount = 0
    }
    setCount(newCount)
  }

  return (
    <div>
      <button onClick={handleClick} style={{ backgroundColor: color }}>
        +{increment}
      </button>
      <p>Count: {count}</p>
    </div>
  )
}

export default function CounterPage() {
  return (
    <div>
      <h1>Counter</h1>
      <CountButton increment={1} color="lightblue" />
      <CountButton increment={2} color="lightgreen" />
    </div>
  )
}