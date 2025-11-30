// Start camera
const video = document.getElementById("camera");

navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        video.srcObject = stream;
    })
    .catch(err => {
        alert("Camera not available on this device");
    });

// Fake Verification System
function verifyFace() {
    alert("Face Verified Successfully!");
    window.location.href = "dashboard.html";
}
