import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Marks from './pages/Marks.jsx'
import Attendance from './pages/Attendance.jsx'
import Admin from './components/Admin.jsx'

import DashboardLayout from './components/DashboardLayout.jsx'
import Login from './pages/Login.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Dashboard" element={<DashboardLayout />} />
        <Route path="/home" element={<Home />} />
        <Route path="/marks" element={<Marks />} />
        <Route path="/attendance" element={<Attendance />} />
        {/* <Route path="/call-CallApi" element={<CallApi />} /> */}
        <Route path="/Login" element={<Login />} />
        <Route path='/admin' element={<Admin />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;

