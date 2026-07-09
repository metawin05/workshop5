const products = [
    { name: "สมาร์ททีวี 55 นิ้ว (Smart TV)", price: 15900, quantity: 1 },
    { name: "ลำโพงบลูทูธ (Bluetooth Speaker)", price: 2500, quantity: 2 },
    { name: "หูฟังครอบหู (Over-ear Headphone)", price: 3200, quantity: 1 },
    { name: "เมาส์เกมมิ่ง (Gaming Mouse)", price: 1500, quantity: 2 },
    { name: "คีย์บอร์ดแมคคานิคอล (Mechanical Keyboard)", price: 2800, quantity: 1 }
];

function getTableHeader() {
    return `
        <table>
            <thead>
                <tr>
                    <th>ลำดับ</th>
                    <th>ชื่อสินค้า</th>
                    <th>ราคา/หน่วย (บาท)</th>
                    <th>จำนวน</th>
                    <th>รวม (บาท)</th>
                </tr>
            </thead>
            <tbody>
    `;
}


let htmlFor = getTableHeader();

for (let i = 0; i < products.length; i++) {
    let item = products[i];
    let total = item.price * item.quantity;
    htmlFor += `
        <tr>
            <td>${i + 1}</td>
            <td>${item.name}</td>
            <td>${item.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
            <td>${item.quantity}</td>
            <td>${total.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
        </tr>
    `;
}
htmlFor += `</tbody></table>`;
document.getElementById('table-for').innerHTML = htmlFor;

let htmlWhile = getTableHeader();
let j = 0;
while (j < products.length) {
    let item = products[j];
    let total = item.price * item.quantity;
    htmlWhile += `
        <tr>
            <td>${j + 1}</td>
            <td>${item.name}</td>
            <td>${item.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
            <td>${item.quantity}</td>
            <td>${total.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
        </tr>
    `;
    j++;
}
htmlWhile += `</tbody></table>`;
document.getElementById('table-while').innerHTML = htmlWhile;

let htmlDoWhile = getTableHeader();
let k = 0;
if (products.length > 0) {
    do {
        let item = products[k];
        let total = item.price * item.quantity;
        htmlDoWhile += `
            <tr>
                <td>${k + 1}</td>
                <td>${item.name}</td>
                <td>${item.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                <td>${item.quantity}</td>
                <td>${total.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
            </tr>
        `;
        k++;
    } while (k < products.length);
}
htmlDoWhile += `</tbody></table>`;
document.getElementById('table-dowhile').innerHTML = htmlDoWhile;



let subtotal = 0;
for (let i = 0; i < products.length; i++) {
    subtotal += products[i].price * products[i].quantity;
}

let discountRate = 0;
if (subtotal >= 10000) {
    discountRate = 10;
} else if (subtotal >= 5000) {
    discountRate = 5;
}

let discountAmount = subtotal * (discountRate / 100);
let afterDiscount = subtotal - discountAmount;
let vat = afterDiscount * 0.07;
let netTotal = afterDiscount + vat;

let htmlSummary = `
    <table class="summary-table">
        <tr>
            <th>รวมเงิน (Subtotal):</th>
            <td>${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} บาท</td>
        </tr>
        <tr>
            <th>ส่วนลด ${discountRate}%:</th>
            <td>-${discountAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} บาท</td>
        </tr>
        <tr>
            <th>ยอดหลังหักส่วนลด:</th>
            <td>${afterDiscount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} บาท</td>
        </tr>
        <tr>
            <th>ภาษีมูลค่าเพิ่ม (VAT 7%):</th>
            <td>${vat.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} บาท</td>
        </tr>
        <tr class="total-row">
            <th>ยอดสุทธิ (Net Total):</th>
            <td style="color: red;">${netTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} บาท</td>
        </tr>
    </table>
`;

document.getElementById('summary').innerHTML = htmlSummary;
