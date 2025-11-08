const burger = document.getElementById('hamburger');
const menu   = document.querySelector('.menu');

burger.addEventListener('click', () => menu.classList.toggle('open'));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', evt => {
    evt.preventDefault();
    document.querySelector(link.getAttribute('href'))
            .scrollIntoView({behavior:'smooth'});
    menu.classList.remove('open');
  });
});
