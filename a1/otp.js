let curr = 1;
let timer = 30;
let correctOTP = "123456"; // you can change this later

// Auto cursor movement
document.querySelectorAll(".otp").forEach((box, index) => {
    box.addEventListener("input", () => {
        if (box.value.length === 1 && index < 5) {
            document.getElementById("o" + (index + 2)).focus();
        }
    });
});

// Timer countdown
let countdown = setInterval(() => {
    timer--;
    document.getElementById("timer").innerHTML = `Resend OTP in <b>${timer}</b> sec`;

    if (timer === 0) {
        clearInterval(countdown);
        document.getElementById("resendBtn").disabled = false;
        document.getElementById("timer").innerHTML = "You can now resend OTP.";
    }
}, 1000);


// OTP Verify
function submitOTP() {
    let otp = "";
    for (let i = 1; i <= 6; i++) {
        otp += document.getElementById("o" + i).value;
    }

    if (otp === correctOTP) {
        alert("OTP Verified Successfully!");
        window.location.href = "dashboard.html";
    } else {
        alert("Incorrect OTP! Try again.");
    }
}


// Resend OTP Function
function resendOTP() {
    alert("New OTP sent to your email!");
    
    // reset boxes
    for (let i = 1; i <= 6; i++) {
        document.getElementById("o" + i).value = "";
    }
    document.getElementById("o1").focus();

    // reset timer
    timer = 30;
    document.getElementById("resendBtn").disabled = true;

    countdown = setInterval(() => {
        timer--;
        document.getElementById("timer").innerHTML = `Resend OTP in <b>${timer}</b> sec`;

        if (timer === 0) {
            clearInterval(countdown);
            document.getElementById("resendBtn").disabled = false;
            document.getElementById("timer").innerHTML = "You can now resend OTP.";
        }
    }, 1000);
}



