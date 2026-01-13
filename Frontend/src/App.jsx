import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState(null)

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/status')
      const result = await response.json()
      setData(result)
      console.log('Data:', result)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Frontend App</h1>
      <p>Connected to Backend API</p>
      <button onClick={fetchData} style={{ padding: '10px 20px', fontSize: '16px' }}>
        Fetch Data from Backend
      </button>
      {data && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
          <h3>Response:</h3>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

export default App
