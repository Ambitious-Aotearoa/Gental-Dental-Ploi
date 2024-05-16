// function navigation() {
//   // Toggle hamburger menu
//   $('.hamburger').click(function (event) {
//     event.stopPropagation()
//     var topLevel = $('.topLevel')
//     topLevel.toggle()

//     if (!topLevel.is(':visible')) {
//       // If hamburger menu is closed, hide all ul elements inside topLevel
//       $('.topLevel div ul').hide()
//     }

//     // Check if nav is open - add css
//     if (topLevel.is(':visible')) {
//       $('html, body').css('overscroll-behavior', 'none')
//       $('body').css('overflow-y', 'hidden')
//     } else {
//       $('html, body').css('overscroll-behavior', 'auto')
//       $('body').css('overflow-y', 'unset')
//     }
//   })

//   //show dropdowns when clicking on menu items
//   $('.topLevel div').click(function (e) {
//     e.stopPropagation()
//     $(this).find('.viewWrapper').toggle()
//     if (window.innerWidth <= 992) {
//       if ($(this).find('.viewWrapper').is(':visible')) {
//         $(this).find('i').css('transform', 'rotate(180deg)')
//       } else {
//         $(this).find('i').css('transform', 'rotate(0deg)')
//       }
//     }
//   })

//   $('.dropdown').hover(
//     function () {
//       $('html, body').css('overscroll-behavior', 'none')
//       $('body').css('overflow-y', 'hidden')
//       $('.body-wrapper').addClass('functionClass')
//     },
//     function () {
//       $('html, body').css('overscroll-behavior', 'auto')
//       $('body').css('overflow-y', 'unset')
//       $('.body-wrapper').removeClass('functionClass')
//     }
//   )

//   /////Close hamburger menu and ul toggles when clicking outside on mobile devices
//   $(document).click(function (event) {
//     if (window.innerWidth <= 992) {
//       var target = $(event.target)

//       // Check if the clicked element is not within the navigation menu or the hamburger button
//       if (!target.closest('nav').length && !target.hasClass('hamburger')) {
//         $('.topLevel').hide()
//         $('.topLevel div ul').hide()
//         $('html, body').css('overscroll-behavior', 'auto')
//         $('body').css('overflow-y', 'unset')
//       }
//     }
//   })
// }

// //stop menu from disappearing when adjusting browser from mobile to desktop
// function checkMediaQuery() {
//   const mediaQuery = window.matchMedia('(min-width: 992px)')
//   // Check if the media query matches
//   if (!mediaQuery.matches) {
//     $('.topLevel').css('display', 'none')
//   } else {
//     $('.topLevel').css('display', 'flex')
//   }
// }

// //load when ready
// $(document).ready(function () {
//   navigation()
//   checkMediaQuery()
// })

// // Check on browser resize
// $(window).resize(function () {
//   checkMediaQuery()
// })

//old nav css
//nav{
//     z-index: 10;
//     max-height: calc(100vh - 70px);
//     overflow-y: scroll;
//     font-family: $header-font;
//     .topLevel{
//       position: static;
//       margin: 0;
//       padding: 0;
//       list-style-type: none;
//       > div{
//         display: block;
//         background: white;
//         border-bottom:1px solid $accent-150;

//         a {
//           color: #292929 !important;
//           text-decoration: none !important;
//           padding:$base-font-size;
//         }

//         &:not(.dropdown){
//           a{
//             display: block;
//             width:100%;
//           }
//         }

//         &.dropdown{
//           padding:0;
//           > p{
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             margin-bottom:0;
//             // background:$accent-50;
//             i{
//               @include transition;
//               margin-right:$md;
//               color:$base-accent-color;
//             }
//           }
//         }

//         .secondLevel{
//           ul{
//             position: static;
//             left: 0px;
//             width: 100%;
//             margin: 0;
//             li{
//               display: block;
//               a{
//                 display: flex;
//                 align-items: center;
//                 padding: $base-font-size;
//                 img{
//                   @include transition;
//                   width:40px;
//                   margin-right: 10px;
//                 }
//               }
//             }
//           }
//           ul.animate{
//             li:hover{
//                 a{
//                   img{
//                     margin-right:20px;
//                     transform: scale(1.2);
//                     @include transition;
//                   }
//                 }
//               }
//           }

//           .firstnav{
//             > li{
//                 margin: 20px 0;
//                 span{
//                     text-transform: uppercase;
//                     color:$accent-500;
//                     padding: 0 $base-font-size;
//                     font-family: $body-font;
//                 }
//             }
//             > li:first-of-type{
//                 margin-top:0;
//                 padding-top:$base-font-size*1.2;
//             }
//           }
//         }

