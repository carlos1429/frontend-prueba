import { useEffect, useState } from 'react'
import { authFetch, endpoints } from '../api'
import { useNavigate } from 'react-router-dom'

const EMPTY = {
  user: { first_name: '', last_name: '' },
  telefono: '', tipo_usuario: 'instructor', tipo_naturaleza: 'natural',
  biografia: '', documento: '', linkedin: '', twitter: '',
  github: '', sitio_web: '', esta_verificado: 'false'
}

export default function EditProfile() {
  const [form, setForm] = useState(EMPTY)
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch(endpoints.perfil)
        const json = await res.json()
        if (!res.ok) throw new Error(json?.detail || 'No se pudo cargar el perfil')
        setForm({
          user: { first_name: json?.user?.first_name || '', last_name: json?.user?.last_name || '' },
          telefono: json?.telefono || '',
          tipo_usuario: json?.tipo_usuario || 'instructor',
          tipo_naturaleza: json?.tipo_naturaleza || 'natural',
          biografia: json?.biografia || '',
          documento: json?.documento || '',
          linkedin: json?.linkedin || '',
          twitter: json?.twitter || '',
          github: json?.github || '',
          sitio_web: json?.sitio_web || '',
          esta_verificado: String(json?.esta_verificado ?? 'false')
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const onChange = (e) => {
    const { name, value } = e.target
    if (['first_name', 'last_name'].includes(name)) {
      setForm(prev => ({ ...prev, user: { ...prev.user, [name]: value } }))
    } else {
      setForm(prev => ({ ...prev, [name]: value }))
    }
  }

  const submit = async (e) => {
    e.preventDefault(); setMsg(''); setError('')
    const res = await authFetch(endpoints.editarPerfil, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    let json = {}
    try { json = await res.json() } catch {}
    if (json?.status === 'success') {
      setMsg(json?.message || 'Perfil actualizado correctamente')
      setTimeout(() => navigate('/profile'), 1000)
    } else {
      setError(json?.message || 'No se pudo actualizar el perfil')
    }
  }

  if (loading) return <div className="card">Cargando…</div>
  if (error) return <div className="card text-red-600">{error}</div>

  return (
    <form onSubmit={submit} className="card grid gap-3">
      <h1 className="text-xl font-semibold">Editar perfil</h1>
      <div className="grid gap-2 sm:grid-cols-2">
        <input className="input" name="first_name" placeholder="Nombre" value={form.user.first_name} onChange={onChange} />
        <input className="input" name="last_name" placeholder="Apellido" value={form.user.last_name} onChange={onChange} />
        <input className="input" name="telefono" placeholder="Teléfono" value={form.telefono} onChange={onChange} />
        <input className="input" name="documento" placeholder="Documento" value={form.documento} onChange={onChange} />
        <input className="input" name="tipo_usuario" placeholder="Tipo de usuario" value={form.tipo_usuario} onChange={onChange} />
        <input className="input" name="tipo_naturaleza" placeholder="Naturaleza" value={form.tipo_naturaleza} onChange={onChange} />
        <input className="input" name="linkedin" placeholder="LinkedIn" value={form.linkedin} onChange={onChange} />
        <input className="input" name="twitter" placeholder="Twitter" value={form.twitter} onChange={onChange} />
        <input className="input" name="github" placeholder="GitHub" value={form.github} onChange={onChange} />
        <input className="input" name="sitio_web" placeholder="Sitio web" value={form.sitio_web} onChange={onChange} />
      </div>
      <textarea className="input" rows="4" name="biografia" placeholder="Biografía" value={form.biografia} onChange={onChange} />
      <div className="flex gap-3">
        <button className="btn btn-primary" type="submit">Guardar cambios</button>
        <button className="btn btn-outline" type="button" onClick={()=>history.back()}>Cancelar</button>
      </div>
      {msg && <p className="text-green-700">{msg}</p>}
      {error && <p className="text-red-700">{error}</p>}
    </form>
  )
}
