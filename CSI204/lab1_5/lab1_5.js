function validateForm() {
    let name = document.querySelector("#name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let phone = document.querySelector("#phone").value.trim();
    let password = document.querySelector("#password").value.trim();
    let errors = [];

    if (name === "") errors.push("กรุณากรอกชื่อ");
    if (email === "" || !email.includes("@")) errors.push("กรุณากรอกอีเมลให้ถูกต้อง");
    if (phone === "" || phone.length !== 10 || isNaN(phone)) errors.push("กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง");
    if (password.length < 6) errors.push("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");

    if (errors.length > 0) {
        alert(errors.join("\n"));
        return false;
    }
    alert("สมัครสมาชิกสำเร็จ!");
    saveToLocalStorage({ name, email, phone, password });
    return true;
}

function saveToLocalStorage(userData) {
    let user = JSON.parse(localStorage.getItem("user")) || [];
    user.push(userData);
    localStorage.setItem("user", JSON.stringify(user));
    displayUsers();
}

function displayUsers() {
    let user = JSON.parse(localStorage.getItem("user")) || [];
    let html = "<h3>ข้อมูลผู้ใช้ที่บันทึกไว้</h3>";
    user.forEach((u, index) => {
        html += `<p>${index + 1}. ชื่อ: ${u.name}, อีเมล: ${u.email}, เบอร์โทรศัพท์: ${u.phone}</p>`;
    });
    html += `<button onclick="clearStorage()">ลบข้อมูลผู้ใช้ทั้งหมด</button>`;
    document.querySelector("#userList").innerHTML = html;
}

function clearStorage() {
    localStorage.removeItem("user");
    displayUsers();
    alert("ลบข้อมูลผู้ใช้ทั้งหมดเรียบร้อยแล้ว");
}

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    validateForm();
});