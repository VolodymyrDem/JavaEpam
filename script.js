/**
 * Social Network Registration Form - JavaScript
 * Handles form validation, password strength checking, and user interactions
 */

// ========================================
// DOM Elements
// ========================================

const form = document.getElementById('registrationForm');
const formMessage = document.getElementById('formMessage');

// Input fields
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const dateOfBirthInput = document.getElementById('dateOfBirth');
const genderInputs = document.querySelectorAll('input[name="gender"]');
const termsCheckbox = document.getElementById('terms');

// Error message elements
const usernameError = document.getElementById('username-error');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const confirmPasswordError = document.getElementById('confirmPassword-error');
const dateOfBirthError = document.getElementById('dateOfBirth-error');
const genderError = document.getElementById('gender-error');
const termsError = document.getElementById('terms-error');

// Password strength elements
const strengthBar = document.querySelector('.strength-bar-fill');
const strengthLevel = document.querySelector('.strength-level');

// Toggle password buttons
const togglePasswordButtons = document.querySelectorAll('.toggle-password');

// ========================================
// Event Listeners - Form Validation
// ========================================

// Username validation
usernameInput.addEventListener('input', (e) => {
    validateUsername(e.target.value);
});

usernameInput.addEventListener('blur', (e) => {
    validateUsername(e.target.value);
});

// Email validation
emailInput.addEventListener('input', (e) => {
    validateEmail(e.target.value);
});

emailInput.addEventListener('blur', (e) => {
    validateEmail(e.target.value);
});

// Password validation and strength check
passwordInput.addEventListener('input', (e) => {
    const password = e.target.value;
    validatePassword(password);
    checkPasswordStrength(password);
    
    // Re-validate confirm password if it has a value
    if (confirmPasswordInput.value) {
        validateConfirmPassword(confirmPasswordInput.value, password);
    }
});

passwordInput.addEventListener('blur', (e) => {
    validatePassword(e.target.value);
});

// Confirm password validation
confirmPasswordInput.addEventListener('input', (e) => {
    validateConfirmPassword(e.target.value, passwordInput.value);
});

confirmPasswordInput.addEventListener('blur', (e) => {
    validateConfirmPassword(e.target.value, passwordInput.value);
});

// Date of birth validation
dateOfBirthInput.addEventListener('change', (e) => {
    validateDateOfBirth(e.target.value);
});

dateOfBirthInput.addEventListener('blur', (e) => {
    validateDateOfBirth(e.target.value);
});

// Gender validation
genderInputs.forEach(input => {
    input.addEventListener('change', () => {
        validateGender();
    });
});

// Terms checkbox validation
termsCheckbox.addEventListener('change', (e) => {
    validateTerms(e.target.checked);
});

// ========================================
// Event Listeners - Password Toggle
// ========================================

togglePasswordButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const passwordField = e.currentTarget.previousElementSibling;
        const eyeIcon = e.currentTarget.querySelector('.eye-icon');
        
        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            eyeIcon.textContent = '🔒';
        } else {
            passwordField.type = 'password';
            eyeIcon.textContent = '👁️';
        }
    });
});

// ========================================
// Event Listeners - Form Submission
// ========================================

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous form message
    clearFormMessage();
    
    // Validate all fields
    const isUsernameValid = validateUsername(usernameInput.value);
    const isEmailValid = validateEmail(emailInput.value);
    const isPasswordValid = validatePassword(passwordInput.value);
    const isConfirmPasswordValid = validateConfirmPassword(confirmPasswordInput.value, passwordInput.value);
    const isDateOfBirthValid = validateDateOfBirth(dateOfBirthInput.value);
    const isGenderValid = validateGender();
    const isTermsValid = validateTerms(termsCheckbox.checked);
    
    // Check if all validations passed
    const isFormValid = isUsernameValid && isEmailValid && isPasswordValid && 
                       isConfirmPasswordValid && isDateOfBirthValid && 
                       isGenderValid && isTermsValid;
    
    if (isFormValid) {
        handleFormSubmission();
    } else {
        showFormMessage('Please correct the errors in the form.', 'error');
        
        // Focus on first invalid field
        focusFirstInvalidField();
    }
});

// ========================================
// Validation Functions
// ========================================

function validateUsername(username) {
    if (!username) {
        showError(usernameError, usernameInput, 'Username is required');
        return false;
    }
    
    if (username.length < 3) {
        showError(usernameError, usernameInput, 'Username must be at least 3 characters');
        return false;
    }
    
    if (username.length > 20) {
        showError(usernameError, usernameInput, 'Username must not exceed 20 characters');
        return false;
    }
    
    const usernameRegex = /^[a-zA-Z0-9_]+$/;
    if (!usernameRegex.test(username)) {
        showError(usernameError, usernameInput, 'Username can only contain letters, numbers, and underscores');
        return false;
    }
    
    clearError(usernameError, usernameInput);
    return true;
}

function validateEmail(email) {
    if (!email) {
        showError(emailError, emailInput, 'Email is required');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError(emailError, emailInput, 'Please enter a valid email address');
        return false;
    }
    
    clearError(emailError, emailInput);
    return true;
}

function validatePassword(password) {
    if (!password) {
        showError(passwordError, passwordInput, 'Password is required');
        return false;
    }
    
    if (password.length < 8) {
        showError(passwordError, passwordInput, 'Password must be at least 8 characters');
        return false;
    }
    
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
        showError(passwordError, passwordInput, 'Password must contain uppercase, lowercase, and numbers');
        return false;
    }
    
    clearError(passwordError, passwordInput);
    return true;
}

