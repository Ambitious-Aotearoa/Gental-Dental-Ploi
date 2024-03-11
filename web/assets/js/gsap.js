document.addEventListener('DOMContentLoaded', function () {
  gsap.registerPlugin(ScrollTrigger)

  marquee()
  function marquee() {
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
  }

  let sections = gsap.utils.toArray('.panel')
  // Function to update the ScrollTrigger animation based on media query
  function updateAnimation(matchMedia) {
    gsap.to(sections, {
      xPercent: matchMedia.matches ? -100 * (sections.length - 1) : -100 * (sections.length - 0.5),
      ease: 'none',
      scrollTrigger: {
        trigger: '.container',
        start: matchMedia.matches ? 'top top+=100' : 'top top+=0', // Example adjustment based on media query
        pin: true,
        scrub: 1,
        snap: false,

        end: () => '+=' + document.querySelector('.container').offsetWidth,
        // markers: {
        //   startColor: 'green',
        // },
      },
    })
  }

  // Create MediaQueryList object
  let mql = window.matchMedia('(min-width: 1024px)')

  // Initial check
  updateAnimation(mql)

  // Add listener for changes
  mql.addEventListener('change', updateAnimation)
})
