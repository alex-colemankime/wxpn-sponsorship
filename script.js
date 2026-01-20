// Simple form handling
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = {
        name: this.name.value,
        email: this.email.value,
        company: this.company.value,
        message: this.message.value
    };

    // Log for now - replace with actual form submission
    console.log('Form submitted:', formData);

    // Show simple confirmation
    alert('Thanks for reaching out. We\'ll get back to you soon.');
    this.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
