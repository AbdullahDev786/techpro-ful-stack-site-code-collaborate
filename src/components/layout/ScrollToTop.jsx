import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // always scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    // on initial load ensure page starts at top
    window.scrollTo(0, 0)
  }, [])

  return null
}
