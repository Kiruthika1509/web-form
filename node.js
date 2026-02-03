function validateForm() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;

    // Email format pattern
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check empty name
    if (name == "") {
        alert("Name cannot be empty");
        return false;
    }

    // Check empty email
    if (email == "") {
        alert("Email cannot be empty");
        return false;
    }

    // Validate email format
    if (!emailPattern.test(email)) {
        alert("Invalid email format");
        return false;
    }

    // Check empty mobile number
    if (mobile == "") {
        alert("Mobile number cannot be empty");
        return false;
    }

    // Validate mobile number (10 digits)
    if (!/^\d{10}$/.test(mobile)) {
        alert("Mobile number must be exactly 10 digits");
        return false;
    }

    alert("Form submitted successfully");
    return true;
}
