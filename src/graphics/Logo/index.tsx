import { getPayload } from 'payload'
import config from '@payload-config'
import { Media } from '@/payload-types'
import Image from 'next/image'

const FALLBACK_LOGO_URL = '/logo-kaming.png'

export const Logos = async () => {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'settings' })
  const logo = settings.logo as Media | null | undefined

  return (
    <Image
      src={logo?.url || FALLBACK_LOGO_URL}
      alt={logo?.alt || 'Kaming Logo'}
      width={logo?.width || 640}
      height={logo?.height || 640}
    />
  )
}
