import { useState } from 'react'
import './App.css'
import './index.css'


function App() {
  const generateNumber = () => Math.floor(Math.random() * 10) + 1
  const [secret, setSecret] = useState(generateNumber())
  const [message, setMessage] = useState('take a guess')
  const [guess, setGuess] = useState('')

  const checkNumber = () => {
    const num = Number(guess)

    if(!num) return

    if(num === secret) {
      setMessage('sucsseful')
    } else if (num > secret) {
      setMessage('to high')
    } else {
      setMessage('to low')
    }

  
  }

    const restart = () => {
      setMessage('enter new num')
      setGuess('')
      setSecret(generateNumber())
    }

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold">take a guess</h1>
        <input type="number" value={guess} onChange={(e) => setGuess(e.target.value)} className="border p-2 rounded" />
        <button onClick={checkNumber} className='px-4 py-2 bg-blue-500 text-white rounded'>try</button>
        <p className="text-lg">{message}</p>
        <button
        onClick={restart}
        className="px-4 py-2 bg-gray-500 text-white rounded"
      >
        new game
      </button>
      </div>
    </>
  )
}

export default App
