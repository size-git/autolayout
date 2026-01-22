
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    const navItems = document.querySelectorAll('.nav-item a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const goToRegister = document.getElementById('goToRegister');
    const goToLogin = document.getElementById('goToLogin');

    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            loginModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            registerModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
    
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });
    
    if (goToRegister) {
        goToRegister.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'none';
            registerModal.style.display = 'flex';
        });
    }
    
    if (goToLogin) {
        goToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            registerModal.style.display = 'none';
            loginModal.style.display = 'flex';
        });
    }

    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    const eventRegistrationForm = document.getElementById('eventRegistrationForm');
    if (eventRegistrationForm) {
        eventRegistrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const eventSelect = document.getElementById('eventSelect');
            const fullName = document.getElementById('fullName');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const vehicleModel = document.getElementById('vehicleModel');
            const vehicleYear = document.getElementById('vehicleYear');
            const licenseNumber = document.getElementById('licenseNumber');
            const terms = document.getElementById('terms');
            
            let isValid = true;
            
            if (!eventSelect.value) {
                isValid = false;
                highlightError(eventSelect);
            } else {
                removeError(eventSelect);
            }
            
            if (!fullName.value.trim()) {
                isValid = false;
                highlightError(fullName);
            } else {
                removeError(fullName);
            }
            
            if (!email.value.trim() || !isValidEmail(email.value)) {
                isValid = false;
                highlightError(email);
            } else {
                removeError(email);
            }
            
            if (!phone.value.trim()) {
                isValid = false;
                highlightError(phone);
            } else {
                removeError(phone);
            }
            
            if (!vehicleModel.value.trim()) {
                isValid = false;
                highlightError(vehicleModel);
            } else {
                removeError(vehicleModel);
            }
            
            if (!vehicleYear.value || vehicleYear.value < 1950 || vehicleYear.value > 2026) {
                isValid = false;
                highlightError(vehicleYear);
            } else {
                removeError(vehicleYear);
            }
            
            if (!licenseNumber.value.trim()) {
                isValid = false;
                highlightError(licenseNumber);
            } else {
                removeError(licenseNumber);
            }
            
            if (!terms.checked) {
                isValid = false;
                highlightError(terms);
            } else {
                removeError(terms);
            }
            
            if (isValid) {
                alert('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время для подтверждения участия.');
                eventRegistrationForm.reset();
                
                window.scrollTo({
                    top: document.getElementById('registration-form').offsetTop - 100,
                    behavior: 'smooth'
                });
            } else {
                alert('Пожалуйста, заполните все поля корректно.');
            }
        });
    }
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail');
            const password = document.getElementById('loginPassword');
            
            if (email.value && password.value) {
                alert('Вход выполнен! В реальном приложении здесь была бы аутентификация.');
                loginModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                loginForm.reset();
            } else {
                alert('Пожалуйста, заполните все поля.');
            }
        });
    }
    
    const accountRegistrationForm = document.getElementById('accountRegistrationForm');
    if (accountRegistrationForm) {
        accountRegistrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullName = document.getElementById('regFullName');
            const email = document.getElementById('regEmail');
            const phone = document.getElementById('regPhone');
            const password = document.getElementById('regPassword');
            const confirmPassword = document.getElementById('regConfirmPassword');
            
            let isValid = true;
            
            if (!fullName.value.trim()) {
                isValid = false;
                highlightError(fullName);
            } else {
                removeError(fullName);
            }
            
            if (!email.value.trim() || !isValidEmail(email.value)) {
                isValid = false;
                highlightError(email);
            } else {
                removeError(email);
            }
            
            if (!phone.value.trim()) {
                isValid = false;
                highlightError(phone);
            } else {
                removeError(phone);
            }
            
            if (!password.value.trim() || password.value.length < 8) {
                isValid = false;
                highlightError(password);
            } else {
                removeError(password);
            }
            
            if (!confirmPassword.value.trim() || password.value !== confirmPassword.value) {
                isValid = false;
                highlightError(confirmPassword);
            } else {
                removeError(confirmPassword);
            }
            
            if (isValid) {
                alert('Аккаунт успешно создан! Теперь вы можете войти в систему.');
                registerModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                accountRegistrationForm.reset();
            } else {
                alert('Пожалуйста, заполните все поля корректно. Пароли должны совпадать и содержать не менее 8 символов.');
            }
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function highlightError(element) {
        element.style.borderColor = '#DC3545';
        element.style.boxShadow = '0 0 0 3px rgba(220, 53, 69, 0.1)';
    }
    
    function removeError(element) {
        element.style.borderColor = '#E9ECEF';
        element.style.boxShadow = 'none';
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    updateEventStatuses();
    
    function updateEventStatuses() {
        const today = new Date();
        const events = document.querySelectorAll('.event-date');
        
        events.forEach(event => {
            const day = parseInt(event.querySelector('.date-day').textContent);
            const monthText = event.querySelector('.date-month').textContent;
            
            const eventDate = new Date(today.getFullYear(), getMonthNumber(monthText), day);
            
            if (eventDate < today) {
                const statusElement = event.closest('.event-card').querySelector('.event-actions .btn-primary');
                if (statusElement) {
                    statusElement.textContent = 'Завершено';
                    statusElement.classList.remove('btn-primary');
                    statusElement.classList.add('btn-secondary');
                    statusElement.style.pointerEvents = 'none';
                }
            }
        });
    }
    
    function getMonthNumber(monthText) {
        const months = {
            'ЯНВ': 0, 'ФЕВ': 1, 'МАР': 2, 'АПР': 3,
            'МАЙ': 4, 'ИЮН': 5, 'ИЮЛ': 6, 'АВГ': 7,
            'СЕН': 8, 'ОКТ': 9, 'НОЯ': 10, 'ДЕК': 11
        };
        return months[monthText] || 0;
    }
    
    const subscribeForm = document.querySelector('.subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value && isValidEmail(emailInput.value)) {
                alert('Спасибо за подписку! Вы будете получать уведомления о новых мероприятиях.');
                emailInput.value = '';
            } else {
                alert('Пожалуйста, введите корректный email адрес.');
            }
        });
    }
});