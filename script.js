document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const diagramSections = document.querySelectorAll('.diagram-section');
    const navigation = document.getElementById('top');
    const main = document.getElementById('main-content');
    const header = document.querySelector('.header');

    // The fixed header can wrap when the viewport or text size changes.
    function measureHeader() {
        document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
    }
    measureHeader();
    if ('ResizeObserver' in window) {
        new ResizeObserver(measureHeader).observe(header);
    }

    // Let ordinary links create history entries and preserve modified clicks.
    function syncSection(moveFocus) {
        const target = document.getElementById(location.hash.slice(1));
        const current = target === main ? diagramSections[0] : target?.closest('.diagram-section');

        diagramSections.forEach(section => {
            section.hidden = section !== current;
        });
        navLinks.forEach(link => {
            if (current && link.hash === '#' + current.id) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        if (moveFocus) {
            const destination = target === main ? main : current || navigation;
            destination.focus({ preventScroll: true });
            destination.scrollIntoView();
        }
    }

    window.addEventListener('hashchange', () => syncSection(true));
    syncSection(Boolean(location.hash));

    // Add parallax effect to header on scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down - add subtle shadow
            header.style.boxShadow = '0 6px 30px rgba(0, 0, 0, 0.15)';
        } else {
            // Scrolling up - normal shadow
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, false);
});
