// 1. COOKIE FUNCTIONS [cite: 31, 32]
function setCookie(name, value, maxAge) {
    document.cookie = name + "=" + value + "; max-age=" + maxAge + "; path=/";
}

function getCookie(name) {
    let nameEQ = name + "=";
    let ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i].trim();
        if (c.indexOf(nameEQ) == 0) {
            return decodeURIComponent(c.substring(nameEQ.length, c.length));
        }
    }
    return null;
}

function handleOrder() {
    document.getElementById("errorMsg").innerHTML = "";

    let name = document.getElementById("name").value;
    let product = document.getElementById("variant").value;
    let qty = document.getElementById("quantity").value;
    let pickup = document.getElementById("pickup").value;
    let address = document.getElementById("address").value;
    let terms = document.getElementById("terms").checked;

    let errorList = [];
    if (name == "") errorList.push("Name");
    if (product == "") errorList.push("Product");
    if (qty <= 0) errorList.push("Quantity (must be > 0)");
    if (pickup == "") errorList.push("Pickup Method");
    if (pickup == "Delivery" && address == "") errorList.push("Address");
    if (terms == false) errorList.push("Terms Acceptance");

    if (errorList.length > 0) {
        document.getElementById("errorMsg").innerHTML = "Missing or invalid: " + errorList.join(", ");
        return false;
    }


    setCookie("customerName", name, 86400);
    localStorage.setItem("userProduct", product);
    localStorage.setItem("userQty", qty);
    localStorage.setItem("userPickup", pickup);
    localStorage.setItem("userAddress", address);

    window.location.href = "summary.html";
    return false;
}

function displaySummary() {
    // Retrieve data
    let name = getCookie("customerName");
    let product = localStorage.getItem("userProduct");
    let qty = localStorage.getItem("userQty");
    let pickup = localStorage.getItem("userPickup");
    let address = localStorage.getItem("userAddress");

    if (document.getElementById("displayName")) {
        document.getElementById("displayName").innerText = name || "N/A";
        document.getElementById("displayProduct").innerText = product || "N/A";
        document.getElementById("displayQty").innerText = qty || "0";
        document.getElementById("displayPickup").innerText = pickup || "N/A";


        let price = 0;
        if (product && product.includes("1500")) price = 1500;
        else if (product && product.includes("1850")) price = 1850;

        document.getElementById("displayTotal").innerText = price * (parseInt(qty) || 0);


        if (pickup === "Delivery") {
            let addrRow = document.getElementById("addrRow");
            if (addrRow) {
                addrRow.style.display = "block";
                document.getElementById("displayAddress").innerText = address;
            }
        }
    }
}


function loadPreviousOrder() {
    let savedName = getCookie("customerName");
    let savedProduct = localStorage.getItem("userProduct");

    if (!savedName || !savedProduct) {
        alert("No previous order data found!");
    } else {
        document.getElementById("name").value = savedName;
        document.getElementById("variant").value = savedProduct;
        document.getElementById("quantity").value = localStorage.getItem("userQty");
        document.getElementById("pickup").value = localStorage.getItem("userPickup");
        document.getElementById("address").value = localStorage.getItem("userAddress");
        document.getElementById("terms").checked = true;
    }
}


window.onload = displaySummary;