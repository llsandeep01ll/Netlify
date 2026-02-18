import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Registration from './pages/Registration'
import Login from './pages/Login'
import HomeTest from './pages/HomeTest'

function App() {
  console.log('App component loaded')
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<HomeTest />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
