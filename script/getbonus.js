const button = document.getElementById("get-bonus-btn");
const input = document.getElementById("get-bonus-number");
const message = document.getElementById("message");

document.getElementById('get-bonus-btn').addEventListener("click", function() {
    const couponValue = input.value.trim();

    if (couponValue === "") {
        message.textContent = "Please enter a coupon!";
        message.style.color = "red";
    }
    else if (couponValue === "BONUS100") {
        message.textContent = "Congratulations! You got 100 Taka Bonus 🎉";
        message.style.color = "green";
    }
    else {
        message.textContent = "Invalid Coupon Code!";
        message.style.color = "red";
    }
    })