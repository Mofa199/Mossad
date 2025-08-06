document.addEventListener('DOMContentLoaded', function() {
    const flipCard = document.querySelector('.flip-card');
    const flipToSignup = document.getElementById('flip-to-signup');
    const flipToLogin = document.getElementById('flip-to-login');

    flipToSignup.addEventListener('click', function(event) {
        event.preventDefault();
        flipCard.classList.add('flipped');
    });

    flipToLogin.addEventListener('click', function(event) {
        event.preventDefault();
        flipCard.classList.remove('flipped');
    });
});
