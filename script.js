// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav__toggle');
    const navList = document.querySelector('.nav__list');
    


    if (navToggle && navList) {
        navToggle.addEventListener('click', function() {
            // Toggle mobile menu visibility
            if (navList.style.display === 'flex') {
                navList.style.display = 'none';
                navToggle.setAttribute('aria-label', 'Open menu');
            } else {
                navList.style.display = 'flex';
                navToggle.setAttribute('aria-label', 'Close menu');
            }
        });
        
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 767) {
                navList.style.display = 'flex';
            } else {
                navList.style.display = 'none';
                navToggle.setAttribute('aria-label', 'Open menu');
            }
        });
    }
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});


