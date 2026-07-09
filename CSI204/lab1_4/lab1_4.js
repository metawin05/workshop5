function validateForm() {
    let name = document.querySelector("#name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let phone = document.querySelector("#phone").value.trim();
    let password = document.querySelector("#password").value.trim();
    let errors = [];

    if (name === "") errors.push("กรุณากรอกชื่อ");
    if (email === "" || !email.includes("@")) errors.push("กรุณากรอกอีเมลให้ถูกต้อง");
    if (phone === "" || phone.length < 9 || isNaN(phone)) errors.push("กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง");
    if (password.length < 6) errors.push("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");

    if (errors.length > 0) {
        alert(errors.join("\n"));
        return false;
    }
    alert("สมัครสมาชิกสำเร็จ!");
    return true;
}