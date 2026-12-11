const menu = document.querySelector('.menu');
const links = document.querySelector('.links');

if (menu && links) {

    menu.addEventListener('click', () => {
        links.classList.toggle('open');
    });

    document.querySelectorAll('.links a').forEach(function(a) {

        a.addEventListener('click', function() {
            links.classList.remove('open');
        });

    });

}

const themeBtn = document.getElementById('themeToggle');

if (themeBtn) {

    themeBtn.addEventListener('click', function() {

        document.body.classList.toggle('dark');

        if (document.body.classList.contains('dark')) {
            themeBtn.textContent = '☀️';
        } else {
            themeBtn.textContent = '🌙';
        }

    });

}