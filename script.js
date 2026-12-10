const menuButton = document.querySelector('.menu-toggle');
const navList = document.querySelector('nav ul');


if (menuButton && navList){
    menuButton.addEventListener('click', function () {
        navList.classList.toggle('active');

        const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', !isExpanded);
    });
}