//         @include transition;
//         &:hover {
//           @include transition;
//         }
//       }

//       ////mobile jq
//       .viewWrapper,
//       &:hover .secondLevel .viewWrapper{
//         display: none;
//       }
//     }

//     .blogNav{

//         // margin-top: $base-font-size*1.5;
//         padding:$base-font-size;
//         a{
//           text-align: left;
//           .date{
//             color:$base-accent-color
//           }
//           div{
//             display: flex;
//             justify-content: flex-end;
//             img{
//               max-width:150px;
//             }
//           }
//           .title{
//             font-family: $header-font;
//             font-size:$base-font-size*1.5;
//             line-height: 1;
//           }
//         }
//         &:hover{
//           @include transition;
//           background-color: $accent-700;
//         }

//       }

//     @media(min-width:992px){
//       max-height: unset;
//       overflow-y: unset;

//       .hamburger{
//         display: none;
//       }

//       .topLevel{
//         display: flex;
//         position: relative;
//         width: 100%;
//         text-align: center;
//         > div {
//           width:100%;
//           a{
//           display: block;
//           }
//           &.dropdown{
//             > p{
//               justify-content: center;
//               i{
//                 margin-right: 0;
//                 transition: all .3s ease-in;
//               }
//               &:last-of-type{
//                 margin-right: $base-font-size;
//               }
//             }
//           }

//           .secondLevel {
//             z-index: 1;
//             margin-top:0;
//             // background-color:rgba(0,0,0,0.75);
//             position: absolute;
//             // width: 100vw;
//             // height:calc(100vh - 130px);
//             left:0px;
//             opacity: 0;
//             transform-origin: 0 0;
//             transform: scaleY(0);
//             overflow-y:scroll ;
//             ul{
//               background-color: $white;
//               li{
//                 a{
//                   justify-content: flex-start;
//                   img{
//                     width: 20px;
//                   }
//                 }
//               }
//             }
//           }

//           &:hover{
//             .secondLevel{
//               opacity: 1;
//               transform: scaleY(1);
//               transition:all .3s linear;
//               .viewWrapper {
//                 display: block;
//                 width: 100%;
//               }
//             }
//           }
//         }

//         .dropdown:first-of-type {
//             p{
//                 justify-content: left;
//                 // padding-left: 20px;
//             }
//             ul{
//                 padding: 20px 0;
//                 width:25vw;
//                 // li{
//                 //     padding-left: 20px;
//                 // }
//             }
//         }

//         .blog-style{
//             .firstnav{
//                 display: flex;
//                 width: 100vw;
//                 text-align: left;
//                 li{
//                     width: 25vw;
//                 }
//             }
//         }

//         .dropdown:last-of-type {
//             .secondLevel{
//                 left:unset;
//                 right:0;
//             }
//             p{
//                 justify-content: right;
//                 // padding-right: 20px;
//             }
//             ul{
//                 width:25vw;
//                 margin-left: auto;
//                 padding: 20px 0;
//                 li{
//                     padding-left: 20px;
//                 }
//             }
//         }

//         .blogNav{
//           padding:$md;
//         }
//       }

//       .topLevel > div:hover i{
//         transition: all .3s ease-in;
//         transform: rotate(180deg);
//       }
//     }

//     @media(min-width:1300px){
//       .topLevel div{
//         .secondLevel{
//           ul{
//             li{
//               min-width:20%;
//               a img{
//                   width:2.1vw;
//               }
//             }
//           }
//         }
//         &:hover{
//           .secondLevel{
//             .viewWrapper{
//               display:flex;
//               .blogNav{
//                 max-width:25%;
//               }
//             }
//           }
//         }
//       }

//         .topLevel .blog-style{
//             .firstnav{
//                 width: 75vw;
//                 li{
//                     width: 25%;
//                     ul li{
//                         width: 100%;
//                     }
//                 }
//             }
//         }
//     }

//     @media(min-width:1600px){

//         .topLevel > div.dropdown:first-of-type {
//             p{
//                 padding-left: $md;
//             }
//             .secondLevel ul{
//                 a{
//                     padding-left:$md;
//                 }
//             }
//         }
//         .topLevel > div.dropdown:last-of-type {
//             p{
//                 padding-right: $md;
//             }

//         }

//         .topLevel .blog-style{
//             .firstnav{
//                 width: 75vw;
//                 padding-left: $md;
//             }
//         }
//     }
//   }
