document.addEventListener('DOMContentLoaded', function () {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const pages = document.querySelectorAll('.page');
    const heroSection = document.querySelector('.hero');
    const navItems = document.querySelectorAll('.nav-links a, .footer-links a');

    mobileMenuBtn.addEventListener('click', function () {
        navLinks.classList.toggle('active');
    });

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });

        if (pageId === 'home') {
            heroSection.classList.add('active');
        } else {
            heroSection.classList.remove('active');
            document.getElementById(`${pageId}-page`).classList.add('active');
        }

        window.scrollTo(0, 0);
        navLinks.classList.remove('active');
    }

    navItems.forEach(item => {
        if (item.getAttribute('data-page')) {
            item.addEventListener('click', function (e) {
                e.preventDefault();
                const pageId = this.getAttribute('data-page');
                showPage(pageId);
            });
        }
    });

    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
        });
    });
});
