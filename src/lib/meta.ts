import { useEffect } from 'react'

export const SITE = 'ChemLab 3D'
export const SITE_URL = 'https://chemlab-3d-eight.vercel.app' // update when the custom domain is live

// Find or create a head tag identified by `key=value`, then set `attr` on it.
function setTag(tag: 'meta' | 'link', key: string, value: string, attr: string, content: string) {
  let el = document.head.querySelector(`${tag}[${key}="${value}"]`)
  if (!el) {
    el = document.createElement(tag)
    el.setAttribute(key, value)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, content)
}

// Per-page <title>, description, canonical URL and social preview tags.
export function useMeta(title: string, description: string) {
  useEffect(() => {
    const full = title === SITE ? `${SITE}: Lab Kimia Virtual untuk SMA` : `${title} | ${SITE}`
    const url = SITE_URL + location.pathname
    document.title = full
    setTag('meta', 'name', 'description', 'content', description)
    setTag('link', 'rel', 'canonical', 'href', url)
    setTag('meta', 'property', 'og:title', 'content', full)
    setTag('meta', 'property', 'og:description', 'content', description)
    setTag('meta', 'property', 'og:url', 'content', url)
  }, [title, description])
}
