document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('nav-menu-active');
            
            // Toggle icon between hamburger and close (if using text/emoji, otherwise let CSS handle it)
            if (navLinks.classList.contains('nav-menu-active')) {
                mobileMenuBtn.innerHTML = '<i class="fa-solid fa-times"></i>'; // Close symbol
            } else {
                mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>'; // Hamburger symbol
            }
        });
    }

    // Feedback Form Submission (Interactive Feedback)
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation
            const nameInput = document.getElementById('customer-name').value;
            if (nameInput.trim() === '') {
                alert('Please enter your name.');
                return;
            }

            // Simulate submission
            const btn = feedbackForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                feedbackForm.innerHTML = `
                    <div style="text-align: center; padding: 2rem 0;">
                        <h3 style="color: var(--color-dusty-rose); font-family: var(--font-heading); margin-bottom: 1rem;">Thank You, ${nameInput}!</h3>
                        <p style="color: var(--color-dark-grey-light);">Your feedback makes The Velvet Whisk even sweeter. We appreciate your time.</p>
                        <button onclick="location.reload()" class="btn-secondary" style="margin-top: 2rem;">Send Another</button>
                    </div>
                `;
            }, 1000);
        });
    }

    // Set Active Link based on current page
    const currentPath = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-item-link');
    
    navItems.forEach(item => {
        const linkPath = item.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            item.classList.add('nav-active');
        }
    });
});
