document.addEventListener('DOMContentLoaded', function () {
  gsap.registerPlugin(ScrollTrigger)

  marquee()
  function marquee() {
    const tween = gsap
      .to('.marquee__part', {
        xPercent: -100,
        repeat: -1,
        duration: 20,
        ease: 'linear',
      })
      .totalProgress(0.5)
  }
})

window.onload = function () {
  gsap.registerPlugin(ScrollTrigger)

  let sections = gsap.utils.toArray('.panel')

  let anim // Define animation variable outside to manage it in updateAnimation

  function updateAnimation(matchMedia) {
    // Kill the existing animation and ScrollTrigger instances if they exist
    if (anim) {
      anim.kill()
    }
    ScrollTrigger.getAll().forEach((st) => st.kill())

    anim = gsap.to(sections, {
      xPercent: matchMedia.matches ? -100 * (sections.length - 1) : -100 * (sections.length - 0.5),
      ease: 'none',
      scrollTrigger: {
        trigger: '.container',
        start: matchMedia.matches ? 'top top+=100' : 'top top+=0',
        pin: true,
        scrub: 1,
        snap: false,
        end: () => '+=' + document.querySelector('.container').offsetWidth,
      },
    })
  }

  // Create MediaQueryList object
  let mql = window.matchMedia('(min-width: 1024px)')

  // Initial check
  updateAnimation(mql)

  // Add listener for changes
  mql.addEventListener('change', (e) => updateAnimation(e))

  ScrollTrigger.refresh()
}
