let products = [
    {
        name: "เสื้อยืด",
        category: "เสื้อผ้า",
        price: 250,
        stock: 20
    },

    {
        name: "กางเกง",
        category: "เสื้อผ้า",
        price: 450,
        stock: 15
    },

    {
        name: "เมาส์",
        category: "อุปกรณ์",
        price: 350,
        stock: 10
    },

    {
        name: "คีย์บอร์ด",
        category: "อุปกรณ์",
        price: 850,
        stock: 8
    },

    {
        name: "ขนมปัง",
        category: "อาหาร",
        price: 40,
        stock: 50
    },

    {
        name: "นม",
        category: "อาหาร",
        price: 25,
        stock: 30
    }

];

showProduct(products);

function showProduct(list) {
    let table = "";

    list.forEach(function (item) {
        table += `
        <tr>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>${item.price}</td>
            <td>${item.stock}</td>
        </tr>
        `;

    });

    document.getElementById("productTable").innerHTML = table;
}

function filterProduct() {
    let category = document.getElementById("category").value;
    let result = [];

    if (category == "all") {
        result = products;
    }
    else if (category == "เสื้อผ้า") {
        result = products.filter(function(item) {
            return item.category == "เสื้อผ้า";
        });
    }
    else if (category == "อุปกรณ์") {
        result = products.filter(function(item) {
            return item.category == "อุปกรณ์";
        });
    }
    else if (category == "อาหาร") {
        result = products.filter(function (item) {
            return item.category == "อาหาร";
        });
    }

    showProduct(result);
}