let products = [
    { name: "เมาส์", price: 300 },
    { name: "คีย์บอร์ด", price: 800 },
    { name: "หูฟัง", price: 600 },
    { name: "จอภาพ", price: 4500 }
];

let html = "";

for (let i = 0; i < products.length; i++) {
    html += `
        <input type="checkbox" id="p${i}">
        ${products[i].name} (${products[i].price} บาท)
        <br>
    `;
}

document.getElementById("productList").innerHTML = html;

function calculateTotal() {
    let total = 0;

    for (let i = 0; i < products.length; i++) {
        if (document.getElementById("p" + i).checked) {
            total += products[i].price;
        }
    }

    let discount = 0;

    if (total > 1000) {
        discount = total * 0.15;
    } else if (total > 500) {
        discount = total * 0.10;
    }

    let net = total - discount;

    document.getElementById("result").innerHTML = `
    <h3>ผลการคำนวณ</h3>
    <p>ราคาสินค้า : ${total.toFixed(2)} บาท</p>
    <p>ส่วนลด : ${discount.toFixed(2)} บาท</p>
    <p><b>สุทธิ : ${net.toFixed(2)} บาท</b></p>
    `;
}