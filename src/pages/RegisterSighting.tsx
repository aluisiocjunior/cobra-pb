import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useFetch } from '../lib/useFetch'
import { useAuth } from '../context/useAuth'
import { EDITABLE_STATUSES } from '../lib/options'
import { STATUS_LABELS } from '../lib/types'
import type { PendingMedia } from '../components/PhotoUploader'
import Wizard from './register/Wizard'
import { emptyForm, formFromRecord, type SightingRecord } from './register/form'

type EditData =
  | { error: string }
  | { record: SightingRecord; media: PendingMedia[]; existingMedia: Record<string, string> }

/** Carrega o registro a editar, validando se o usuário pode alterá-lo. */
async function loadForEdit(editId: string, userId: string, isAdmin: boolean): Promise<EditData> {
  const { data, error } = await supabase
    .from('sightings')
    .select('*')
    .eq('id', editId)
    .maybeSingle()
  const record = data as SightingRecord | null
  if (error || !record) return { error: 'Registro não encontrado.' }
  if (record.user_id !== userId && !isAdmin) {
    return { error: 'Você só pode editar seus próprios avistamentos.' }
  }
  if (!isAdmin && !EDITABLE_STATUSES.includes(record.status)) {
    return {
      error: `Este registro está em "${STATUS_LABELS[record.status]}" e não pode ser editado.`,
    }
  }
  const { data: photos } = await supabase
    .from('sighting_photos')
    .select('*')
    .eq('sighting_id', editId)
    .order('order_index')
  const rows = photos ?? []
  return {
    record,
    media: rows.map((p) => ({ existingId: p.id, previewUrl: p.url, mediaType: p.media_type })),
    existingMedia: Object.fromEntries(rows.map((p) => [p.id, p.url])),
  }
}

export default function RegisterSighting() {
  const { session, profile, isAdmin } = useAuth()
  const navigate = useNavigate()
  const { id: editId } = useParams<{ id: string }>()
  const userId = session?.user.id ?? ''

  const { data: edit } = useFetch(
    () => (editId ? loadForEdit(editId, userId, isAdmin) : Promise.resolve(null)),
    `edit:${editId}:${userId}`,
  )

  if (!editId) {
    return (
      <Wizard
        key="new"
        initialForm={emptyForm(profile?.phone_public ?? false)}
        initialMedia={[]}
        existingMedia={{}}
        editingOthers={false}
      />
    )
  }
  if (!edit) return <p className="center-note">Carregando…</p>
  if ('error' in edit) {
    return (
      <div className="page result-page">
        <p>{edit.error}</p>
        <button
          className="btn btn-outline btn-auto rounded-full"
          onClick={() => navigate(isAdmin ? '/admin' : '/perfil?tab=meus-registros')}
        >
          Voltar
        </button>
      </div>
    )
  }
  return (
    <Wizard
      key={editId}
      initialForm={formFromRecord(edit.record)}
      initialMedia={edit.media}
      existingMedia={edit.existingMedia}
      editId={editId}
      editingOthers={isAdmin && edit.record.user_id !== userId}
    />
  )
}
