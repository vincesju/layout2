import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <header className="header">
        <div className="color peach"></div>
        <div className="color split">
          <div className="split-left"></div>
          <div className="split-right"></div>
        </div>
        <div className="color peach"></div>
      </header>

      <main className="body">
        <div className="left big bodybg"></div>
        <div className="right">
          <div className="small bodybg"></div>
          <div className="small bodybg"></div>
        </div>
      </main>

      <footer className="footer">
        <div className="color purple"></div>
        <div className="shape peach"></div>
        <div className="shape peach"></div>
        <div className="color purple"></div>
      </footer>
    </div>
  );
}

export default App;