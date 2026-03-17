import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/hello") // will be proxied to backend
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend not reachable"));
  }, []);

  return (
    <div className="App">
      <h1>🚀 Knovator DevOps Task</h1>
      <p>Frontend React App</p>
      <p><strong>Backend says:</strong> {message}</p>
    </div>
  );
}

export default App;

