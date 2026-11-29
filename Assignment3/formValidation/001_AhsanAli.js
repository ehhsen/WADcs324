
document.addEventListener("DOMContentLoaded", function () {

    // Select the form
    const form = document.getElementById("quotationForm");

    // Select form inputs
    const fullName = document.getElementById("fullName");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const plotSize = document.getElementById("plotSize");
    const service = document.getElementById("service");
    const details = document.getElementById("details");

    // Select error message elements
    const nameError = document.getElementById("nameError");
    const phoneError = document.getElementById("phoneError");
    const emailError = document.getElementById("emailError");
    const plotSizeError = document.getElementById("plotSizeError");
    const serviceError = document.getElementById("serviceError");
    const contactMethodError = document.getElementById("contactMethodError");

    const formMessage = document.getElementById("formMessage");


    // Regular expressions
    const namePattern = /^[A-Za-z\s'-]{3,}$/;
    const phonePattern = /^(03\d{9}|\+923\d{9})$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Display error message
    function showError(input, errorElement, message) {

        errorElement.textContent = message;

        input.classList.add("invalid");
        input.classList.remove("valid");
    }


    // Display successful validation
    function showSuccess(input, errorElement) {

        errorElement.textContent = "";

        input.classList.remove("invalid");
        input.classList.add("valid");
    }


    // 1. Validate Full Name
    function validateName() {

        const nameValue = fullName.value.trim();

        if (nameValue === "") {

            showError(fullName, nameError, "Name is required.");
            return false;
        }

        if (!namePattern.test(nameValue)) {

            showError(fullName, nameError,
                "Enter a valid name (at least 3 letters).");

            return false;
        }

        showSuccess(fullName, nameError);
        return true;
    }


    // 2. Validate Phone Number
    function validatePhone() {

        const phoneValue = phone.value.trim();

        if (phoneValue === "") {

            showError(phone, phoneError, "Phone number is required.");
            return false;
        }

        if (!phonePattern.test(phoneValue)) {

            showError(phone, phoneError,
                "Enter a valid Pakistani number (03001234567 or +923001234567).");

            return false;
        }

        showSuccess(phone, phoneError);
        return true;
    }


    // 3. Validate Email
    function validateEmail() {

        const emailValue = email.value.trim();

        if (emailValue === "") {

            showError(email, emailError, "Email address is required.");
            return false;
        }

        if (!emailPattern.test(emailValue)) {

            showError(email, emailError, "Enter a valid email address.");
            return false;
        }

        showSuccess(email, emailError);
        return true;
    }


    // 4. Validate Plot Size
    function validatePlotSize() {

        const plotValue = plotSize.value.trim();

        if (plotValue === "") {

            showError(plotSize, plotSizeError, "Plot size is required.");
            return false;
        }

        const size = Number(plotValue);

        if (isNaN(size) || !isFinite(size) || size < 1 || size > 100) {

            showError(plotSize, plotSizeError,
                "Plot size must be between 1 and 100 Marla.");

            return false;
        }

        showSuccess(plotSize, plotSizeError);
        return true;
    }


    // 5. Validate Service Selection
    function validateService() {

        if (service.value === "") {

            showError(service, serviceError, "Please select a service.");
            return false;
        }

        showSuccess(service, serviceError);
        return true;
    }


    // 6. Validate Preferred Contact Method
    function validateContactMethod() {

        const contactOptions = document.querySelectorAll(
            'input[name="contactMethod"]'
        );

        let selected = false;

        for (let option of contactOptions) {

            if (option.checked) {
                selected = true;
            }
        }

        if (!selected) {

            contactMethodError.textContent =
                "Please select a contact method.";

            return false;
        }

        contactMethodError.textContent = "";
        return true;
    }


    // Focus events
    const inputs = [fullName, phone, email, plotSize, service];

    inputs.forEach(function (input) {

        input.addEventListener("focus", function () {

            formMessage.textContent = "";

        });

    });


    // Blur events
    fullName.addEventListener("blur", validateName);
    phone.addEventListener("blur", validatePhone);
    email.addEventListener("blur", validateEmail);
    plotSize.addEventListener("blur", validatePlotSize);


    // Change events
    service.addEventListener("change", validateService);

    document.querySelectorAll('input[name="contactMethod"]').forEach(
        function (radio) {

            radio.addEventListener("change", validateContactMethod);

        }
    );


    // Form submission
    form.addEventListener("submit", function (e) {

        // Prevent default form submission
        e.preventDefault();

        // Run all validation functions
        const validationResults = [
            validateName(),
            validatePhone(),
            validateEmail(),
            validatePlotSize(),
            validateService(),
            validateContactMethod()
        ];

        // Check whether all validations passed
        let isFormValid = true;

        for (let result of validationResults) {

            if (result === false) {
                isFormValid = false;
            }
        }

        if (isFormValid) {

            formMessage.textContent =
                "Your quotation request has been submitted successfully!";

            formMessage.style.color = "green";

            // Reset the form
            form.reset();

            // Remove success styling
            inputs.forEach(function (input) {
                input.classList.remove("valid");
            });

        } else {

            formMessage.textContent =
                "Please correct the errors before submitting.";

            formMessage.style.color = "#b30000";

        }
    });

});
