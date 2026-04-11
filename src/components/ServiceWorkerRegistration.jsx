'use client'

import { useEffect } from 'react'

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      // Unregister any active service workers
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (let registration of registrations) {
          registration.unregister().then((success) => {
            if (success) {
              console.log('Service worker explicitly unregistered.')
            }
          })
        }
      })

      // Clear all caches tied to the origin to force a fresh slate
      if ('caches' in window) {
        caches.keys().then((names) => {
          for (let name of names) {
            caches.delete(name)
            console.log(`Deleted cache: ${name}`)
          }
        })
      }
    }
  }, [])

  return null
}
