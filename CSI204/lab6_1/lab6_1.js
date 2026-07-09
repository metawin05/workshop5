function convertUnit() {
    let value = parseFloat(document.getElementById("value").value);
    let type = document.getElementById("type").value;

    if (isNaN(value)) {
        alert("กรุณากรอกตัวเลข");
        return;
    }

    let answer = 0;
    let text = "";

    switch (type) {

        case "kg":
            answer = value * 2.20462;
            text = value + " กิโลกรัม = " + answer.toFixed(2) + " ปอนด์";
            break;

        case "c":
            answer = (value * 9 / 5) + 32;
            text = value + " °C = " + answer.toFixed(2) + " °F";
            break;

        case "km":
            answer = value * 0.621371;
            text = value + " กิโลเมตร = " + answer.toFixed(2) + " ไมล์";
            break;

        default:
            text = "ไม่พบข้อมูล";
    }

    document.getElementById("result").innerHTML = `
        <h3>ผลการแปลง</h3>
        <p>${text}</p>
    `;
}