import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Herosection from './Pages/Herosection'
import Navbar from './Pages/Navbar'
import Edit from "./Pages/Edit";

function App() {


  return (
    <>
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Herosection />} />
        <Route path="/edit" element={<Edit />} />
      </Routes>

    </BrowserRouter>
    </>
  )
}

export default App
