$('nav .hamburger').click(function () {
  $('.topLevel').toggle()
})

$('.topLevel div').click(function () {
  $(this).find('ul').toggle()
})
