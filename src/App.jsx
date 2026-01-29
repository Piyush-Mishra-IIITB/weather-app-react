import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from '@mui/material/Button';
import Search from "./Search.jsx";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Search/>
    </>
  )
}

export default App
