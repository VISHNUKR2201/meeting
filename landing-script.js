document.addEventListener('DOMContentLoaded', () => {

    // --- Smooth Scrolling for Sticky Navigation ---
    const stickyLinks = document.querySelectorAll('.sticky-link');

    stickyLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Account for the height of the global header (60px) + sticky nav (56px)
                const headerOffset = 116;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Intersection Observer for Active State Tracking ---
    const sections = document.querySelectorAll('.scroll-section');

    const observerOptions = {
        root: null,
        // Trigger slightly before the section hits the top of the viewport
        rootMargin: '-120px 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                // Remove active class from all links
                stickyLinks.forEach(link => {
                    link.classList.remove('active');
                });

                // Add active class to corresponding link
                const activeLink = document.querySelector(`.sticky-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');

                    // On mobile, scroll the horizontal nav to keep the active link visible
                    if (window.innerWidth <= 768) {
                        const navContainer = document.querySelector('.sticky-nav');
                        const linkRect = activeLink.getBoundingClientRect();
                        const navRect = navContainer.getBoundingClientRect();

                        // Center the active element horizontally
                        if (linkRect.left < navRect.left || linkRect.right > navRect.right) {
                            navContainer.scrollTo({
                                left: activeLink.offsetLeft - (navContainer.offsetWidth / 2) + (activeLink.offsetWidth / 2),
                                behavior: 'smooth'
                            });
                        }
                    }
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- FAQ Accordion Logic ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answerDiv = item.querySelector('.faq-answer');

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items (optional: for a strict accordion)
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                answerDiv.style.maxHeight = answerDiv.scrollHeight + "px";
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');

    if (mobileMenuBtn && mobileNavOverlay) {
        // Toggle menu
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileNavOverlay.classList.toggle('open');
            document.body.style.overflow = isOpen ? 'hidden' : '';

            // Optional: Toggle icon if it's a Material Icon
            const icon = mobileMenuBtn.querySelector('.material-symbols-outlined');
            if (icon) {
                icon.textContent = isOpen ? 'close' : 'menu';
            }
        });

        // Toggle menu visibility is handled by the mobileMenuBtn listener above

        // Close menu when clicking a standard link (but NOT a dropdown trigger)
        const navLinks = mobileNavOverlay.querySelectorAll('a:not(.dropdown-trigger)');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavOverlay.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        // --- Mobile Dropdown Toggle ---
        const mobileDropdowns = mobileNavOverlay.querySelectorAll('.nav-dropdown');
        mobileDropdowns.forEach(dropdown => {
            const trigger = dropdown.querySelector('.dropdown-trigger');
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation(); // Prevent event from bubbling up
                dropdown.classList.toggle('open');
            });
        });
    }

    // --- Pricing Tab Switching Logic ---
    const pricingTabs = document.querySelectorAll('.pricing-tab');
    const pricingGrids = document.querySelectorAll('.pricing-grid');

    if (pricingTabs.length > 0 && pricingGrids.length > 0) {
        pricingTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs
                pricingTabs.forEach(t => t.classList.remove('active'));

                // Add active class to clicked tab
                tab.classList.add('active');

                // Get target grid ID
                const targetId = tab.getAttribute('data-target');

                // Hide all grids
                pricingGrids.forEach(grid => {
                    grid.classList.remove('active-grid');
                });

                // Show target grid
                const targetGrid = document.getElementById(targetId);
                if (targetGrid) {
                    targetGrid.classList.add('active-grid');
                }
            });
        });
    }

    // --- Slide Up Animations on Scroll ---
    const animatedElements = document.querySelectorAll('.slide-up-element');

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                // Optional: Stop observing once animated if you want them to stay visible
                // animationObserver.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Trigger sligthly before it comes into view
        threshold: 0.1
    });

    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });
});
