function showIDForm() {
    document.getElementById("id-login").style.display = "block";
}

function goFace() {
    window.location.href = "face_login.html";
}

function goPIN() {
    window.location.href = "pin_login.html";
}

function goOTP() {
    window.location.href = "otp_login.html";
}

function loginUser() {
    let id = document.getElementById("userid").value;
    let pass = document.getElementById("password").value;

    if (id === "" || pass === "") {
        alert("Enter both ID and Password!");
        return;
    }

    alert("Login Successful");
    window.location.href = "dashboard.html";
}
function loginUser() {
    let id = document.getElementById("id").value;
    let pass = document.getElementById("password").value;

    if(id === "" || pass === ""){
        alert("Enter ID and Password");
        return;
    }

    // redirect after login
    window.location.href = "dashboard.html";
}
