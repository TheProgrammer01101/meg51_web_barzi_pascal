const menu = document.querySelector('#menu');
const navLinks = document.querySelector('.nav-links');
menu.onclick = function () {
    menu.classList.toggle('open');
    navLinks.classList.toggle('open');
}