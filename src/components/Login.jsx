  import { useState } from 'react'
  import { endpoints, setTokens } from '../api'

  export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const submit = async (e) => {
      e.preventDefault()
      setLoading(true); setError('')
      try {
        const res = await fetch((import.meta.env.VITE_API_URL || 'http://46.202.88.87:8010/usuarios/api') + endpoints.login, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data?.detail || 'Credenciales inválidas')
        // Esperado: { access, refresh }
        setTokens({ access: data.access, refresh: data.refresh })
        window.location.href = '/profile'
      } catch (err) {
        setError(err.message || 'Error en login')
      } finally {
        setLoading(false)
      }
    }

    return (
      <div className="max-w-md mx-auto card">
        <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>
        <form onSubmit={submit} className="grid gap-3">
          <input className="input" placeholder="Usuario" value={username} onChange={e=>setUsername(e.target.value)} />
          <input className="input" type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn btn-primary" disabled={loading}>{loading ? 'Ingresando…' : 'Entrar'}</button>
          {error && <p className="text-red-600 text-sm">{error}</p>}
        </form>

        <details className="mt-4 text-sm text-gray-600">
          <summary>Credenciales de prueba</summary>
          <pre className="bg-gray-100 p-3 rounded">{
`username: carlosandresmoreno
password: 90122856_Hanz`
}</pre>
        </details>
      </div>
    )
  }
