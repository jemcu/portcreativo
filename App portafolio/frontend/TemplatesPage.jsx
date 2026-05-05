// src/pages/TemplatesPage.jsx
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Crown } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
import Layout from '../components/ui/Layout'

export default function TemplatesPage() {
  const navigate = useNavigate()

  const { data: templates, isLoading } = useQuery({
    queryKey: ['templates'],
    queryFn: () => api.get('/templates').then((r) => r.data.templates),
  })

  const useTemplate = async (template) => {
    try {
      const { data } = await api.post('/portfolios', {
        title: `Portafolio - ${template.name}`,
        template_id: template.id,
        description: '',
        config: template.config,
      })
      toast.success('¡Portafolio creado!')
      navigate(`/editor/${data.portfolio.id}`)
    } catch { toast.error('Error al crear portafolio') }
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">Plantillas</h1>
          <p className="text-slate-400">Elige una plantilla como base para tu portafolio</p>
        </div>

        {isLoading ? (
          <div className="text-center text-slate-400 py-20">Cargando plantillas...</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates?.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }} className="card overflow-hidden group">
                {/* Preview area */}
                <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative">
                  <div className="text-center">
                    <div className="text-5xl mb-2">🎨</div>
                    <p className="text-slate-400 text-sm">{t.category}</p>
                  </div>
                  {t.is_premium && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full px-2 py-1 text-xs">
                      <Crown size={10} /> Premium
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-white mb-1">{t.name}</h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">{t.description}</p>
                  <button onClick={() => useTemplate(t)} className="btn-primary w-full text-sm">
                    Usar esta plantilla
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}