function calculateLoan() {
    let monthlySalary = parseFloat(document.getElementById("salary").value);
    let loanAmount = parseFloat(document.getElementById("loanAmount").value);
    let interestRate = parseFloat(document.getElementById("interestRate").value) / 100 / 12;
    let years = parseInt(document.getElementById("years").value);

    if (isNaN(monthlySalary) || monthlySalary <= 0) {
        alert("กรุณากรอกเงินเดือน");
        return;
    }

    if (isNaN(loanAmount) || loanAmount <= 0) {
        alert("กรุณากรอกจำนวนเงินกู้");
        return;
    }

    if (isNaN(years) || years <= 0) {
        alert("กรุณากรอกระยะเวลา");
        return;
    }

    let maxLoan = monthlySalary * 200;

    if (loanAmount > maxLoan) {
        alert("วงเงินกู้สูงสุดคือ " + maxLoan.toFixed(2) + " บาท");
        return;
    }

    let months = years * 12;

    let monthlyPayment = (loanAmount * interestRate * Math.pow(1 + interestRate, months)) / (Math.pow(1 + interestRate, months) - 1);

    if (!isFinite(monthlyPayment)) {
        monthlyPayment = loanAmount / months;
    }

    let totalPayment = monthlyPayment * months;
    let totalInterest = totalPayment - loanAmount;

    document.getElementById("result").innerHTML =`
        <h3>ผลการคำนวณ</h3>
        <p><b>วงเงินสูงสุด :</b> ${maxLoan.toFixed(2)} บาท</p>
        <p><b>วงเงินกู้ :</b> ${loanAmount.toFixed(2)} บาท</p>
        <p><b>ดอกเบี้ย :</b> ${(interestRate * 1200).toFixed(2)} % ต่อปี</p>
        <p><b>ระยะเวลา :</b> ${years} ปี (${months} เดือน)</p>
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

    table += "</table>";
    document.getElementById("schedule").innerHTML = table;
}