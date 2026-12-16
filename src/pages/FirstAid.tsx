import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import type { ComponentType } from 'react'
import { supabase } from '../lib/supabase'
import type { PageContent } from '../lib/types'
import {
  IconAfasteSe,
  IconAtendimentoMedico,
  IconLaveMaos,
  IconNaoRemedioCaseiro,
  IconNaoTorniquete,
} from '../components/SafetyIcons'

/** Conteúdo conforme o guia técnico "É uma Cobra Peçonhenta?". */
const DEFAULT_CONTENT = `No caso de acidente, algumas ações devem ser tomadas. A primeira é acalmar a vítima, mantendo-a em repouso, ou tendo um esforço mínimo, dessa forma evitando que os batimentos cardíacos acelerem e o veneno se espalhe com mais rapidez. Em seguida, deve-se procurar atendimento médico em hospitais especializados. Também é apropriado lavar o local da picada com água e sabão. Estes são todos os primeiros socorros que uma vítima de acidente ofídico deve receber.

Práticas como, garrotes e torniquetes, assim como o uso de ervas, fumo e outras substâncias não devem ser feitas em nenhuma hipótese. Uma vez que estas medidas, além de ineficazes, podem piorar o estado de saúde da vítima.`

interface Step {
  Icon: ComponentType<{ size?: number }>
  label: string
}

const DO_STEPS: Step[] = [
  { Icon: IconAfasteSe, label: 'Acalme a vítima e mantenha-a em repouso' },
  { Icon: IconAtendimentoMedico, label: 'Procure atendimento médico em hospitais especializados' },
  { Icon: IconLaveMaos, label: 'Lave o local da picada com água e sabão' },
]

const DONT_STEPS: Step[] = [
  { Icon: IconNaoTorniquete, label: 'Garrotes e torniquetes' },
  { Icon: IconNaoRemedioCaseiro, label: 'Ervas, fumo e outras substâncias' },
]

function StepGrid({ steps }: { steps: Step[] }) {
  return (
    <div className="step-grid">
      {steps.map(({ Icon, label }) => (
        <div key={label} className="card step-card">
          <Icon size={38} />
          <p>{label}</p>
        </div>
      ))}
    </div>
  )
}

export default function FirstAid() {
  const [content, setContent] = useState(DEFAULT_CONTENT)

  useEffect(() => {
    supabase
      .from('page_content')
      .select('content')
      .eq('key', 'primeiros_socorros')
      .maybeSingle()
      .then(({ data }) => {
        const text = (data as PageContent | null)?.content
        if (text && text.trim()) setContent(text)
      })
  }, [])

  return (
    <div className="page">
      <span className="eyebrow">Emergência</span>
      <h1>Primeiros socorros</h1>

      <a href="tel:192" className="samu-btn" style={{ marginBottom: '1.3rem' }}>
        <Phone size={20} /> LIGAR PARA O SAMU — 192
      </a>

      <h2 style={{ fontSize: '0.95rem' }}>O que fazer</h2>
      <StepGrid steps={DO_STEPS} />

      <h2 style={{ fontSize: '0.95rem', color: 'var(--vermelho)' }}>Nunca faça</h2>
      <StepGrid steps={DONT_STEPS} />

      <div className="card" style={{ marginBottom: '1.1rem' }}>
        <p style={{ margin: 0, fontSize: '0.92rem', whiteSpace: 'pre-line' }}>{content}</p>
      </div>

      <p className="field hint">Conteúdo baseado no guia técnico “É uma Cobra Peçonhenta?”.</p>
    </div>
  )
}
