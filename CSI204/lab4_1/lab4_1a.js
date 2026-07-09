function validateForm() {
    let name = document.querySelector("#name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let phone = document.querySelector("#phone").value.trim();
    let theme = document.querySelector("#theme").value;
    let errors = [];

    if (name === "") errors.push("กรุณากรอกชื่อ");
    if (email === "" || !email.includes("@")) errors.push("กรุณากรอกอีเมลให้ถูกต้อง");
    if (phone === "" || phone.length !== 10 || isNaN(phone)) errors.push("กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง");

    if (errors.length > 0) {
        alert(errors.join("\n"));
        return false;
    }
    alert("บันทึกข้อมูลสำเร็จ!");
    saveToLocalStorage({ name, email, phone, theme });
    return true;
}

function saveToLocalStorage(userData) {
    let user = JSON.parse(localStorage.getItem("user")) || [];
    user.push(userData);
    localStorage.setItem("user", JSON.stringify(user));
}

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    validateForm();
});