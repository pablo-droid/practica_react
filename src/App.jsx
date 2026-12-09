import { useState } from 'react'
import './App.css'
import {Counter} from './components/Counter.jsx'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>holi</h1>
      <Counter/>
    </>
  );
};

export default App
