function calculateElectricity() {

    let prevUnit = parseFloat(document.getElementById("prevUnit").value);
    let currentUnit = parseFloat(document.getElementById("currentUnit").value);

    if (isNaN(prevUnit) || isNaN(currentUnit)) {
        alert("กรุณากรอกข้อมูลให้ครบ");
        return;
    }

    if (currentUnit < prevUnit) {
        alert("เลขหน่วยปัจจุบันต้องมากกว่าเดือนก่อน");
        return;
    }

    let usedUnit = currentUnit - prevUnit;

    let energyCost = 0;

    if (usedUnit <= 150) {
        energyCost = usedUnit * 3.25;
    }
    else if (usedUnit <= 400) {
        energyCost = (150 * 3.25) + ((usedUnit - 150) * 4.22);
    }
    else {
        energyCost = (150 * 3.25) + (250 * 4.22) + ((usedUnit - 400) * 4.42);
    }

    let ftRate = 0.65;
    let ftCost = usedUnit * ftRate;

    let subTotal = energyCost + ftCost;

    let vat = subTotal * 0.07;

    let total = subTotal + vat;

    document.getElementById("result").innerHTML = `
        <h3>ผลการคำนวณ</h3>

        <p><b>หน่วยที่ใช้ :</b> ${usedUnit} หน่วย</p>

        <p><b>ค่าพลังงานไฟฟ้า :</b> ${energyCost.toFixed(2)} บาท</p>

        <p><b>ค่า Ft :</b> ${ftCost.toFixed(2)} บาท</p>

        <p><b>ภาษีมูลค่าเพิ่ม 7% :</b> ${vat.toFixed(2)} บาท</p>

        <p><b>รวมทั้งสิ้น :</b> ${total.toFixed(2)} บาท</p>
    `;
}