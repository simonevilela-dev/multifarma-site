//  MENU MOBILE
const burger = document.getElementById('hamburger');
const menu   = document.querySelector('.menu');

burger.addEventListener('click', ()=> menu.classList.toggle('open'));

//  SMOOTH SCROLL (nav links)
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click',e=>{
    e.preventDefault();
    const id = link.getAttribute('href');
    document.querySelector(id).scrollIntoView({behavior:'smooth'});
    menu.classList.remove('open');
  });
});
