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

function startPoint() {
  return window.innerWidth <= 991 ? '.logo' : 'header'
}
var offset = $(startPoint()).outerHeight(true)

let sections = gsap.utils.toArray('.panel')
gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: '.container',
    start: 'top top+=' + offset,
    pin: true,
    scrub: 1,
    // snap: 1 / (sections.length - 1),
    end: () => '+=' + document.querySelector('.container').offsetWidth,
    markers: {
      startColor: 'green',
    },
  },
})

//   let sections = gsap.utils.toArray('.panel')

//   function updateAnimation(matchMedia) {
//     gsap.to(sections, {
//       xPercent: matchMedia.matches ? -100 * (sections.length - 1) : -100 * (sections.length - 0.5),
//       ease: 'none',
//       scrollTrigger: {
//         trigger: '.container',
//         start: matchMedia.matches ? 'top top+=100' : 'top top+=0', // Example adjustment based on media query
//         pin: true,
//         scrub: 1,
//         snap: false,

//         end: () => '+=' + document.querySelector('.container').offsetWidth,
//         // markers: {
//         //   startColor: 'green',
//         // },
//       },
//     })
//   }

//   // Create MediaQueryList object
//   let mql = window.matchMedia('(min-width: 1024px)')

//   // Initial check
//   updateAnimation(mql)

//   // Add listener for changes
//   mql.addEventListener('change', (e) => updateAnimation(e))

//   window.addEventListener('resize', function () {
//     updateAnimation(mql)
//     ScrollTrigger.refresh()
//   })
