import { BrouserRouter as Router, Routes, Route } from 'react-router-dom';
import Admin from './pages/Admin.jsx';
import Login from './pages/Login.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Sidebar from './components/Sidebar.jsx';


const App =() => {
  return (
    <Router>
      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/admin" element={< Admin/>} />
         <Route path="Dashboard" element={< Dashboard/>} />
 <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
      </Routes>
    </Router>
  )
} ;
export default App;