import gsap from 'gsap'

/**
 * One master timeline (~30 s) drives the flower AND the camera, so they stay in step.
 *
 *  0–5   a tiny closed bud of sentences appears on a short stem
 *  5–10  the bud grows, the stem rises, sentences keep arriving, sepals and leaves form
 *  10–16 outer petals unfold one by one
 *  16–23 inner petals assemble and bloom; the spiral centre forms
 *  23–27.5 zoom in close to "I Love You" in English on a petal and hold briefly
 *  27.5–32 final zoom out to reveal the full bloom + mirror reflection, then free orbit
 */
export const DURATION = 32

export function createGrowthTimeline(u, cam, { focus, onComplete } = {}) {
  const set = {
    uGrow: 0.06, uAssemble: 0, uBudScale: 0.16, uBloom: 0, uLeaf: 0, uLeafOpen: 0, uSway: 0, uDust: 0, uHeroWord: 0,
  }
  for (const [k, v] of Object.entries(set)) u[k].value = v
  Object.assign(cam, { radius: 4.2, az: 32, el: 13, follow: 1, tx: 0, ty: 1.2, tz: 0 })

  const f = focus || { x: 0, y: 6.8, z: 0.6, az: 180, el: 35 }

  const tl = gsap.timeline({ defaults: { lazy: false }, onComplete })
  tl.to(u.uDust, { value: 1, duration: 4, ease: 'sine.out' }, 0)
    .to(u.uAssemble, { value: 1, duration: 22, ease: 'none' }, 0.4)
    .to(u.uBudScale, { value: 1, duration: 10, ease: 'power1.inOut' }, 0.4)
    .to(u.uGrow, { value: 1, duration: 13.5, ease: 'sine.inOut' }, 1.0)
    .to(u.uLeaf, { value: 1, duration: 8.5, ease: 'sine.inOut' }, 4.5)
    .to(u.uLeafOpen, { value: 1, duration: 7.5, ease: 'sine.inOut' }, 8.5)
    .to(u.uBloom, { value: 1, duration: 13, ease: 'sine.inOut' }, 10)
    .to(u.uSway, { value: 1, duration: 4, ease: 'sine.inOut' }, 22)
    // camera: three-quarter on the bud, follow the growth, circle the bloom
    .to(cam, { radius: 7.2, az: 68, el: 14, duration: 10, ease: 'sine.inOut' }, 0)
    .to(cam, { radius: 9.2, az: 112, el: 19, duration: 6, ease: 'sine.inOut' }, 10)
    .to(cam, { radius: 10.5, az: 162, el: 30, follow: 0.6, ty: 5.6, duration: 7, ease: 'sine.inOut' }, 16)
    // zoom in on English "I Love You", hold gently, then final zoom out for user exploration
    .to(cam, { radius: 2.8, az: f.az, el: f.el, follow: 0, tx: f.x, ty: f.y, tz: f.z, duration: 2.6, ease: 'power2.inOut' }, 23)
    .to(u.uHeroWord, { value: 1, duration: 1.2, ease: 'sine.out' }, 24.0)
    .to(cam, { az: f.az + 5, duration: 1.9, ease: 'sine.inOut' }, 25.6)
    .to(u.uHeroWord, { value: 0, duration: 1.1, ease: 'sine.in' }, 27.2)
    .to(cam, { radius: 21, az: 236, el: 6, follow: 0, tx: 0, ty: 0.9, tz: 0, duration: 4.5, ease: 'power2.inOut' }, 27.5)
  return tl
}
