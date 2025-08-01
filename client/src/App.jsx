import { useEffect, useState } from "react";

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data) => setMsg(data.message))
      .catch(() => setMsg("Error calling API"));
  }, []);

  return (
    <div>
      <h1>Hello Vercel + React + Express</h1>
      <p>{msg}</p>
    </div>
  );
}

export default App;
