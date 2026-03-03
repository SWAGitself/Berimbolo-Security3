document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitBtn');

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const firstName = document.getElementById('firstName').value;
        const email = document.getElementById('email').value;

        if (!firstName || !email) {
            alert("Please complete the required fields.");
            return;
        }

        submitBtn.textContent = "Sending...";
        submitBtn.style.opacity = "0.7";

        setTimeout(() => {
            alert(`Transmission Received, ${firstName}. We'll be in touch.`);
            submitBtn.textContent = "Submit Request";
            submitBtn.style.opacity = "1";
        }, 1500);
    });
});