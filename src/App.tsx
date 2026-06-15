import { useLocation } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Profile from './pages/Profile'
import Dashboard from './pages/Dashboard'
import HospitalSearch from './pages/HospitalSearch'
import HospitalDetail from './pages/HospitalDetail'
import ChatBot from './components/ChatBot'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <div className="page-transition" key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/hospitals" element={<HospitalSearch />} />
        <Route path="/hospitals/:id" element={<HospitalDetail />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <>
      <AnimatedRoutes />
      <ChatBot />
    </>
  )
}
