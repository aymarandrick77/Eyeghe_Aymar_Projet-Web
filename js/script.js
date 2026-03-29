document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initFormValidation();
    initAnimations();
});

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');

            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = navMenu.classList.contains('active')
                ? 'rotate(45deg) translate(5px, 5px)'
                : '';
            spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navMenu.classList.contains('active')
                ? 'rotate(-45deg) translate(7px, -6px)'
                : '';
        });

        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            }
        });
    }
}

function initFormValidation() {
    const form = document.getElementById('contactForm');

    if (!form) return;

    const emailInput = document.getElementById('email');
    const birthdateInput = document.getElementById('birthdate');
    const sourceSelect = document.getElementById('source');

    emailInput.addEventListener('blur', validateEmail);
    birthdateInput.addEventListener('blur', validateBirthdate);

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        clearAllErrors();

        let isValid = true;

        if (!validateEmail()) isValid = false;
        if (!validateBirthdate()) isValid = false;
        if (!validateSource()) isValid = false;
        if (!validateQualities()) isValid = false;

        if (isValid) {
            const formData = collectFormData();
            console.log('Form Data:', formData);

            form.style.display = 'none';
            const successMessage = document.getElementById('successMessage');
            successMessage.style.display = 'block';

            setTimeout(function() {
                form.reset();
                form.style.display = 'block';
                successMessage.style.display = 'none';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 5000);
        } else {
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });

    form.addEventListener('reset', function() {
        clearAllErrors();
    });
}

function validateEmail() {
    const emailInput = document.getElementById('email');
    const errorSpan = document.getElementById('emailError');
    const email = emailInput.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === '') {
        showError(emailInput, errorSpan, 'L\'adresse email est obligatoire.');
        return false;
    }

    if (!emailRegex.test(email)) {
        showError(emailInput, errorSpan, 'Veuillez entrer une adresse email valide.');
        return false;
    }

    clearError(emailInput, errorSpan);
    return true;
}

function validateBirthdate() {
    const birthdateInput = document.getElementById('birthdate');
    const errorSpan = document.getElementById('birthdateError');
    const birthdate = birthdateInput.value.trim();

    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;

    if (birthdate === '') {
        showError(birthdateInput, errorSpan, 'La date de naissance est obligatoire.');
        return false;
    }

    const match = birthdate.match(dateRegex);

    if (!match) {
        showError(birthdateInput, errorSpan, 'Format invalide. Utilisez jj/mm/aaaa (ex: 15/03/1990).');
        return false;
    }

    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);

    if (month < 1 || month > 12) {
        showError(birthdateInput, errorSpan, 'Le mois doit être entre 01 et 12.');
        return false;
    }

    const daysInMonth = new Date(year, month, 0).getDate();

    if (day < 1 || day > daysInMonth) {
        showError(birthdateInput, errorSpan, `Le jour doit être entre 01 et ${daysInMonth} pour ce mois.`);
        return false;
    }

    const currentYear = new Date().getFullYear();
    if (year < 1900 || year > currentYear) {
        showError(birthdateInput, errorSpan, `L'année doit être entre 1900 et ${currentYear}.`);
        return false;
    }

    const inputDate = new Date(year, month - 1, day);
    const today = new Date();

    if (inputDate > today) {
        showError(birthdateInput, errorSpan, 'La date de naissance ne peut pas être dans le futur.');
        return false;
    }

    clearError(birthdateInput, errorSpan);
    return true;
}

function validateSource() {
    const sourceSelect = document.getElementById('source');
    const errorSpan = document.getElementById('sourceError');

    if (sourceSelect.value === '') {
        showError(sourceSelect, errorSpan, 'Veuillez sélectionner une option.');
        return false;
    }

    clearError(sourceSelect, errorSpan);
    return true;
}

function validateQualities() {
    const checkboxes = document.querySelectorAll('input[name="qualities"]:checked');
    const errorSpan = document.getElementById('qualitiesError');

    if (checkboxes.length === 0) {
        errorSpan.textContent = 'Veuillez sélectionner au moins une qualité.';
        return false;
    }

    errorSpan.textContent = '';
    return true;
}

function showError(input, errorSpan, message) {
    input.classList.add('error');
    errorSpan.textContent = message;
}

function clearError(input, errorSpan) {
    input.classList.remove('error');
    errorSpan.textContent = '';
}

function clearAllErrors() {
    const inputs = document.querySelectorAll('.error');
    inputs.forEach(input => input.classList.remove('error'));

    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(span => span.textContent = '');
}

function collectFormData() {
    const formData = {
        email: document.getElementById('email').value,
        birthdate: document.getElementById('birthdate').value,
        navigation: document.querySelector('input[name="navigation"]:checked').value,
        qualities: Array.from(document.querySelectorAll('input[name="qualities"]:checked'))
                        .map(cb => cb.value),
        source: document.getElementById('source').value,
        comments: document.getElementById('comments').value
    };

    return formData;
}

function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.feature-card, .highlight-item, .info-card, .nature-card, .culture-card, .gallery-item'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            const cvPath = this.getAttribute('href');

            console.log('Téléchargement du CV:', cvPath);
        });
    }
}

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }
});
