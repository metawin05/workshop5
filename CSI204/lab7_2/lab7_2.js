let students = [
    {
        id: 1,
        name: "สมชาย",
        score: 85
    },

    {
        id: 2,
        name: "สมหญิง",
        score: 70
    },

    {
        id: 3,
        name: "อนันต์",
        score: 92
    }
];

showData();

function showData() {
    let text = "<h3>ข้อมูลนักเรียน</h3>";

    students.forEach(function (item) {
        text += item.id + " " + item.name + " " + item.score + "<br>";
    });

    let names = students.map(function (item) {
        return item.name;
    });

    let pass = students.filter(function (item) {
        return item.score >= 80;
    });

    let total = students.reduce(function (sum, item) {
        return sum + item.score;
    }, 0);

    text += "<hr>";
    text += "<b>รายชื่อ :</b> " + names.join(", ") + "<br>";
    text += "<b>คะแนนตั้งแต่ 80 :</b> " + pass.length + " คน<br>";
    text += "<b>คะแนนรวม :</b> " + total + "<br>";

    document.getElementById("result").innerHTML = text;
}

function exportJSON() {
    let json = JSON.stringify(students, null, 4);
    let blob = new Blob([json], { type: "application/json" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "students.json";
    link.click();
}

function importJSON() {
    let file = document.getElementById("file").files[0];

    if (!file) {
        alert("กรุณาเลือกไฟล์");
        return;
    }

    let reader = new FileReader();

    reader.onload = function (e) {
        let json = e.target.result;
        students = JSON.parse(json);
        showData();
    }

    reader.readAsText(file);
}