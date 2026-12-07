/* ============================================
   YANTRIXA — Site Script
   Navigation, query prefill, and contact form
   ============================================ */

// ---- Mobile Menu Toggle ----
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });
}

// ---- Toast Notification ----
function showToast(message, type = 'success') {
    document.querySelectorAll('.toast').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ---- Pre-select Service from URL Query (?service=...) ----
const serviceSelect = document.getElementById('form-service');
if (serviceSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get('service');
    if (requestedService) {
        const match = Array.from(serviceSelect.options).find(
            opt => opt.value.toLowerCase() === requestedService.toLowerCase()
        );
        if (match) {
            serviceSelect.value = match.value;
        }
    }
}

// ---- Contact Form (Web3Forms Integration) ----
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = document.getElementById('submit-btn');
        const originalText = btn.textContent;

        btn.textContent = 'Sending...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        const hiddenSubject = contactForm.querySelector('input[name="subject"]');
        if (serviceSelect && serviceSelect.value && hiddenSubject) {
            hiddenSubject.value = `Yantrixa Inquiry: ${serviceSelect.value}`;
        }

        const formData = new FormData(contactForm);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                btn.textContent = 'Message Sent';
                btn.style.opacity = '1';
                contactForm.reset();
                showToast('Message sent successfully. We will get back to you soon.', 'success');
            } else {
                throw new Error(result.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            btn.textContent = 'Failed to Send';
            showToast('Failed to send message. Please try emailing yantrixatech@gmail.com instead.', 'error');
        }

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
        }, 3000);
    });
}
