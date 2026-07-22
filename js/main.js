// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForms = document.querySelectorAll('#contactForm');

    contactForms.forEach(form => {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();

            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(form);

            try {
                const data = {};
                formData.forEach((value, key) => { data[key] = value; });
                data['_subject'] = 'New Quote Request - AL Air Duct Cleaning Nashville';
                data['_template'] = 'table';

                const response = await fetch('https://formsubmit.co/ajax/info@alhomeservices.us', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();

                if (result.success) {
                    submitBtn.textContent = 'Request Sent!';
                    submitBtn.style.background = '#1a472a';
                    // Show success message in page
                    const successMsg = document.createElement('div');
                    successMsg.style.cssText = 'background:#e8f5e9;border:2px solid #1a472a;color:#1a472a;padding:20px;border-radius:8px;margin-top:20px;font-size:16px;';
                    successMsg.innerHTML = '<strong>Thank you! Your request has been sent.</strong><br>We will contact you within 24 hours to schedule your service.';
                    form.appendChild(successMsg);
                    form.reset();
                } else {
                    throw new Error('Submission failed');
                }
            } catch (err) {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                alert('There was an error sending your request. Please call us at (615) 205-3379.');
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
});

// Phone number click tracking (optional analytics)
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
        // Analytics tracking can be added here
        console.log('Phone number clicked:', this.href);
    });
});
