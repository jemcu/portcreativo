// src/pages/ProfilePage.jsx
import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Save } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
import Layout from '../components/ui/Layout'
import { useAuthStore } from '../context/authStore'

export default function ProfilePage() {
  const { user, updateUser } = useAuthStore()
  const [form, setForm] = useState({
    name: user?.name || '', bio: user?.bio || '',
    profession: user?.profession || '', location: user?.location || '', website: user?.website || '',
  })

  const saveMutation = useMutation({
    mutationFn: (data) => api.put('/users/profile', data),
    onSuccess: ({ data }) => { updateUser(data.user); toast.success('Perfil actualizado ✓') },
    onError: () => toast.error('Error al actualizar perfil'),
  })

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-white mb-8">Mi Perfil</h1>

        <div className="card p-8 space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-white">{user?.name}</p>
              <p className="text-slate-400 text-sm">{user?.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Nombre</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="label">Profesión</label>
              <input className="input" placeholder="Ej: Desarrollador Full Stack" value={form.profession}
                onChange={(e) => setForm({ ...form, profession: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="label">Bio</label>
            <textarea className="input resize-none" rows={3} value={form.bio}
              placeholder="Cuéntanos sobre ti..."
              onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Ubicación</label>
              <input className="input" placeholder="Bogotá, Colombia" value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div>
              <label className="label">Sitio web</label>
              <input className="input" placeholder="https://tuportafolio.com" value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })} />
            </div>
          </div>

          <button onClick={() => saveMutation.mutate(form)} disabled={saveMutation.isPending}
            className="btn-primary flex items-center gap-2">
            <Save size={16} /> {saveMutation.isPending ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </div>
      </div>
    </Layout>
  )
}