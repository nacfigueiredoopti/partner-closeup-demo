import { useFlag } from '../useFlag'

export default function Banner() {
  const { variables } = useFlag('registration_status', {
    status: 'open',
    message: 'Invitations are now open — limited seats available.',
    cta_label: 'Request invite',
  })

  const status = variables.status

  return (
    <div className={`banner ${status === 'waitlist' ? 'waitlist' : ''} ${status === 'closed' ? 'closed' : ''}`}>
      <strong>{status === 'closed' ? 'Registration closed —' : status === 'waitlist' ? 'Waitlist open —' : 'Now inviting partners —'}</strong>{' '}
      {variables.message}{' '}
      <a href="#register" style={{ textDecoration: 'underline' }}>{variables.cta_label}</a>
    </div>
  )
}
