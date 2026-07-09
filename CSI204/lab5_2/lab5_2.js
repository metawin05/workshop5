function calculateShipping() {
    let price = parseFloat(document.getElementById("price").value);
    let shipping = parseFloat(document.getElementById("shipping").value);

    if (isNaN(price) || price <= 0) {
        alert("กรุณากรอกราคา");
        return;
    }

    if (price >= 500) {
        shipping = 0;
    }

    let total = price + shipping;

    document.getElementById("result").innerHTML = `
        <h3>ผลการคำนวณ</h3>
        <p>ราคาสินค้า : ${price.toFixed(2)} บาท</p>
        <p>ค่าจัดส่ง : ${shipping.toFixed(2)} บาท</p>
        <p><b>รวมทั้งหมด : ${total.toFixed(2)} บาท</b></p>
    `;

}