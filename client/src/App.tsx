import { useEffect, useState } from 'react'

function App() {
  const [backendStatus, setBackendStatus] = useState<string>('Connecting...')

  useEffect(() => {
    // בדיקה שהפרונט מצליח לדבר עם הבקאנד שהרמנו בפורט 5000
    fetch('http://localhost:5000/api/health')
      .then((res) => res.json())
      .then((data) => setBackendStatus(data.message))
      .catch((err) => setBackendStatus('Error connecting to backend ❌'))
  }, [])

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Interview Base Project 🚀</h1>
      <p>Backend Status: <strong>{backendStatus}</strong></p>
    </div>
  )
}

export default App