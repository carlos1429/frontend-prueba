import { useEffect, useState } from 'react'
import { authFetch, endpoints } from '../api'
import { Link } from 'react-router-dom'

export default function Profile() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch(endpoints.perfil)
        const json = await res.json()
        if (!res.ok) throw new Error(json?.detail || 'No se pudo cargar el perfil')
        setData(json)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  if (loading) return <div className="card">Cargando perfil…</div>
  if (error) return <div className="card text-red-600">{error}</div>

  const user = data?.user || {}
  const foto = data?.foto || ''

  return (
    <div className="grid gap-4">
      <div className="card flex gap-4 items-center">
        <img src={foto || 'https://via.placeholder.com/96'} alt="foto" className="w-24 h-24 rounded-full object-cover border" />
        <div>
          <h2 className="text-xl font-semibold">{user.first_name || ''} {user.last_name || ''}</h2>
          <p className="text-sm text-gray-600">{user.email || ''}</p>
        </div>
      </div>

      <div className="card grid gap-2">
        <h3 className="font-semibold">Información</h3>
        <p><b>Teléfono:</b> {data?.telefono || ''}</p>
        <p><b>Tipo de usuario:</b> {data?.tipo_usuario || ''}</p>
        <p><b>Naturaleza:</b> {data?.tipo_naturaleza || ''}</p>
        <p><b>Biografía:</b> {data?.biografia || ''}</p>
        <p><b>Documento:</b> {data?.documento || ''}</p>
        <p><b>LinkedIn:</b> <a className="text-blue-600 underline" href={data?.linkedin || '#'} target="_blank">{data?.linkedin || ''}</a></p>
        <p><b>Twitter:</b> <a className="text-blue-600 underline" href={data?.twitter || '#'} target="_blank">{data?.twitter || ''}</a></p>
        <p><b>GitHub:</b> <a className="text-blue-600 underline" href={data?.github || '#'} target="_blank">{data?.github || ''}</a></p>
        <p><b>Sitio Web:</b> <a className="text-blue-600 underline" href={data?.sitio_web || '#'} target="_blank">{data?.sitio_web || ''}</a></p>
        <div className="flex gap-3 pt-2">
          <Link to="/edit-profile" className="btn btn-primary">Editar perfil</Link>
          <Link to="/upload-photo" className="btn btn-outline">Cambiar foto</Link>
        </div>
      </div>
    </div>
  )
}