function validateConfirmPassword(confirmPassword, password) {
    if (!confirmPassword) {
        showError(confirmPasswordError, confirmPasswordInput, 'Please confirm your password');
        return false;
    }
    
    if (confirmPassword !== password) {
        showError(confirmPasswordError, confirmPasswordInput, 'Passwords do not match');
        return false;
    }
    
    clearError(confirmPasswordError, confirmPasswordInput);
    return true;
}

function validateDateOfBirth(dateOfBirth) {
    if (!dateOfBirth) {
        showError(dateOfBirthError, dateOfBirthInput, 'Date of birth is required');
        return false;
    }
    
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    
    if (birthDate > today) {
        showError(dateOfBirthError, dateOfBirthInput, 'Date of birth cannot be in the future');
        return false;
    }
    
    // Calculate age
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    if (age < 13) {
        showError(dateOfBirthError, dateOfBirthInput, 'You must be at least 13 years old to register');
        return false;
    }
    
    if (age > 120) {
        showError(dateOfBirthError, dateOfBirthInput, 'Please enter a valid date of birth');
        return false;
    }
    
    clearError(dateOfBirthError, dateOfBirthInput);
    return true;
}

function validateGender() {
    const selectedGender = document.querySelector('input[name="gender"]:checked');
    
    if (!selectedGender) {
        genderError.textContent = 'Please select your gender';
        return false;
    }
    
    genderError.textContent = '';
    return true;
}

function validateTerms(checked) {
    if (!checked) {
        termsError.textContent = 'You must agree to the terms and conditions';
        return false;
    }
    
    termsError.textContent = '';
    return true;
}

// ========================================
// Password Strength Checker
// ========================================

function checkPasswordStrength(password) {
    if (!password) {
        strengthBar.className = 'strength-bar-fill';
        strengthLevel.textContent = '-';
        strengthLevel.className = 'strength-level';
        return;
    }
    
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
    
    // Determine strength level
    let level = '';
    if (strength <= 2) {
        level = 'weak';
        strengthBar.className = 'strength-bar-fill weak';
        strengthLevel.textContent = 'Weak';
        strengthLevel.className = 'strength-level weak';
    } else if (strength <= 4) {
        level = 'medium';
        strengthBar.className = 'strength-bar-fill medium';
        strengthLevel.textContent = 'Medium';
        strengthLevel.className = 'strength-level medium';
    } else {
        level = 'strong';
        strengthBar.className = 'strength-bar-fill strong';
        strengthLevel.textContent = 'Strong';
        strengthLevel.className = 'strength-level strong';
    }
}

// ========================================
// Helper Functions
// ========================================

function showError(errorElement, inputElement, message) {
    errorElement.textContent = message;
    inputElement.classList.add('input-error');
    inputElement.classList.remove('input-success');
}

function clearError(errorElement, inputElement) {
    errorElement.textContent = '';
    inputElement.classList.remove('input-error');
    inputElement.classList.add('input-success');
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    // Scroll to message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearFormMessage() {
    formMessage.textContent = '';
    formMessage.className = 'form-message';
}

function focusFirstInvalidField() {
    const invalidFields = [
        { element: usernameInput, error: usernameError },
        { element: emailInput, error: emailError },
        { element: passwordInput, error: passwordError },
        { element: confirmPasswordInput, error: confirmPasswordError },
        { element: dateOfBirthInput, error: dateOfBirthError }
    ];
    
    for (const field of invalidFields) {
        if (field.error.textContent) {
            field.element.focus();
            return;
        }
    }
    
    // Check gender and terms
    if (genderError.textContent) {
        genderInputs[0].focus();
    } else if (termsError.textContent) {
        termsCheckbox.focus();
    }
}

// ========================================
// Form Submission Handler
// ========================================

function handleFormSubmission() {
    // Get selected gender
    const selectedGender = document.querySelector('input[name="gender"]:checked').value;
    
    // Create form data object
    const formData = {
        username: usernameInput.value,
        email: emailInput.value,
        password: passwordInput.value,
        dateOfBirth: dateOfBirthInput.value,
        gender: selectedGender,
        termsAccepted: termsCheckbox.checked
    };
    
    // Simulate form submission (in real application, this would be an API call)
    console.log('Form submitted successfully:', formData);
    
    // Show success message
    showFormMessage('Account created successfully! Welcome to our community.', 'success');
    
    // Disable submit button temporarily
    const submitButton = form.querySelector('.submit-button');
    submitButton.disabled = true;
    submitButton.textContent = 'Account Created!';
    
    // Reset form after 3 seconds (optional)
    setTimeout(() => {
        form.reset();
        clearAllErrors();
        strengthBar.className = 'strength-bar-fill';
        strengthLevel.textContent = '-';
        strengthLevel.className = 'strength-level';
        submitButton.disabled = false;
        submitButton.textContent = 'Create Account';
        
        // In a real application, you would redirect to login or dashboard
        // window.location.href = '/dashboard';
    }, 3000);
}

function clearAllErrors() {
    const allErrors = document.querySelectorAll('.error-message');
    const allInputs = document.querySelectorAll('.form-input');
    
    allErrors.forEach(error => error.textContent = '');
    allInputs.forEach(input => {
        input.classList.remove('input-error', 'input-success');
    });
}

// ========================================
// Initialize on Page Load
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Set max date for date of birth (13 years ago)
    const today = new Date();
    const maxDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
    dateOfBirthInput.max = maxDate.toISOString().split('T')[0];
    
    // Set min date for date of birth (120 years ago)
    const minDate = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());
    dateOfBirthInput.min = minDate.toISOString().split('T')[0];
    
    console.log('Registration form initialized successfully');
});
