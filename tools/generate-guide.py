#!/usr/bin/env python3
"""Gera src/content/guide.ts a partir do documento do guia técnico (.docx).

Uso:  python3 tools/generate-guide.py caminho/do/guia.docx

O documento não usa estilos de título do Word; a hierarquia é inferida da formatação direta
(centralizado + negrito = título, negrito = família/gênero/espécie, itálico logo após uma figura =
legenda). Todo texto é copiado sem alterações. Requer lxml e Pillow.
"""
import json
import re
import sys
import zipfile
from pathlib import Path

from lxml import etree
from PIL import Image

W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
NS = {
    'w': W,
    'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
    'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
}
ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'

# Imagem do documento -> arquivo publicado (já otimizado em WebP).
IMAGES = {
    'image1.png': '/identificacao/cabeca-viperidae.webp',
    'image2.png': '/identificacao/cabeca-coral.webp',
    'image3.jpeg': '/identificacao/cabeca-dipsadidae.webp',
    'image4.jpeg': '/species/crotalus-durissus.webp',
    'image5.jpeg': '/species/crotalus-durissus-2.webp',
    'image6.jpg': '/species/crotalus-durissus-mapa.webp',
    'image7.jpeg': '/species/bothrops-leucurus.webp',
    'image8.jpeg': '/species/bothrops-leucurus-2.webp',
    'image9.jpg': '/species/bothrops-leucurus-mapa.webp',
    'image10.jpeg': '/species/bothrops-erythromelas.webp',
    'image11.jpg': '/species/bothrops-erythromelas-mapa.webp',
    'image12.jpeg': '/species/bothrops-jabrensis.webp',
    'image13.jpg': '/species/bothrops-jabrensis-mapa.webp',
    'image14.jpeg': '/species/lachesis-rhombeata.webp',
    'image15.jpg': '/species/lachesis-rhombeata-2.webp',
    'image16.png': '/species/lachesis-rhombeata-mapa.webp',
    'image17.jpeg': '/identificacao/caudas-viperidae.webp',
    'image18.jpeg': '/species/micrurus-ibiboboca.webp',
    'image19.jpg': '/species/micrurus-ibiboboca-mapa.webp',
    'image20.jpeg': '/species/micrurus-bonita.webp',
    'image21.jpg': '/species/micrurus-bonita-mapa.webp',
    'image22.jpeg': '/species/micrurus-potyguara.webp',
    'image23.jpg': '/species/micrurus-potyguara-mapa.webp',
    'image24.jpg': '/identificacao/corais-comparacao-cabecas.webp',
    'image25.png': '/identificacao/coral-x-falsa-cabecas-a.webp',
    'image26.png': '/identificacao/coral-x-falsa-cabecas-b.webp',
    'image27.jpeg': '/identificacao/coral-x-falsa-corpo-a.webp',
    'image28.jpg': '/identificacao/coral-x-falsa-corpo-b.webp',
    'image29.jpg': '/identificacao/coral-x-falsa-vivas-a.webp',
    'image30.jpeg': '/identificacao/coral-x-falsa-vivas-b.webp',
    'image31.jpeg': '/species/oxyrhopus-guibei.webp',
    'image32.jpg': '/species/oxyrhopus-guibei-2.webp',
    'image33.jpeg': '/species/oxyrhopus-petolarius.webp',
    'image34.jpeg': '/species/philodryas-olfersii.webp',
    'image35.jpg': '/species/philodryas-olfersii-mapa.webp',
    'image36.jpeg': '/species/philodryas-nattereri.webp',
    'image37.jpg': '/species/philodryas-nattereri-mapa.webp',
    'image38.jpeg': '/species/philodryas-patagoniensis.webp',
    'image39.jpg': '/species/philodryas-patagoniensis-mapa.webp',
    'image40.jpeg': '/species/thamnodynastes-pallidus.webp',
    'image41.jpg': '/species/thamnodynastes-pallidus-mapa.webp',
    'image42.jpeg': '/species/thamnodynastes-sertanejo.webp',
    'image43.jpg': '/species/thamnodynastes-sertanejo-mapa.webp',
    'image44.jpeg': '/species/dryophylax-phoenix.webp',
    'image45.jpg': '/species/dryophylax-phoenix-mapa.webp',
    'image46.jpeg': '/species/dryophylax-almae.webp',
    'image47.jpg': '/species/dryophylax-almae-mapa.webp',
}

CAPTION = re.compile(
    r'^(Desenho da|Exemplar|Detalhe do|Mapa mostrando|Caudas dos|Vistas dorsal|'
    r'Comparação entre as cabeças das|Comparação do aspecto|Figura A)'
)

# Cada seção começa no primeiro bloco cujo texto começa com `start`; o rótulo é o texto do índice.
SECTIONS = [
    ('identificacao', 'É uma Cobra Peçonhenta?', 'Como saber se uma cobra é peçonhenta?'),
    ('importancia-medica', 'Serpentes de Importância Médica no Estado da Paraíba', None),
    ('caudas', 'Uma das formas de diferencias', 'Caudas dos gêneros da família Viperidae'),
    ('elapidae', 'Família Elapidae', None),
    ('corais-falsas-corais', 'Diferenciação entre Corais Verdadeiras', None),
    ('outras-especies', 'Outras Espécies de importância Médica', None),
    ('como-evitar-acidentes', 'Como Evitar Acidentes Ofídicos', None),
]


def clean(text: str) -> str:
    return re.sub(r'\s+', ' ', text.replace('\u00a0', ' ')).strip()


