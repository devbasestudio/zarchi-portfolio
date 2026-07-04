document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // MOBILE NAVIGATION (HAMBURGER MENU)
    // ==========================================================================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu visibility
    const toggleMenu = () => {
        const isOpen = navMenu.classList.toggle('open');
        hamburgerBtn.classList.toggle('open');
        hamburgerBtn.setAttribute('aria-expanded', isOpen);
        
        // Prevent body scroll when menu is open on mobile
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    // Close menu when a link is clicked
    const closeMenu = () => {
        navMenu.classList.remove('open');
        hamburgerBtn.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    hamburgerBtn.addEventListener('click', toggleMenu);
    navLinks.forEach(link => link.addEventListener('click', closeMenu));


    // ==========================================================================
    // ACTIVE NAVIGATION LINK HIGHLIGHTING (SCROLL OBSERVER)
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    // Intersection Observer Configuration for Active Navigation Highlighting
    const navObserverOptions = {
        root: null, // Viewport
        rootMargin: '-20% 0px -60% 0px', // Adjust triggers near center of screen
        threshold: 0
    };

    const navObserverCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                const currentActiveLink = document.querySelector('.nav-link.active');
                const targetLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                
                if (currentActiveLink) {
                    currentActiveLink.classList.remove('active');
                }
                if (targetLink) {
                    targetLink.classList.add('active');
                }
            }
        });
    };

    const sectionNavObserver = new IntersectionObserver(navObserverCallback, navObserverOptions);
    sections.forEach(section => sectionNavObserver.observe(section));


    // ==========================================================================
    // SCROLL REVEAL ANIMATIONS (EXTRA ANIMATIONS ON SCROLL)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Trigger slightly before element bottom enters viewport
        threshold: 0.1
    };

    const revealObserverCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once visible to optimize performance
                observer.unobserve(entry.target);
            }
        });
    };

    const elementRevealObserver = new IntersectionObserver(revealObserverCallback, revealObserverOptions);
    revealElements.forEach(el => elementRevealObserver.observe(el));


    // ==========================================================================
    // LIGHTBOX / DIALOG GALLERY COMPONENT
    // ==========================================================================
    const lightboxDialog = document.getElementById('lightbox-dialog');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCategory = document.getElementById('lightbox-category');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const projectItems = document.querySelectorAll('.project-item');

    // Open Lightbox Modal
    const openLightbox = (e) => {
        const item = e.currentTarget;
        const img = item.querySelector('.project-img');
        
        // Read project data attributes
        const category = item.getAttribute('data-category') || '';
        const title = item.getAttribute('data-title') || '';
        const desc = item.getAttribute('data-desc') || '';
        const imgSrc = img.getAttribute('src');
        const imgAlt = img.getAttribute('alt');

        // Populate Lightbox elements
        lightboxImg.setAttribute('src', imgSrc);
        lightboxImg.setAttribute('alt', imgAlt);
        lightboxCategory.textContent = category;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;

        // Open as modal dialog
        lightboxDialog.showModal();
        
        // Disable page body scrolling
        document.body.style.overflow = 'hidden';
    };

    // Close Lightbox Modal
    const closeLightbox = () => {
        lightboxDialog.close();
        
        // Re-enable page body scrolling
        document.body.style.overflow = '';
    };

    // Register project click listeners
    projectItems.forEach(item => {
        item.addEventListener('click', openLightbox);
    });

    // Close on button click
    lightboxClose.addEventListener('click', closeLightbox);

    // Close when clicking outside content (on the backdrop overlay)
    lightboxDialog.addEventListener('click', (e) => {
        // If the clicked target is the dialog wrapper itself (and not its children)
        if (e.target === lightboxDialog) {
            closeLightbox();
        }
    });

    // Listen to dialog close event (e.g. if closed via ESC key) to re-enable scrolling
    lightboxDialog.addEventListener('close', () => {
        document.body.style.overflow = '';
    });
});
