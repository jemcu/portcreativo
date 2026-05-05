// src/pages/PublicPortfolioPage.jsx
import { useQuery } from '@tanstack/react-query'
import { useParams, Link } from 'react-router-dom'
import { Sparkles, ExternalLink, Github, MapPin, Globe } from 'lucide-react'
import api from '../services/api'

export default function PublicPortfolioPage() {
  const { slug } = useParams()

  const { data: portfolio, isLoading, error } = useQuery({
    queryKey: ['public-portfolio', slug],
    queryFn: () => api.get(`/portfolios/public/${slug}`).then((r) => r.data.portfolio),
  })

  if (isLoading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
      Cargando portafolio...
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-3xl font-bold text-white mb-4">Portafolio no encontrado</h1>
      <p className="text-slate-400 mb-8">Este portafolio no existe o no está publicado.</p>
      <Link to="/" className="btn-primary">Ir al inicio</Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="w-20 h-20 bg-sky-500 rounded-3xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">
          {portfolio?.user?.name?.[0]?.toUpperCase() || '?'}
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">{portfolio?.title}</h1>
        {portfolio?.description && (
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{portfolio.description}</p>
        )}
      </div>

      {/* Proyectos */}
      {portfolio?.projects?.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 pb-16">
          <h2 className="text-2xl font-bold text-white mb-8">Proyectos</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.projects.map((p) => (
              <div key={p.id} className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
                <h3 className="font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">{p.description}</p>
                <div className="flex gap-3">
                  {p.demo_url && (
                    <a href={p.demo_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sky-400 hover:text-sky-300 text-sm">
                      <ExternalLink size={14} /> Demo
                    </a>
                  )}
                  {p.repo_url && (
                    <a href={p.repo_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-slate-400 hover:text-white text-sm">
                      <Github size={14} /> Código
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <div className="text-center py-10 border-t border-slate-800">
        <Link to="/" className="flex items-center justify-center gap-2 text-slate-500 hover:text-slate-300 text-sm transition-colors">
          <Sparkles size={14} className="text-sky-500" />
          Creado con PortfolioAI
        </Link>
      </div>
    </div>
  )
}