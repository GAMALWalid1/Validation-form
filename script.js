document.getElementById("myForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    // عناصر
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let day = document.getElementById("day");
    let month = document.getElementById("month");
    let year = document.getElementById("year");
    let password = document.getElementById("password");
    let confirm = document.getElementById("confirm");

    // أخطاء
    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    // Name
    if (name.value.trim() === "") {
        document.getElementById("nameError").textContent = "Name is required";
        valid = false;
    }

    // Email
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(emailPattern)) {
        document.getElementById("emailError").textContent = "Enter a valid email";
        valid = false;
    }

    // Phone
    let phonePattern = /^[0-9]{10,15}$/;
    if (!phone.value.match(phonePattern)) {
        document.getElementById("phoneError").textContent = "Enter valid phone (10-15 digits)";
        valid = false;
    }

    // DOB
    if (day.value === "" || month.value === "" || year.value === "") {
        document.getElementById("dobError").textContent = "Select full date of birth";
        valid = false;
    }

    // Password
    if (password.value.length < 6) {
        document.getElementById("passwordError").textContent = "At least 6 characters";
        valid = false;
    }

    // Confirm password
    if (confirm.value !== password.value) {
        document.getElementById("confirmError").textContent = "Passwords do not match";
        valid = false;
    }

    if (valid) {
        alert("Form submitted successfully!");
        this.reset();
    }
});
