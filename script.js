// Set the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll for in-page links (accounts for the 65px navbar)
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
        var id = this.getAttribute('href');
        if (id.length > 1 && document.querySelector(id)) {
            e.preventDefault();
            document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Bootstrap ScrollSpy: highlights the menu link of the section in view
bootstrap.ScrollSpy.getOrCreateInstance(document.body, {
    target: '#mainMenu',
    rootMargin: '0px 0px -60%'
});
