const form = document.querySelector('#register-form');
const password = document.querySelector('#password');
const confirmPassword = document.querySelector('#confirm-password');
const message = document.querySelector('#register-message');

function checkPasswords() {
    if (confirmPassword.value && confirmPassword.value !== password.value) {
        confirmPassword.setCustomValidity('The passwords do not match.');
    } else {
        confirmPassword.setCustomValidity('');
    }
}

password.addEventListener('input', checkPasswords);
confirmPassword.addEventListener('input', checkPasswords);

form.addEventListener('submit', function (event) {
    event.preventDefault();
    checkPasswords();

    if (!form.reportValidity()) {
        return;
    }

    const name = document.querySelector('#full-name').value.trim();
    message.textContent = 'Thanks, ' + name + '! The form is complete. Connect a backend to create your account.';
    form.reset();
});

