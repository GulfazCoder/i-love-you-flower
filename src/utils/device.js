/**
 * Detects mobile / touch devices and returns a tuned rendering preset
 * so the scene runs smoothly at 60fps on phones without sacrificing desktop fidelity.
 */
export function isMobileDevice() {
  if (typeof window === 'undefined') return false
  const coarse = window.matchMedia?.('(pointer: coarse)')?.matches ?? false
  const small = Math.min(window.innerWidth, window.innerHeight) < 768
  const ua = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')
  return coarse || small || ua
}

export function getQualityPreset() {
  const q = new URLSearchParams(window.location.search).get('q')
  const mobile = q === 'low' ? true : q === 'high' ? false : isMobileDevice()

  if (mobile) {
    return {
      isMobile: true,
      density: 0.55,
      dpr: [1, 1.5],
      quadSegments: 4,
      reflectorRes: 512,
      reflectorBlur: [0, 0],
      reflectorMixBlur: 0,
      reflectorDepthScale: 0,
      multisampling: 0,
      dustCount: 350,
    }
  }

  return {
    isMobile: false,
    density: 1,
    dpr: [1, 2],
    quadSegments: 8,
    reflectorRes: 1024,
    reflectorBlur: [160, 40],
    reflectorMixBlur: 0.25,
    reflectorDepthScale: 0.35,
    multisampling: 4,
    dustCount: 700,
  }
}
