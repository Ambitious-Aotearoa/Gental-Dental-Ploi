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

//   function animation() {
let scrollPoint = window.innerWidth <= 991 ? '-125' : '-100'
let navheight = document.querySelector('nav').offsetHeight
let sections = gsap.utils.toArray('.panel')

gsap.to(sections, {
  xPercent: scrollPoint * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.container',
    start: 'top top+=' + navheight,
    pin: true,
    scrub: 1,
    end: () => '+=' + document.querySelector('.container').offsetWidth,
    // markers: {
    //   startColor: 'green',
    // },
  },
})

//   let mm = gsap.matchMedia()
//   mm.add('(max-width: 1023px)', () => {
//     animation()
//   })
//   mm.add('(min-width: 1024px)', () => {
//     animation()
//   })
