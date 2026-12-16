import { Phone } from 'lucide-react'
import { CARE_HEADING, GUIDE_TITLE } from '../content/guide'
import { usePageContent } from '../lib/queries'

/** Texto do guia (últimos dois parágrafos da seção); o texto editável vem de `page_content`. */
const DEFAULT_CONTENT = `No caso de acidente, algumas ações devem ser tomadas. A primeira é acalmar a vítima, mantendo-a em repouso, ou tendo um esforço mínimo, dessa forma evitando que os batimentos cardíacos acelerem e o veneno se espalhe com mais rapidez. Em seguida, deve-se procurar atendimento médico em hospitais especializados. Também é apropriado lavar o local da picada com água e sabão. Estes são todos os primeiros socorros que um a vítima de acidente ofídico deve receber.

Práticas como, garrotes e torniquetes, assim como o uso de ervas, fumo e outras substancias não devem ser feitas em nenhuma hipótese. Uma vez que estas medidas, além de ineficazes, podem piorar o estado de saúde da vítima.`

export default function FirstAid() {
  const content = usePageContent('primeiros_socorros', DEFAULT_CONTENT)

  return (
    <div className="page">
      <span className="eyebrow">{GUIDE_TITLE}</span>
      <h1>Primeiros socorros</h1>

      <a href="tel:192" className="samu-btn mb-lg">
        <Phone size={20} /> LIGAR PARA O SAMU — 192
      </a>

      <h2 className="guide-heading-2">{CARE_HEADING}</h2>
      <div className="card mb-lg">
        <p className="prose-text">{content}</p>
      </div>
    </div>
  )
}
