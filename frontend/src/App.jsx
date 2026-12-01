import { useState } from "react";

function App() {
  const [status, setStatus] = useState("Loading...")

  async function checkHealth() {
  try {
      const response = await fetch("http://localhost:5022/api/health")
      const data = await response.json()
      setStatus(data.status)
    } catch (error) {
      setStatus("Failed: " + error.message)
    }
  }

  return (
    <div>
      <h1>PantryPilot</h1>
      <p>Status: {status}</p>
      <button onClick={checkHealth}>Check</button>    
    </div>
  )
}

export default App