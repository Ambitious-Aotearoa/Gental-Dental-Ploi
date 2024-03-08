document.addEventListener('DOMContentLoaded', (event) => {
  gsap.registerPlugin(ScrollTrigger)
  let currentScroll = 0
  let isScrollingDown = true

  const tween = gsap
    .to('.marquee__part', {
      xPercent: -100,
      repeat: -1,
      duration: 20,
      ease: 'linear',
    })
    .totalProgress(0.5)

  gsap.set('.marquee__inner', { xPercent: -50 })

  let sections = gsap.utils.toArray('.panel')

  gsap.to(sections, {
    xPercent: -100 * (sections.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: '.container',
      pin: true,
      scrub: 1,
      snap: 1 / (sections.length - 1),
      end: () => '+=' + document.querySelector('.container').offsetWidth,
    },
  })
})
