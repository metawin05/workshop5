function calculateLoan() {
    const amount = parseFloat(document.getElementById('amount').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const months = parseInt(document.getElementById('months').value);

    if (isNaN(amount) || isNaN(rate) || isNaN(months) || amount <= 0 || rate < 0 || months <= 0) {
        alert("กรุณากรอกข้อมูลให้ถูกต้องและครบถ้วน");
        return;
    }

    const r = rate / 12 / 100;
    let pmt = 0;

    if (r === 0) {
        pmt = amount / months;
    } else {
        pmt = amount * (r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    }

    let balance = amount;
    let totalInterest = 0;
    let totalPaid = 0;

    let html = `
        <table>
            <thead>
                <tr>
                    <th>งวดที่</th>
                    <th>ค่างวด</th>
                    <th>ดอกเบี้ย</th>
                    <th>เงินต้น</th>
                    <th>คงเหลือ</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 1; i <= months; i++) {
        let interest = balance * r;
        let principal = pmt - interest;

        if (i === months) {
            principal = balance;
            pmt = principal + interest;
        }

        balance -= principal;

        if (balance < 0) balance = 0;

        totalInterest += interest;
        totalPaid += pmt;

        html += `
            <tr>
                <td>${i}</td>
                <td>${pmt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>${interest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>${principal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            </tr>
        `;
    }

    html += `
            </tbody>
        </table>
        <div class="summary">
            <p>ยอดรวมที่ต้องจ่ายทั้งสิ้น: ${totalPaid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} บาท</p>
            <p>ดอกเบี้ยรวม: ${totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} บาท</p>
        </div>
    `;

    document.getElementById('result').innerHTML = html;
}
