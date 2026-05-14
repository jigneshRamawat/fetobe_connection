import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Herosection from './Pages/Herosection'
import Navbar from './Pages/Navbar'
import Edit from "./Pages/Edit";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import ProtectedRoute from './Pages/ProtectedRoute';

function App() {

  const token = localStorage.getItem("token");

  return (
    <>
      <BrowserRouter>

        <Navbar />

        <Routes>
          <Route path="/" element={<Herosection />} />
           <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

            <Route path="/edit" element={<ProtectedRoute> <Edit /> </ProtectedRoute>} />
            <Route path="/dashboard" element={token ? <Dashboard /> : <Login />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
