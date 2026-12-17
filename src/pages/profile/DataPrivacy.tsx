import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { deleteMyAccount, downloadMyData } from '../../lib/account'

/** Direitos do titular (LGPD): baixar os próprios dados e excluir a conta. */
export default function DataPrivacy() {
  const { session, signOut } = useAuth()
  const navigate = useNavigate()
  const [exporting, setExporting] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [typed, setTyped] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function exportData() {
    if (!session) return
    setExporting(true)
    await downloadMyData(session.user.id)
    setExporting(false)
  }

  async function deleteAccount() {
    setDeleting(true)
    setError(null)
    const { error: failure } = await deleteMyAccount()
    if (failure) {
      setError(failure)
      setDeleting(false)
      return
    }
    await signOut()
    navigate('/', { replace: true })
  }

  return (
    <section className="privacy-box">
      <h2>Seus dados</h2>
      <p className="hint">
        Você pode baixar uma cópia dos seus dados ou excluir sua conta a qualquer momento.
      </p>
      <button
        type="button"
        className="btn btn-outline btn-sm btn-auto rounded"
        onClick={exportData}
        disabled={exporting}
      >
        <Download size={14} /> {exporting ? 'Gerando…' : 'Baixar meus dados (JSON)'}
      </button>

      {!confirming ? (
        <button
          type="button"
          className="btn btn-outline btn-sm btn-auto rounded danger-outline"
          onClick={() => setConfirming(true)}
        >
          <Trash2 size={14} /> Excluir minha conta
        </button>
      ) : (
        <div className="banner banner-warn">
          <p>
            Isso apaga <strong>sua conta, seu perfil e todos os seus avistamentos e fotos</strong>,
            inclusive os já publicados. A ação não pode ser desfeita.
          </p>
          <label htmlFor="confirm-delete">
            Para confirmar, digite <strong>EXCLUIR</strong>:
          </label>
          <input
            id="confirm-delete"
            className="input"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            autoComplete="off"
          />
          {error && <p className="error-text">{error}</p>}
          <div className="row">
            <button
              type="button"
              className="btn btn-vermelho btn-sm btn-auto rounded"
              onClick={deleteAccount}
              disabled={typed !== 'EXCLUIR' || deleting}
            >
              {deleting ? 'Excluindo…' : 'Excluir definitivamente'}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm btn-auto rounded"
              onClick={() => {
                setConfirming(false)
                setTyped('')
                setError(null)
              }}
              disabled={deleting}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
