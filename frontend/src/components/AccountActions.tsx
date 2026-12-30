import { useState } from 'react'
import { apiClient, ApiError } from '@/lib/api'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from './ui/Toast'
import { Button } from './ui/Button'
import { Modal } from './ui/Modal'
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card'

const providers = ['Google Calendar', 'Outlook Calendar', 'Apple Calendar', 'Microsoft Teams', 'Zoom', 'Google Meet', 'Slack', 'Discord']

export function Integrations() {
  const [selected, select] = useState('')
  return <Card>
    <CardHeader><CardTitle>Integrations</CardTitle></CardHeader>
    <CardContent className="space-y-4">
      {providers.map(name => <div key={name} className="flex items-center justify-between gap-3">
        <div>{name}<p className="text-sm text-surface-500">Not connected</p></div>
        <Button variant="neutral" onClick={() => select(name)}>Setup details</Button>
      </div>)}
      <Modal isOpen={!!selected} onClose={() => select('')} title={selected}>
        <p>This deployment has no connector configured for {selected}. Your administrator must enable the provider and configure account authorization before you can connect. No data is being shared.</p>
      </Modal>
    </CardContent>
  </Card>
}

export function AccountActions() {
  const { logout } = useAuth()
  const { success, danger } = useToast()
  const [action, setAction] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const close = () => { setAction(''); setPassword('') }
  const submit = async () => {
    setBusy(true)
    try {
      await apiClient.post('/api/auth/account-action', { action, password })
      close()
      if (action === 'Deactivate') await logout()
      else success('Request recorded', 'Your deletion request is pending review. No data has been erased.')
    } catch (err) {
      danger('Request failed', err instanceof ApiError && err.statusCode === 403 ? 'Check your password.' : 'Please try again.')
    } finally { setBusy(false) }
  }
  return <Card>
    <CardHeader><CardTitle>Account security</CardTitle></CardHeader>
    <CardContent className="space-y-4">
      <p>Two-factor authentication is not configured. SMS backup and recovery codes are unavailable on this deployment.</p>
      <div className="flex flex-wrap gap-3">
        {['Deactivate', 'Request data deletion'].map(label =>
          <Button key={label} variant="danger" onClick={() => setAction(label)}>{label}</Button>)}
      </div>
      <Modal isOpen={!!action} onClose={close} title={action}>
        <p>{action === 'Deactivate' ? 'You will be signed out and future sign-ins will be blocked. Reactivation requires administrator assistance.' : 'Submit a request for administrator review. Shared interview records are not automatically deleted.'}</p>
        <form className="mt-4 space-y-4" onSubmit={e => { e.preventDefault(); void submit() }}>
          <label className="block">Current password<input className="input" type="password" required autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} /></label>
          <Button variant="danger" type="submit" loading={busy}>Confirm {action.toLowerCase()}</Button>
        </form>
      </Modal>
    </CardContent>
  </Card>
}
