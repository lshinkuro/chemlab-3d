import { SITE_URL } from '../lib/meta'
import { useT } from '../lib/i18n'

// WhatsApp share link: opens the app on phones and WhatsApp Web on computers.
export default function ShareButton({ text, path = location.pathname }: { text: string; path?: string }) {
  const t = useT()
  const href = `https://wa.me/?text=${encodeURIComponent(`${text} ${SITE_URL}${path}`)}`
  return <a className="btn btn-share" href={href} target="_blank" rel="noreferrer">{t('📲 Bagikan ke WhatsApp')}</a>
}
