let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
let table = "";
let total = 0;

cart.forEach(function (item) {
    let sum = item.price * item.qty;

    total += sum;
    table += `
        <tr>
            <td>${item.product}</td>
            <td>${item.price}</td>
            <td>${item.qty}</td>
            <td>${sum}</td>
        </tr>
    `;
});

document.getElementById("cartTable").innerHTML = table;
document.getElementById("total").innerHTML = "ราคารวมทั้งหมด : " + total.toFixed(2) + " บาท";

function clearCart() {
    sessionStorage.removeItem("cart");
    location.reload();
}