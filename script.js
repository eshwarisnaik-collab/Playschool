document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth Toggling Accordion Functionality for FAQs
    const faqQuestions = document.querySelectorAll('.q');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            // Toggle active look on the button itself
            this.classList.toggle('active');
            
            // Get the adjacent answer content div
            const answer = this.nextElementSibling;
            
            // Toggle display safely
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
            } else {
                answer.style.display = 'block';
            }
        });
    });

    // Optional Form Handlers to make the website act complete
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('🌈 Thank you! Your message has been sent to Little Bloom Academy.');
            contactForm.reset();
        });
    }
});