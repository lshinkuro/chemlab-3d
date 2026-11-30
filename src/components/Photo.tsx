import { useState } from 'react'
import photos from '../data/photos.json'
import { useT } from '../lib/i18n'

export type PhotoData = { src: string; page: string; artist: string; license: string; licenseUrl: string | null; alt: string; article?: string }

export const elementPhoto = (z: number) => (photos.elements as Record<string, PhotoData | null>)[z] ?? null
export const lessonPhoto = (slug: string) => (photos.lessons as Record<string, PhotoData | null>)[slug] ?? null
export const equipmentPhoto = (id: string) => (photos.equipment as Record<string, PhotoData | null>)[id] ?? null
export const stationPhoto = (id: string) => (photos.stations as Record<string, PhotoData | null>)[id] ?? null

// Freely licensed Wikimedia photo with the attribution its licence requires (author, licence, link).
export default function Photo({ photo, alt, className = '' }: { photo: PhotoData; alt: string; className?: string }) {
  const t = useT()
  const [failed, setFailed] = useState(false)
  if (failed) return null // offline and not cached: hide instead of showing a broken image
  return (
    <figure className={`photo ${className}`}>
      <img src={photo.src} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      <figcaption>
        {t('Foto')}: <a href={photo.page} target="_blank" rel="noreferrer">{photo.artist}</a>,{' '}
        {photo.licenseUrl ? <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a> : photo.license}, via Wikimedia Commons
      </figcaption>
    </figure>
  )
}
