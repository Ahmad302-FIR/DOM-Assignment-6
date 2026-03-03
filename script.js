// // Get elements
// const form = document.getElementById("myForm");
// const nameInput = document.getElementById("name");
// const emailInput = document.getElementById("email");
// const passwordInput = document.getElementById("password");
// const message = document.getElementById("message");
// const resetBtn = document.getElementById("resetBtn");

// // Form Submit Event
// form.addEventListener("submit", function(event) {
//   event.preventDefault(); // Prevent page reload

//   const nameValue = nameInput.value.trim();
//   const emailValue = emailInput.value.trim();
//   const passwordValue = passwordInput.value.trim();

//   // Required Field Validation
//   if (nameValue === "") {
//     message.style.color = "red";
//     message.textContent = "Name is required";
//     return;
//   }

//   // Email Validation
//   if (!emailValue.includes("@")) {
//     message.style.color = "red";
//     message.textContent = "Invalid Email";
//     return;
//   }

//   // Password Length Check
//   if (passwordValue.length < 6) {
//     message.style.color = "red";
//     message.textContent = "Password must be at least 6 characters";
//     return;
//   }

//   // Success Message
//   message.style.color = "green";
//   message.textContent = "Form Submitted Successfully";
// });

// // Clear message when user corrects input
// nameInput.addEventListener("input", clearMessage);
// emailInput.addEventListener("input", clearMessage);
// passwordInput.addEventListener("input", clearMessage);

// function clearMessage() {
//   message.textContent = "";
// }

// // Reset Button
// resetBtn.addEventListener("click", function() {
//   nameInput.value = "";
//   emailInput.value = "";
//   passwordInput.value = "";
//   message.textContent = "";
// });




// Get DOM elements
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const resetBtn = document.getElementById('resetBtn');
const errorContainer = document.getElementById('errorMessages');
const successContainer = document.getElementById('successMessage');

// Function to clear all error messages
function clearErrors() {
    errorContainer.innerHTML = '';
    successContainer.innerHTML = '';
    
    // Remove error class from inputs
    [nameInput, emailInput, passwordInput].forEach(input => {
        input.classList.remove('error');
    });
}

// Function to display error message
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorContainer.appendChild(errorDiv);
}

// Function to display success message
function showSuccess(message) {
    successContainer.innerHTML = `<div class="success-message">${message}</div>`;
}

// Function to validate form
function validateForm() {
    let isValid = true;
    clearErrors();

    // Task 2: Required Field Validation - Name
    const name = nameInput.value.trim();
    if (name === '') {
        showError('Name is required');
        nameInput.classList.add('error');
        isValid = false;
    }

    // Task 3: Email Validation
    const email = emailInput.value.trim();
    if (email === '') {
        showError('Email is required');
        emailInput.classList.add('error');
        isValid = false;
    } else if (!email.includes('@')) {
        showError('Invalid Email - must contain @ symbol');
        emailInput.classList.add('error');
        isValid = false;
    }

    // Task 4: Password Length Check
    const password = passwordInput.value;
    if (password === '') {
        showError('Password is required');
        passwordInput.classList.add('error');
        isValid = false;
    } else if (password.length < 6) {
        showError('Password must be at least 6 characters');
        passwordInput.classList.add('error');
        isValid = false;
    }

    return isValid;
}

// Task 1 & 2 & 3 & 4 & 5: Form submission with validation
form.addEventListener('submit', function(event) {
    // Task 1: Prevent form submission and page reload
    event.preventDefault();
    
    // Clear previous success messages
    successContainer.innerHTML = '';
    
    // Validate form
    if (validateForm()) {
        // If all validations pass
        showSuccess('Form Submitted Successfully');
        
        // Optional: You can also show an alert as per Task 1
        // alert('Form Submitted Successfully'); // Uncomment if you want alert too
    }
});

// Task 6: Reset Form
resetBtn.addEventListener('click', function() {
    // Clear all input fields
    nameInput.value = '';
    emailInput.value = '';
    passwordInput.value = '';
    
    // Clear all error and success messages
    clearErrors();
    
    // Remove any error styling
    [nameInput, emailInput, passwordInput].forEach(input => {
        input.classList.remove('error');
    });
});

// Optional: Real-time validation as user types
nameInput.addEventListener('input', function() {
    if (this.value.trim() !== '') {
        // Remove error for this field if it exists
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => {
            if (error.textContent.includes('Name')) {
                error.remove();
            }
        });
        this.classList.remove('error');
    }
});

emailInput.addEventListener('input', function() {
    if (this.value.includes('@')) {
        // Remove error for this field if it exists
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => {
            if (error.textContent.includes('Email')) {
                error.remove();
            }
        });
        this.classList.remove('error');
    }
});

passwordInput.addEventListener('input', function() {
    if (this.value.length >= 6) {
        // Remove error for this field if it exists
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => {
            if (error.textContent.includes('Password')) {
                error.remove();
            }
        });
        this.classList.remove('error');
    }
});