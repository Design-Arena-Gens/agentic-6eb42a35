'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'

const SolarSystem = dynamic(() => import('./SolarSystem'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#000',
      color: '#fff'
    }}>
      Loading Solar System...
    </div>
  )
})

export default function Home() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <SolarSystem />
      </Suspense>
    </main>
  )
}
