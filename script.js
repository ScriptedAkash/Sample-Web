// ============================================
// TechReview - JavaScript File
// Beginner-friendly code with clear comments
// ============================================

// This function runs when the page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
    
    // Handle login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Handle review form submission
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', handleReviewSubmit);
    }
    
    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
});

// ============================================
// LOGIN FORM HANDLER
// ============================================
function handleLogin(event) {
    // Prevent the form from submitting normally (which would reload the page)
    event.preventDefault();
    
    // Get the values from the form inputs
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Simple validation - check if fields are filled
    if (email === '' || password === '') {
        alert('Please fill in all fields!');
        return;
    }
    
    // Check if email looks valid (simple check)
    if (!email.includes('@')) {
        alert('Please enter a valid email address!');
        return;
    }
    
    // In a real website, this would send data to a server
    // For now, we'll just show a success message
    alert('Login successful! Welcome back!\n\nEmail: ' + email + '\nRemember me: ' + (remember ? 'Yes' : 'No'));
    
    // Clear the form
    document.getElementById('loginForm').reset();
    
    // Optional: Redirect to home page after 1 second
    setTimeout(function() {
        window.location.href = 'index.html';
    }, 1000);
}

// ============================================
// REVIEW FORM HANDLER
// ============================================
function handleReviewSubmit(event) {
    // Prevent the form from submitting normally
    event.preventDefault();
    
    // Get all the form values
    const productName = document.getElementById('productName').value;
    const productType = document.getElementById('productType').value;
    const rating = document.querySelector('input[name="rating"]:checked');
    const reviewText = document.getElementById('reviewText').value;
    const reviewerName = document.getElementById('reviewerName').value;
    
    // Validate that all fields are filled
    if (productName === '' || productType === '' || !rating || reviewText === '' || reviewerName === '') {
        alert('Please fill in all fields!');
        return;
    }
    
    // Get the rating value
    const ratingValue = rating.value;
    
    // Create a message to show the user
    let stars = '';
    for (let i = 0; i < ratingValue; i++) {
        stars += '⭐';
    }
    
    const message = 'Review Submitted Successfully!\n\n' +
                   'Product: ' + productName + '\n' +
                   'Type: ' + productType + '\n' +
                   'Rating: ' + stars + ' (' + ratingValue + '/5)\n' +
                   'Reviewer: ' + reviewerName + '\n\n' +
                   'Thank you for your review!';
    
    alert(message);
    
    // Clear the form
    document.getElementById('reviewForm').reset();
    
    // Optional: Redirect to products page after 1 second
    setTimeout(function() {
        window.location.href = 'products.html';
    }, 1500);
}

// ============================================
// CONTACT FORM HANDLER
// ============================================
function handleContactSubmit(event) {
    // Prevent the form from submitting normally
    event.preventDefault();
    
    // Get all the form values
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    
    // Validate that all fields are filled
    if (name === '' || email === '' || subject === '' || message === '') {
        alert('Please fill in all fields!');
        return;
    }
    
    // Check if email looks valid
    if (!email.includes('@')) {
        alert('Please enter a valid email address!');
        return;
    }
    
    // Show success message
    alert('Message Sent Successfully!\n\n' +
          'Thank you for contacting us, ' + name + '!\n' +
          'We will get back to you at ' + email + ' soon.');
    
    // Clear the form
    document.getElementById('contactForm').reset();
}

// ============================================
// HELPER FUNCTIONS
// ============================================

// Function to show a simple notification (can be used anywhere)
function showNotification(message, type = 'success') {
    // Create a notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background-color: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(function() {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(function() {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Function to validate email format (more detailed check)
function isValidEmail(email) {
    // Simple email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// ============================================
// SMOOTH SCROLLING (for better user experience)
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

