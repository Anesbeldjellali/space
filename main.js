let menu = document.querySelector('.menu');
let close = document.querySelector('.close');
let ul = document.querySelector('.ul');

close.style.display = 'none';
menu.addEventListener('click', () => {
    ul.style.display = 'block'
    close.style.display = 'inline-block'
    menu.style.display = 'none'
});

close.addEventListener('click', () => {
    ul.style.display = 'none'
    close.style.display = 'none'
    menu.style.display = 'block'
});

