import { getPayload } from 'payload'
import config from '@payload-config'
import { Media } from '@/payload-types'
import Image from 'next/image'

const FALLBACK_ICON_URL = '/logo-kaming.png'

export const Icons = async () => {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'settings' })
  const icon = settings.icon as Media | null | undefined

  return (
    <Image
      src={icon?.url || FALLBACK_ICON_URL}
      alt={icon?.alt || 'Kaming Icon'}
      width={icon?.width || 640}
      height={icon?.height || 640}
    />
  )
}
