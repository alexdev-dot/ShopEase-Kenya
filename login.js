// Modern E-commerce Login/Register JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
});

function initializeAuth() {
    setupTabSwitching();
    setupPasswordVisibility();
    setupPasswordStrength();
    setupFormValidation();
    setupSocialLogin();
    setupInputAnimations();
}

// Tab Switching
function setupTabSwitching() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const formPanels = document.querySelectorAll('.form-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            
            // Update buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update panels
            formPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `${targetTab}Form`) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

// Password Visibility Toggle
function setupPasswordVisibility() {
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const inputId = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
            const input = document.getElementById(inputId);
            const icon = btn.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// Password Strength Indicator
function setupPasswordStrength() {
    const passwordInput = document.getElementById('registerPassword');
    if (!passwordInput) return;

    passwordInput.addEventListener('input', (e) => {
        const password = e.target.value;
        const strength = calculatePasswordStrength(password);
        updatePasswordStrengthUI(strength);
    });
}

function calculatePasswordStrength(password) {
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    return strength;
}

function updatePasswordStrengthUI(strength) {
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    
    if (!strengthFill || !strengthText) return;
    
    // Remove all strength classes
    strengthFill.classList.remove('weak', 'medium', 'strong');
    
    if (strength === 0) {
        strengthFill.style.width = '0%';
        strengthText.textContent = 'Password strength';
    } else if (strength <= 2) {
        strengthFill.classList.add('weak');
        strengthText.textContent = 'Weak password';
    } else if (strength <= 4) {
        strengthFill.classList.add('medium');
        strengthText.textContent = 'Medium password';
    } else {
        strengthFill.classList.add('strong');
        strengthText.textContent = 'Strong password';
    }
}

// Form Validation
function setupFormValidation() {
    const forms = document.querySelectorAll('.auth-form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    });
}

function validateField(field) {
    const errorMessage = field.parentElement.parentElement.querySelector('.error-message');
    let isValid = true;
    let message = '';

    // Email validation
    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
    }
    
    // Password validation for register form
    if (field.id === 'registerPassword') {
        if (field.value.length < 8) {
            isValid = false;
            message = 'Password must be at least 8 characters';
        }
    }
    
    // Confirm password validation
    if (field.id === 'confirmPassword') {
        const password = document.getElementById('registerPassword').value;
        if (field.value !== password) {
            isValid = false;
            message = 'Passwords do not match';
        }
    }
    
    // Name validation
    if (field.name === 'firstName' || field.name === 'lastName') {
        if (field.value.length < 2) {
            isValid = false;
            message = 'Name must be at least 2 characters';
        }
    }
    
    // Show/hide error message
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.display = isValid ? 'none' : 'block';
    }
    
    // Update field styling
    if (isValid) {
        field.style.borderColor = '#10b981';
    } else {
        field.style.borderColor = '#ef4444';
    }
    
    return isValid;
}

function clearFieldError(field) {
    const errorMessage = field.parentElement.parentElement.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.style.display = 'none';
    }
    field.style.borderColor = '#e5e7eb';
}

// Social Login (Mock Implementation)
function setupSocialLogin() {
    const socialBtns = document.querySelectorAll('.social-btn');
    
    socialBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const provider = btn.classList.contains('google') ? 'Google' : 'Apple';
            showSocialLoginModal(provider);
        });
    });
}

function showSocialLoginModal(provider) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'social-modal';
    modal.innerHTML = `
        <div class="social-modal-content">
            <div class="social-modal-header">
                <h3>Continue with ${provider}</h3>
                <button class="close-modal" onclick="closeSocialModal(this)">&times;</button>
            </div>
            <div class="social-modal-body">
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                </div>
                <p>Connecting to ${provider}...</p>
            </div>
        </div>
    `;
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .social-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease-out;
        }
        
        .social-modal-content {
            background: white;
            border-radius: 12px;
            padding: 2rem;
            max-width: 400px;
            width: 90%;
            text-align: center;
            animation: slideUp 0.3s ease-out;
        }
        
        .social-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }
        
        .close-modal {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #64748b;
            padding: 0.25rem;
        }
        
        .loading-spinner {
            font-size: 2rem;
            color: #2563eb;
            margin-bottom: 1rem;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Simulate social login process
    setTimeout(() => {
        closeSocialModal(modal.querySelector('.close-modal'));
        showAlert('login', provider + ' login is not available in this demo', 'error');
    }, 2000);
}

