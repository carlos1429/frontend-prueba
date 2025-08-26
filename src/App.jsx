import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom'
import Login from './components/Login.jsx'
import Profile from './components/Profile.jsx'
import EditProfile from './components/EditProfile.jsx'
import UploadPhoto from './components/UploadPhoto.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { clearTokens, getToken } from './api'

function Shell({ children }) {
  const navigate = useNavigate()
  const token = getToken()
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between p-4">
          <Link to="/" className="font-bold">PRUEBA TÉCNICA - DESARROLLADOR DE SOFTWARE AULA MATRIZ</Link>
          <nav className="flex items-center gap-3">
            {token && <Link className="btn btn-outline" to="/profile">Perfil</Link>}
            {!token && <Link className="btn btn-primary" to="/login">Login</Link>}
            {token && (
              <button
                className="btn btn-outline"
                onClick={() => { clearTokens(); navigate('/login') }}
              >Salir</button>
            )}
          </nav>
        </div>
      </header>
      <main className="max-w-3xl mx-auto p-4">{children}</main>
      <footer className="text-center text-xs text-gray-500 py-8">© {new Date().getFullYear()} PRUEBA TÉCNICA - DESARROLLADOR DE SOFTWARE AULA MATRIZ</footer>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Shell><Navigate to="/login" /></Shell>} />
      <Route path="/login" element={<Shell><Login /></Shell>} />
      <Route path="/profile" element={<Shell><ProtectedRoute><Profile /></ProtectedRoute></Shell>} />
      <Route path="/edit-profile" element={<Shell><ProtectedRoute><EditProfile /></ProtectedRoute></Shell>} />
      <Route path="/upload-photo" element={<Shell><ProtectedRoute><UploadPhoto /></ProtectedRoute></Shell>} />
      <Route path="*" element={<Shell><div className='card'>404 · Página no encontrada</div></Shell>} />
    </Routes>
  )
}
