let users = JSON.parse(localStorage.getItem("user")) || [];
let table = "";

users.forEach(function(item) {
    table += `
        <tr>
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td>${item.phone}</td>
            <td>${item.theme}</td>
        </tr>
    `;
});

document.getElementById("userTable").innerHTML = table;

if (users.length > 0) {
    let theme = users[users.length - 1].theme;

    if (theme === "dark") {
        document.getElementById("container").classList.add("dark");
    }
}

function changeTheme() {
    let box = document.getElementById("container");
    box.classList.toggle("dark");
    if (users.length > 0) {
        let theme = box.classList.contains("dark") ? "dark" : "light";
        users[users.length - 1].theme = theme;
        localStorage.setItem("user", JSON.stringify(users));
    }
}

function clearData() {
    localStorage.removeItem("user");
    location.reload();
}