function closeSocialModal(btn) {
    const modal = btn.closest('.social-modal');
    if (modal) {
        modal.remove();
    }
}

// Input Animations
function setupInputAnimations() {
    const inputGroups = document.querySelectorAll('.input-group');
    
    inputGroups.forEach(group => {
        const input = group.querySelector('input');
        const icon = group.querySelector('i');
        
        if (input && icon) {
            input.addEventListener('focus', () => {
                icon.style.color = '#2563eb';
                icon.style.transform = 'scale(1.1)';
            });
            
            input.addEventListener('blur', () => {
                icon.style.color = '#9ca3af';
                icon.style.transform = 'scale(1)';
            });
        }
    });
}

// Form Submission Handlers
function handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('.btn-primary');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showAlert('login', 'Please fix the errors below', 'error');
        return;
    }
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoader.style.display = 'flex';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        const email = form.querySelector('input[type="email"]').value;
        const password = form.querySelector('input[type="password"]').value;
        
        try {
            // Use existing shopease.userManager
            const user = shopease.userManager.login(email, password);
            showAlert('login', 'Welcome back, ' + user.name + '! Redirecting...', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
            
        } catch (error) {
            const errorMessage = error.message || 'Invalid email or password';
            
            if (errorMessage === 'Email not found') {
                showAlert('login', 'No account found. Please create an account first.', 'error');
            } else if (errorMessage === 'Invalid password') {
                showAlert('login', 'Invalid password. Please try again.', 'error');
            } else {
                showAlert('login', errorMessage, 'error');
            }
            
            // Reset button state
            btnText.style.display = 'flex';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
        }
    }, 1500);
}

function handleSignup(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('.btn-primary');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showAlert('signup', 'Please fix the errors below', 'error');
        return;
    }
    
    // Check password confirmation
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        showAlert('signup', 'Passwords do not match', 'error');
        return;
    }
    
    // Check terms acceptance
    const terms = document.getElementById('terms').checked;
    if (!terms) {
        showAlert('signup', 'Please accept the Terms of Service and Privacy Policy', 'error');
        return;
    }
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoader.style.display = 'flex';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('registerEmail').value;
        
        try {
            // Use existing shopease.userManager
            const user = shopease.userManager.register({
                name: firstName + ' ' + lastName,
                email: email,
                password: password
            });
            
            showAlert('signup', 'Welcome ' + user.name + '! Account created successfully.', 'success');
            
            // Add redirect button
            setTimeout(() => {
                const successAlert = document.getElementById('signupSuccess');
                const redirectBtn = document.createElement('button');
                redirectBtn.textContent = 'Go to Homepage';
                redirectBtn.className = 'btn-primary';
                redirectBtn.style.marginTop = '1rem';
                redirectBtn.onclick = () => window.location.href = 'index.html';
                successAlert.appendChild(document.createElement('br'));
                successAlert.appendChild(redirectBtn);
            }, 1000);
            
        } catch (error) {
            showAlert('signup', error.message || 'Registration failed. Please try again.', 'error');
            
            // Reset button state
            btnText.style.display = 'flex';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
        }
    }, 1500);
}

// Alert System
function showAlert(formId, message, type) {
    const alertElement = document.getElementById(formId + (type === 'success' ? 'Success' : 'Error'));
    if (!alertElement) return;
    
    alertElement.textContent = message;
    alertElement.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        alertElement.classList.remove('show');
    }, 5000);
}

// Password visibility toggle function (called from HTML)
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    const toggleBtn = input.parentElement.querySelector('.toggle-password');
    const icon = toggleBtn.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Utility functions for external access
window.AuthUtils = {
    validateField,
    calculatePasswordStrength,
    showAlert
};