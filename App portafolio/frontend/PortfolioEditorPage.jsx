// src/pages/PortfolioEditorPage.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import { Save, Globe, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
import Layout from '../components/ui/Layout'

export default function PortfolioEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', is_public: true, is_published: false })
  const [activeTab, setActiveTab] = useState('general')

  const { data, isLoading } = useQuery({
    queryKey: ['portfolio', id],
    queryFn: () => api.get(`/portfolios/${id}`).then((r) => r.data.portfolio),
  })

  useEffect(() => {
    if (data) setForm({ title: data.title, description: data.description || '', is_public: data.is_public, is_published: data.is_published })
  }, [data])

  const saveMutation = useMutation({
    mutationFn: (updates) => api.put(`/portfolios/${id}`, updates),
    onSuccess: () => toast.success('Cambios guardados ✓'),
    onError: () => toast.error('Error al guardar'),
  })

  const tabs = ['general', 'proyectos', 'experiencia', 'personalizar']

  if (isLoading) return <Layout><div className="flex items-center justify-center h-full text-slate-400">Cargando editor...</div></Layout>

  return (
    <Layout>
      <div className="h-full flex flex-col">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="text-slate-400 hover:text-white transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h2 className="font-semibold text-white">{form.title || 'Editor de Portafolio'}</h2>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => saveMutation.mutate({ ...form, is_published: !form.is_published })}
              className={`flex items-center gap-2 text-sm px-4 py-2 rounded-xl border transition-colors ${
                form.is_published ? 'border-green-500/30 text-green-400 hover:bg-green-500/5' : 'border-slate-600 text-slate-400 hover:text-white'
              }`}>
              {form.is_published ? <><Globe size={14} /> Publicado</> : <><EyeOff size={14} /> Borrador</>}
            </button>
            <button onClick={() => saveMutation.mutate(form)} disabled={saveMutation.isPending}
              className="btn-primary flex items-center gap-2 text-sm">
              <Save size={16} /> {saveMutation.isPending ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar editor */}
          <div className="w-80 border-r border-slate-800 overflow-y-auto">
            {/* Tabs */}
            <div className="flex border-b border-slate-800">
              {tabs.map((t) => (
                <button key={t} onClick={() => setActiveTab(t)}
                  className={`flex-1 py-3 text-xs font-medium capitalize transition-colors ${
                    activeTab === t ? 'text-sky-400 border-b-2 border-sky-500' : 'text-slate-400 hover:text-white'
                  }`}>
                  {t}
                </button>
              ))}
            </div>

            <div className="p-5 space-y-5">
              {activeTab === 'general' && (
                <>
                  <div>
                    <label className="label">Título del portafolio</label>
                    <input className="input" value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })} />
                  </div>
                  <div>
                    <label className="label">Descripción</label>
                    <textarea className="input resize-none" rows={4} value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Describe brevemente tu portafolio..." />
                  </div>
                  <div>
                    <label className="label">Visibilidad</label>
                    <select className="input" value={form.is_public}
                      onChange={(e) => setForm({ ...form, is_public: e.target.value === 'true' })}>
                      <option value="true">Público</option>
                      <option value="false">Privado</option>
                    </select>
                  </div>
                  {data?.slug && (
                    <div className="bg-slate-900 rounded-xl p-3">
                      <p className="text-xs text-slate-400 mb-1">URL pública</p>
                      <p className="text-sky-400 text-sm font-mono break-all">
                        /p/{data.slug}
                      </p>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'proyectos' && (
                <div className="text-center py-10 text-slate-400">
                  <p className="text-sm">Gestión de proyectos</p>
                  <p className="text-xs mt-2">Próximamente...</p>
                </div>
              )}

              {activeTab === 'experiencia' && (
                <div className="text-center py-10 text-slate-400">
                  <p className="text-sm">Experiencia laboral</p>
                  <p className="text-xs mt-2">Próximamente...</p>
                </div>
              )}

              {activeTab === 'personalizar' && (
                <div className="space-y-4">
                  <div>
                    <label className="label">CSS personalizado</label>
                    <textarea className="input font-mono text-xs resize-none" rows={8}
                      placeholder="/* Tu CSS aquí */" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Preview */}
          <div className="flex-1 bg-slate-950 flex items-center justify-center p-8">
            <div className="card w-full max-w-2xl p-12 text-center">
              <div className="text-4xl font-bold text-white mb-4">{form.title || 'Mi Portafolio'}</div>
              <p className="text-slate-400 text-lg">{form.description || 'Vista previa del portafolio'}</p>
              <div className="mt-8 p-6 bg-slate-800/50 rounded-xl">
                <p className="text-slate-500 text-sm">La vista previa completa estará disponible según la plantilla seleccionada</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}