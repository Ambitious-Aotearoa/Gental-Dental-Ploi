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

function startPoint() {
  return window.innerWidth <= 991 ? '70' : '130'
}
var offset = startPoint()

function scrollPoint() {
  return window.innerWidth <= 991 ? '-125' : '-100'
}

let sections = gsap.utils.toArray('.panel')
gsap.to(sections, {
  xPercent: scrollPoint() * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.container',
    start: 'top top+=' + offset,
    pin: true,
    scrub: 1,
    end: () => '+=' + document.querySelector('.container').offsetWidth,
    // markers: {
    //   startColor: 'green',
    // },
  },
})
