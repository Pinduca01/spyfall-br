import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Create } from './pages/Create'
import { Home } from './pages/Home'
import { Join } from './pages/Join'
import { Locations } from './pages/Locations'
import { PassPhone } from './pages/PassPhone'
import { Room } from './pages/Room'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/criar" element={<Create />} />
        <Route path="/entrar" element={<Join />} />
        <Route path="/sala/:code" element={<Room />} />
        <Route path="/passar-celular" element={<PassPhone />} />
        <Route path="/locais" element={<Locations />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
