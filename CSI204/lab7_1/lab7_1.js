let students = [
    {
        id: 1,
        name: "สมชาย",
        score: 85,
        grade: "A"
    },
    {
        id: 2,
        name: "สมหญิง",
        score: 72,
        grade: "B"
    },
    {
        id: 3,
        name: "อนันต์",
        score: 91,
        grade: "A"
    },
    {
        id: 4,
        name: "วิภา",
        score: 60,
        grade: "C"
    }
];

showStudents();

function showStudents() {
    let table = students.map(function (item) {

        return `
        <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.score}</td>
            <td>${item.grade}</td>
        </tr>
        `;

    }).join("");
    document.getElementById("studentTable").innerHTML = table;
}

function calculateData() {
    let average = students.reduce(function(sum, item) {
        return sum + item.score;
    }, 0) / students.length;

    let gradeA = students.filter(function(item) {
        return item.grade == "A";
    });

    let names = gradeA.map(function(item) {
        return item.name;
    }).join(", ");

    document.getElementById("result").innerHTML = `
        <h3>ผลการคำนวณ</h3>
        <p>คะแนนเฉลี่ย : ${average.toFixed(2)}</p>
        <p>นักเรียนที่ได้เกรด A : ${names}</p>
    `;
}