import { useEffect, useState } from 'react'
import { Bell, BellOff, Share } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/useAuth'
import {
  getPushStatus,
  subscribeToPush,
  unsubscribeFromPush,
  type PushStatus,
} from '../../lib/push'

type TestState = 'idle' | 'sending' | 'ok' | 'error'

/** Ativação das notificações push neste dispositivo e envio de uma notificação de teste. */
export default function PushSettings() {
  const { session } = useAuth()
  const [status, setStatus] = useState<PushStatus>('not-subscribed')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [testState, setTestState] = useState<TestState>('idle')
  const [testMessage, setTestMessage] = useState<string | null>(null)

  useEffect(() => {
    getPushStatus().then(setStatus)
  }, [])

  async function toggle() {
    if (!session) return
    setBusy(true)
    setError(null)
    if (status === 'subscribed') {
      await unsubscribeFromPush()
      setStatus('not-subscribed')
    } else {
      const result = await subscribeToPush(session.user.id)
      if (result.ok) setStatus('subscribed')
      else setError(result.error ?? 'Não foi possível ativar as notificações.')
    }
    setBusy(false)
  }

  async function sendTest() {
    setTestState('sending')
    setTestMessage(null)
    const { data, error: invokeError } = await supabase.functions.invoke('send-test-push')
    if (invokeError || !data?.ok) {
      setTestState('error')
      setTestMessage(data?.error ?? invokeError?.message ?? 'Falha ao enviar.')
      return
    }
    setTestState('ok')
    setTestMessage(`Enviada para ${data.delivered} dispositivo(s).`)
  }

  return (
    <div className="field">
      {status === 'ios-needs-install' ? (
        <div className="banner banner-info">
          <strong className="install-title">
            <Share size={14} className="icon-inline" />
            Instale o app para receber notificações
          </strong>
          <p className="install-intro">
            No iPhone/iPad, notificações só funcionam quando o app está instalado na Tela de Início
            — abrir pelo Safari ou Chrome direto não é suficiente. É rápido:
          </p>
          <ol className="install-steps">
            <li>
              Toque no ícone de <strong>Compartilhar</strong> <Share size={12} /> na barra do
              navegador
            </li>
            <li>
              Escolha <strong>"Adicionar à Tela de Início"</strong>
            </li>
            <li>Abra o app pelo ícone que aparecer na tela — não pelo navegador</li>
            <li>Volte aqui e toque em "Ativar notificações push"</li>
          </ol>
        </div>
      ) : (
        <button
          type="button"
          className="btn btn-outline btn-sm btn-auto rounded"
          onClick={toggle}
          disabled={busy || status === 'unsupported'}
        >
          {status === 'subscribed' ? (
            <>
              <BellOff size={14} /> Desativar notificações push
            </>
          ) : (
            <>
              <Bell size={14} /> Ativar notificações push neste dispositivo
            </>
          )}
        </button>
      )}
      {status === 'unsupported' && (
        <p className="field hint">Seu navegador não suporta notificações push.</p>
      )}
      {status === 'denied' && (
        <p className="field hint">
          Notificações bloqueadas nas configurações do navegador. Ative em Ajustes do navegador →
          Notificações.
        </p>
      )}
      {status === 'subscribed' && (
        <div className="push-test">
          <button
            type="button"
            className="btn btn-outline btn-sm btn-auto rounded"
            onClick={sendTest}
            disabled={testState === 'sending'}
          >
            {testState === 'sending' ? 'Enviando…' : 'Enviar notificação de teste'}
          </button>
          {testMessage && (
            <p className={`field hint ${testState === 'ok' ? 'text-ok' : 'text-danger'}`}>
              {testMessage}
            </p>
          )}
        </div>
      )}
      {error && <p className="error-text">{error}</p>}
    </div>
  )
}
