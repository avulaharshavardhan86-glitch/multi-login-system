let generatedOTP = "";

// SEND OTP
function sendOTP() {
    let email = document.getElementById("email").value;

    if (email === "") {
        document.getElementById("msg").innerHTML = "Please enter your email!";
        document.getElementById("msg").style.color = "red";
        return;
    }

    // Generate 6-digit OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP temporarily
    localStorage.setItem("resetOTP", generatedOTP);

    document.getElementById("msg").innerHTML = "OTP sent to your email!";
    document.getElementById("msg").style.color = "green";

    // Redirect to OTP page
    setTimeout(() => {
        window.location.href = "reset_password.html";
    }, 1500);
}



// RESET PASSWORD
function resetPassword() {
    let otp = document.getElementById("otp").value;
    let newpass = document.getElementById("newpass").value;
    let confirm = document.getElementById("confirmpass").value;

    let savedOTP = localStorage.getItem("resetOTP");

    if (otp !== savedOTP) {
        document.getElementById("msg").innerHTML = "Incorrect OTP!";
        document.getElementById("msg").style.color = "red";
        return;
    }

    if (newpass === "" || confirm === "") {
        document.getElementById("msg").innerHTML = "Please fill all fields!";
        document.getElementById("msg").style.color = "red";
        return;
    }

    if (newpass !== confirm) {
        document.getElementById("msg").innerHTML = "Passwords do not match!";
        document.getElementById("msg").style.color = "red";
        return;
    }

    // Store new password (temporary local storage)
    localStorage.setItem("userPassword", newpass);

    document.getElementById("msg").innerHTML = "Password reset successful!";
    document.getElementById("msg").style.color = "green";

    // Redirect to login
    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);
}
