import { useState } from "react";

function App() {
  const [status, setStatus] = useState("Loading...")

  return (
    <div>
      <h1>PantryPilot</h1>
      <p>Status: {status}</p>
      <button onClick={() => setStatus("Healthy")}>Check</button>
    </div>
  )
}

export default App