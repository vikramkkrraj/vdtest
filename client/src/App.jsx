import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const App = () => {
  const [msg , setMsg] = useState('');
  useEffect(() => {
    fetch("http://localhost:3000/")
    .then((res) => res.json())
    .then((data) => setMsg(data.message));
  })
  return (
    <div>
      {msg}
    </div>
  )
}

export default App;
