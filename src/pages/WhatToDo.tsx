import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import type { PageContent } from '../lib/types'

const DEFAULT_CONTENT = `Algumas precauções simples podem evitar acidentes ofídicos. Recomenda-se nunca se aproximar de uma serpente, mesmo que esta esteja calma e inerte. A distância é sempre o melhor cuidado. No caso de trabalhos em ambientes onde pode haver serpentes, é de grande importância o uso de botas de cano alto ou perneiras, assim como luvas de couro. Estes equipamentos protegem os pés, pernas e mãos, que geralmente são os locais que mais sofrem picadas.

Em casos que a serpente é encontrada em áreas residenciais, deve-se chamar a polícia ambiental ou o corpo de bombeiros, para que o animal seja resgatado e relocado para uma área adequada. Nunca, em nenhuma hipótese, uma pessoa não treinada deve manusear uma serpente.`

export default function WhatToDo() {
  const [content, setContent] = useState(DEFAULT_CONTENT)

  useEffect(() => {
    supabase
      .from('page_content')
      .select('content')
      .eq('key', 'o_que_fazer')
      .maybeSingle()
      .then(({ data }) => {
        const c = (data as PageContent | null)?.content
        if (c && c.trim()) setContent(c)
      })
  }, [])

  return (
    <div className="page">
      <span className="eyebrow">Segurança</span>
      <h1>O que fazer ao ver uma cobra?</h1>

      <div className="card" style={{ margin: '1rem 0 1.2rem' }}>
        <p style={{ margin: 0, fontSize: '0.92rem', whiteSpace: 'pre-line' }}>{content}</p>
      </div>

      <div className="banner banner-warn">
        Foi picado ou está com alguém que foi? Vá direto para{' '}
        <Link to="/primeiros-socorros">
          <strong>Primeiros socorros</strong>
        </Link>
        .
      </div>

      <Link to="/como-identificar" className="btn btn-outline">
        Como identificar uma cobra?
      </Link>
    </div>
  )
}
