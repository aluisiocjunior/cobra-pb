import { CARE_HEADING, GUIDE_TITLE } from '../content/guide'
import { usePageContent } from '../lib/queries'

/** Texto do guia (primeiros dois parágrafos da seção); o texto editável vem de `page_content`. */
const DEFAULT_CONTENT = `Algumas precauções simples podem evitar acidentes ofídicos. Recomenda-se nunca se aproximar de uma serpente, mesmo que esta esteja calma e inerte. A distância é sempre o melhor cuidado. No caso de trabalhos em ambientes onde pode haver serpentes, é de grande importância o uso de botas de cano alto ou perneiras, assim como luvas de couro. Estes equipamentos protegem os pés, pernas e mãos, que geralmente são os locais que mais sofrem picadas.

Em casos que a serpente é encontrada em áreas residenciais, deve-se chamar a polícia ambiental ou o corpo de bombeiros, para que o animal seja resgatado e relocado para uma área adequada. Nunca, em nenhuma hipótese, uma pessoa não treinada deve manusear uma serpente.`

export default function WhatToDo() {
  const content = usePageContent('o_que_fazer', DEFAULT_CONTENT)

  return (
    <div className="page">
      <span className="eyebrow">{GUIDE_TITLE}</span>
      <h1>O que fazer ao ver uma cobra?</h1>
      <h2 className="guide-heading-2">{CARE_HEADING}</h2>
      <div className="card mb-lg">
        <p className="prose-text">{content}</p>
      </div>
    </div>
  )
}
