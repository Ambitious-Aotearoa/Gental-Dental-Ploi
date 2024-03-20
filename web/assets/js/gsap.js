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

gsap.registerPlugin(ScrollTrigger)

// function startPoint() {
//   return window.innerWidth <= 991 ? 'header' : 'header'
// }
// var offset = $(startPoint()).height()

var offset = $('header').height()

let sections = gsap.utils.toArray('.panel')
gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.container',
    start: 'top top+=' + offset,
    pin: true,
    scrub: 1,
    snap: 1 / (sections.length - 1),
    end: () => '+=' + document.querySelector('.container').offsetWidth,
    markers: {
      startColor: 'green',
    },
  },
})
