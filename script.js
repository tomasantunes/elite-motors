const buyBtn = document.querySelectorAll('.buy-btn');
const checkoutModal = document.getElementById('checkout-modal');
const closeBtn = document.getElementById('close-btn');
const paymentForm = document.getElementById('payment-form');
const successMessage = document.getElementById('success-message');
const productCard = document.querySelector('.product-card');

// Open the checkout modal
buyBtn.forEach(function(b) {
    b.addEventListener('click', () => {
        checkoutModal.classList.remove('hidden');
    });
});

// Close the checkout modal
closeBtn.addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
});

// Handle form submission
paymentForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload

    // In a real app, you would validate and send this data to a server
    console.log("Processing fake order...");
    alert("Your order #234 has been submitted.");

    // Hide shop/modal and show success
    checkoutModal.classList.add('hidden');
    productCard.classList.add('hidden');
    successMessage.classList.remove('hidden');
});