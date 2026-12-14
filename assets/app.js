const menu = document.querySelector('#menu');
const navLinks = document.querySelector('.nav-links');
menu.onclick = function () {
    menu.classList.toggle('open');
    navLinks.classList.toggle('open');
}

let heroImg = document.querySelector('.hero-img');
window.addEventListener('resize', () => {
    heroImgReposition();
})

function heroImgReposition (){
    const heroWidth = heroImg.width;
    const hiddenImgHeight = (1478 / 750) * heroWidth;
    if(window.innerWidth <= 768) {
        heroImg.style.objectPosition = `0 ${-hiddenImgHeight + heroWidth + 390}px`;
    }
    else if(window.innerWidth > 768) {
        heroImg.style.objectPosition = `0 ${-hiddenImgHeight + heroWidth + 300}px`;
    }
}

heroImgReposition();