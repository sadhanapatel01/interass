
const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const age = document.getElementById("age");
const country = document.getElementById("country");
const password = document.getElementById("password");

const successMessage = document.getElementById("successMessage");


function showError(input, errorId, message) {
    input.classList.remove("valid");
    input.classList.add("invalid");
    document.getElementById(errorId).textContent = message;
}


function showSuccess(input, errorId) {
    input.classList.remove("invalid");
    input.classList.add("valid");
    document.getElementById(errorId).textContent = "";
}


function validateName() {
    const value = fullName.value.trim();

    if (value.length < 3) {
        showError(fullName, "nameError",
            "Name must contain at least 3 characters.");
        return false;
    }

    showSuccess(fullName, "nameError");
    return true;
}


function validateEmail() {
    const value = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {
        showError(email, "emailError",
            "Please enter a valid email address.");
        return false;
    }

    showSuccess(email, "emailError");
    return true;
}


function validatePhone() {
    const value = phone.value.trim();

    if (!/^\d{10}$/.test(value)) {
        showError(phone, "phoneError",
            "Phone number must contain exactly 10 digits.");
        return false;
    }

    showSuccess(phone, "phoneError");
    return true;
}


function validateAge() {
    const value = age.value.trim();
    const ageValue = Number(value);

    if (value === "" || !Number.isInteger(ageValue) ||
        ageValue < 18 || ageValue > 60) {

        showError(age, "ageError",
            "Age must be between 18 and 60.");
        return false;
    }

    showSuccess(age, "ageError");
    return true;
}


function validateGender() {
    const selectedGender =
        document.querySelector('input[name="gender"]:checked');

    if (!selectedGender) {
        document.getElementById("genderError").textContent =
            "Please select your gender.";
        return false;
    }

    document.getElementById("genderError").textContent = "";
    return true;
}

function validateCountry() {
    if (country.value === "") {
        showError(country, "countryError",
            "Please select your country.");
        return false;
    }

    showSuccess(country, "countryError");
    return true;
}


function validatePassword() {
    const value = password.value;

    if (value.length < 6) {
        showError(password, "passwordError",
            "Password must contain at least 6 characters.");
        return false;
    }

    showSuccess(password, "passwordError");
    return true;
}


form.addEventListener("submit", function(event) {

  
    event.preventDefault();

    successMessage.textContent = "";

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isAgeValid = validateAge();
    const isGenderValid = validateGender();
    const isCountryValid = validateCountry();
    const isPasswordValid = validatePassword();

    if (
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isAgeValid &&
        isGenderValid &&
        isCountryValid &&
        isPasswordValid
    ) {
        successMessage.textContent = "Registration successful!";

        
        form.reset();

        // Remove validation borders
        document.querySelectorAll(".valid, .invalid")
            .forEach(function(input) {
                input.classList.remove("valid", "invalid");
            });
    }
});
