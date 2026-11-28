import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa6'
import { LuExternalLink } from 'react-icons/lu'

/** Picks a brand icon from the social link label (e.g. "YouTube", "Instagram"). */
export function SocialIcon({ label, className }: { label: string; className?: string }) {
  const l = label.toLowerCase()
  if (l.includes('youtube')) return <FaYoutube aria-hidden className={className} />
  if (l.includes('instagram')) return <FaInstagram aria-hidden className={className} />
  if (l.includes('facebook')) return <FaFacebookF aria-hidden className={className} />
  return <LuExternalLink aria-hidden className={className} />
}
