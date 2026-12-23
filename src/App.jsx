import { useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import { getQualityPreset } from './utils/device'
import Experience from './components/Experience'

export default function App() {
  const [data, setData] = useState(null)
  const [playId, setPlayId] = useState(0)
  const quality = useMemo(() => getQualityPreset(), [])

  useEffect(() => {
    loadFonts().then((stacks) => {
      const atlas = buildAtlas(languages, stacks)
      const t0 = performance.now()
      const flower = buildFlower(atlas.entries, { density: quality.density })
      console.info(`[flower] ${flower.count} sentences · ${flower.languages} languages · ${quality.isMobile ? 'mobile' : 'desktop'} · ${(performance.now() - t0) | 0} ms`)
      setData({ atlas, flower })
    })
    const onKey = (e) => (e.key === 'r' || e.key === 'R') && setPlayId((n) => n + 1)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [quality])

  return (
    <>
      {!data && (
        <div className="loading" aria-live="polite">
          <span>I love you · 117 languages</span>
        </div>
      )}
      <Canvas
        dpr={quality.dpr}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        camera={{ fov: 38, near: 0.05, far: 250, position: [3, 2, 4] }}
      >
        {data && <Experience key={playId} atlas={data.atlas} flower={data.flower} playId={playId} quality={quality} />}
      </Canvas>
      <div className="hud">
        <span className="hud-title">I love you · 117 languages</span>
        <button className="hud-btn" type="button" onClick={() => setPlayId((n) => n + 1)} aria-label="Replay animation">
          ↻ Replay
        </button>
      </div>
    </>
  )
}
