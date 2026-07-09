function addCart() {
    let product = document.getElementById("product").value;
    let price = parseFloat(document.getElementById("price").value);
    let qty = parseInt(document.getElementById("qty").value);

    if (isNaN(price) || price <= 0) {
        alert("กรุณากรอกราคา");
        return;
    }

    if (isNaN(qty) || qty <= 0) {
        alert("กรุณากรอกจำนวน");
        return;
    }

    let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

    cart.push({
        product: product,
        price: price,
        qty: qty
    });

    sessionStorage.setItem("cart", JSON.stringify(cart));

    alert("เพิ่มสินค้าแล้ว");

    document.getElementById("price").value = "";
    document.getElementById("qty").value = "";
}