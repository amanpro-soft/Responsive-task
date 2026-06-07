document.addEventListener("DOMContentLoaded", () => {
            // Mobile Menu Toggle
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            const closeMenuBtn = document.querySelector('.close-menu-btn');
            const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');

            mobileMenuBtn.addEventListener('click', () => {
                mobileMenuOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            });

            closeMenuBtn.addEventListener('click', () => {
                mobileMenuOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            });

            // Select major elements to animate on scroll
            const selectors = [
                '.hero-heading', '.hero-buttons', '.marquee-container', 
                '.products-header', '.product-card', '.vibe-tag', 
                '.reviews-badge', '.reviews-heading', '.review-card', 
                '.latte-header', '.latte-card', 
                '.cafe-image-col', '.cafe-text-col', 
                '.journal-header', '.journal-card', 
                '.about-card', '.newsletter-container', '.main-footer'
            ];
            
            const elementsToAnimate = document.querySelectorAll(selectors.join(', '));
            
            // Add the base animation class to all selected elements
            elementsToAnimate.forEach(el => el.classList.add('animate-on-scroll'));

            // Setup Intersection Observer
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        // Unobserve after animating so it only animates once per load
                        observer.unobserve(entry.target);
                    }
                });
            }, { 
                threshold: 0.1, // Trigger when 10% of the element is visible
                rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the very bottom
            });

            // Start observing
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                observer.observe(el);
            });
        });
