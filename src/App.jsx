import { useState } from 'react'
import './App.css'
import {Counter} from './components/Counter.jsx'

function App() {
  return (
    <>
      <h2>Contador normal:</h2>
      <Counter/>
      <h2>Contador de 2 en 2 clampeado:</h2>
      <Counter min={0} max={10} inc={2}/>
    </>
  );
};

export default App
