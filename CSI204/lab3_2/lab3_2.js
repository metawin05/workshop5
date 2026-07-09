function calculateCarLoan() {

    let carPrice = parseFloat(document.getElementById("carPrice").value);
    let downPayment = parseFloat(document.getElementById("downPayment").value);
    let interestRate = parseFloat(document.getElementById("interestRate").value) / 100 / 12;
    let months = parseInt(document.getElementById("months").value);

    if (isNaN(carPrice) || carPrice <= 0) {
        alert("กรุณากรอกราคารถ");
        return;
    }

    if (isNaN(downPayment) || downPayment < 0) {
        alert("กรุณากรอกเงินดาวน์");
        return;
    }

    if (downPayment >= carPrice) {
        alert("เงินดาวน์ต้องน้อยกว่าราคารถ");
        return;
    }

    if (isNaN(months) || months <= 0) {
        alert("กรุณากรอกระยะเวลาผ่อน");
        return;
    }

    let loanAmount = carPrice - downPayment;

    let monthlyPayment = (loanAmount * interestRate * Math.pow(1 + interestRate, months)) / (Math.pow(1 + interestRate, months) - 1);

    if (!isFinite(monthlyPayment)) {
        monthlyPayment = loanAmount / months;
    }

    let totalPayment = monthlyPayment * months;
    let totalInterest = totalPayment - loanAmount;

    document.getElementById("result").innerHTML = `
        <h3>ผลการคำนวณ</h3>
        <p><b>ราคารถ :</b> ${carPrice.toFixed(2)} บาท</p>
        <p><b>เงินดาวน์ :</b> ${downPayment.toFixed(2)} บาท</p>
        <p><b>ยอดจัดไฟแนนซ์ :</b> ${loanAmount.toFixed(2)} บาท</p>
        <p><b>ดอกเบี้ย :</b> ${(interestRate * 1200).toFixed(2)} % ต่อปี</p>
        <p><b>ระยะเวลาผ่อน :</b> ${months} เดือน</p>
        <p><b>ค่างวดต่อเดือน :</b> ${monthlyPayment.toFixed(2)} บาท</p>
        <p><b>ยอดชำระทั้งหมด :</b> ${totalPayment.toFixed(2)} บาท</p>
        <p><b>ดอกเบี้ยรวม :</b> ${totalInterest.toFixed(2)} บาท</p>
    `;

    let balance = loanAmount;

    let table = `
        <h3>ตารางผ่อนชำระ</h3>
        <table>
        <tr>
            <th>งวด</th>
            <th>ค่างวด</th>
            <th>เงินต้น</th>
            <th>ดอกเบี้ย</th>
            <th>ยอดคงเหลือ</th>
        </tr>
    `;

    for (let i = 1; i <= months; i++) {

        let interest = balance * interestRate;
        let principal = monthlyPayment - interest;
        balance -= principal;

        if (balance < 0) {
            balance = 0;
        }
        if (i % 6 == 0 || i == months) {

            table += `
            <tr>
                <td>${i}</td>
                <td>${monthlyPayment.toFixed(2)}</td>
                <td>${principal.toFixed(2)}</td>
                <td>${interest.toFixed(2)}</td>
                <td>${balance.toFixed(2)}</td>
            </tr>
            `;
        }
    }

    table += "</table>";

    document.getElementById("schedule").innerHTML = table;
}