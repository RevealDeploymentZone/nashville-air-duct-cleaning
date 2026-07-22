// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForms = document.querySelectorAll('#contactForm');
    
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Create mailto link with form data
            const subject = encodeURIComponent('Air Duct Cleaning Quote Request');
            const body = encodeURIComponent(
                `Name: ${data.name}\n` +
                `Email: ${data.email}\n` +
                `Phone: ${data.phone}\n` +
                `${data.address ? 'Address: ' + data.address + '\n' : ''}` +
                `Service: ${data.service}\n` +
                `${data['property-type'] ? 'Property Type: ' + data['property-type'] + '\n' : ''}` +
                `${data['square-footage'] ? 'Square Footage: ' + data['square-footage'] + '\n' : ''}` +
                `${data['preferred-date'] ? 'Preferred Date: ' + data['preferred-date'] + '\n' : ''}` +
                `${data['same-day'] ? 'Same-Day Service Requested: Yes\n' : ''}` +
                `\nMessage:\n${data.message || 'N/A'}`
            );
            
            // Open email client
            window.location.href = `mailto:info@alairductcleaning.com?subject=${subject}&body=${body}`;
            
            // Show success message
            alert('Thank you! Your email client will open with your request. Please send the email to complete your submission. We will respond within 24 hours!');
            
            // Optionally reset form
            form.reset();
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
    
    // Mobile menu toggle (if needed in future)
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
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
