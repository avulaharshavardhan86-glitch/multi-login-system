let current = 1;

// Insert number
function pressNum(n) {
    if (current > 6) return;

    document.getElementById("p" + current).value = n;
    current++;

    if (current === 7) submitPIN();
}

// Delete last digit
function deleteNum() {
    if (current === 1) return;

    current--;
    document.getElementById("p" + current).value = "";
}

// Final PIN verification
function submitPIN() {
    let pin = "";
    for (let i = 1; i <= 6; i++) {
        pin += document.getElementById("p" + i).value;
    }

    if (pin.length === 6) {
        alert("PIN Verified Successfully!");
        window.location.href = "dashboard.html";
    } else {
        alert("Enter full 6-digit PIN");
    }
}