def read_items(docx: Path):
    """Percorre o documento em ordem (inclusive tabelas) e descreve cada parágrafo."""
    z = zipfile.ZipFile(docx)
    doc = etree.fromstring(z.read('word/document.xml'))
    rels = {r.get('Id'): r.get('Target') for r in etree.fromstring(z.read('word/_rels/document.xml.rels'))}
    items = []

    def describe(p):
        runs = list(p.iter(f'{{{W}}}r'))
        total = bold = ital = 0
        for r in runs:
            n = len(''.join(t.text or '' for t in r.iter(f'{{{W}}}t')).strip())
            total += n
            if r.find('w:rPr/w:b', NS) is not None:
                bold += n
            if r.find('w:rPr/w:i', NS) is not None:
                ital += n
        jc = p.find('w:pPr/w:jc', NS)
        images = [
            rels[b.get(f"{{{NS['r']}}}embed")].split('/')[-1]
            for b in p.iter(f"{{{NS['a']}}}blip")
            if b.get(f"{{{NS['r']}}}embed") in rels
        ]
        text = clean(''.join(t.text or '' for t in p.iter(f'{{{W}}}t')))
        return {
            'text': text,
            'bold': total > 0 and bold / total > 0.9,
            'italic': total > 0 and ital / total > 0.9,
            'center': jc is not None and jc.get(f'{{{W}}}val') == 'center',
            'images': images,
        }

    for el in doc.find('w:body', NS):
        tag = etree.QName(el).localname
        if tag == 'p':
            items.append(describe(el))
        elif tag == 'tbl':
            for p in el.iter(f'{{{W}}}p'):
                items.append(describe(p))
    return [i for i in items if i['text'] or i['images']]


def build_blocks(items):
    blocks = []
    i = 0
    while i < len(items):
        item = items[i]
        if item['images']:
            group = []
            labels = []
            while i < len(items) and items[i]['images']:
                group.extend(items[i]['images'])
                if items[i]['text']:
                    labels.append(items[i]['text'][0])
                i += 1
            figure = {'type': 'figure', 'images': group}
            if len(group) > 1 and len(labels) == len(group):
                figure['labels'] = labels
            if i < len(items) and not items[i]['images'] and CAPTION.match(items[i]['text']):
                figure['caption'] = items[i]['text']
                i += 1
            blocks.append(figure)
            continue
        text = item['text']
        if item['bold'] and item['center']:
            kind = 'title'
        elif item['bold'] and re.match(r'^(Família|Diferenciação|Outras Espécies|Como Evitar)', text):
            kind = 'family'
        elif item['bold'] and text.startswith('Gênero'):
            kind = 'genus'
        elif len(text) < 90 and re.search(r'\([A-Z][a-z]+ [A-Za-z]+\)$', text) and not CAPTION.match(text):
            kind = 'species'
        elif item['bold'] and len(text) < 140:
            kind = 'subheading'
        else:
            kind = 'p'
        block = {'type': kind, 'text': text}
        if kind == 'species':
            genus, epithet = re.search(r'\(([A-Z][a-z]+) ([A-Za-z]+)\)$', text).groups()
            block['scientificName'] = f'{genus} {epithet.lower()}'
        blocks.append(block)
        i += 1
    return blocks


def split_sections(blocks):
    starts = []
    for slug, start, label in SECTIONS:
        index = next(k for k, b in enumerate(blocks) if b.get('text', '').startswith(start))
        starts.append((index, slug, start, label))
    starts.sort()
    sections = []
    for n, (index, slug, start, label) in enumerate(starts):
        end = starts[n + 1][0] if n + 1 < len(starts) else len(blocks)
        part = blocks[index:end]
        first = part[0]
        label = label or first['text']
        sections.append({'slug': slug, 'label': label, 'blocks': part})
    return sections


def with_dimensions(blocks):
    for block in blocks:
        if block['type'] != 'figure':
            continue
        images = []
        for name in block['images']:
            src = IMAGES[name]
            width, height = Image.open(PUBLIC / src.lstrip('/')).size
            images.append({'src': src, 'width': width, 'height': height})
        block['images'] = images


def main(docx: Path):
    blocks = build_blocks(read_items(docx))
    sections = split_sections(blocks)
    for section in sections:
        with_dimensions(section['blocks'])
    title = sections[0]['blocks'][0]['text']
    out = f'''/**
 * Conteúdo do guia técnico "{title}", transcrito sem alterações do documento (inclusive a
 * grafia original). Arquivo gerado por tools/generate-guide.py: não edite à mão.
 */

export interface GuideImage {{
  src: string
  width: number
  height: number
}}

export type GuideBlock =
  | {{
      type: 'title' | 'family' | 'genus' | 'subheading' | 'p'
      text: string
    }}
  | {{ type: 'species'; text: string; scientificName: string }}
  | {{ type: 'figure'; images: GuideImage[]; labels?: string[]; caption?: string }}

export interface GuideSection {{
  slug: string
  /** Rótulo no índice do guia. */
  label: string
  blocks: GuideBlock[]
}}

export const GUIDE_TITLE = {json.dumps(title, ensure_ascii=False)}

/** Seções do guia, na ordem do documento. */
export const GUIDE_SECTIONS: GuideSection[] = {json.dumps(sections, ensure_ascii=False, indent=2)}
'''
    (ROOT / 'src/content/guide.ts').write_text(out, encoding='utf-8')
    counts = {s['slug']: len(s['blocks']) for s in sections}
    print('seções:', counts)


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]))
