const hamburger = document.querySelector('.hamburger');
const navlinks = document.querySelector('.nav_link');

hamburger.addEventListener('click',() =>{
    navlinks.classList.toggle('active');
});

