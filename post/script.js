let cart = [];
let total = 0;

// SELECT ELEMENTS
const items = document.querySelectorAll(".item");
const cartList = document.getElementById("cartList");
const totalDisplay = document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");
const searchBar = document.getElementById("searchBar");

// ADD TO CART
items.forEach(item => {
    item.addEventListener("click", () => {
        const name = item.getAttribute("data-name");
        const price = parseInt(item.getAttribute("data-price"));

        cart.push({ name, price });
        total += price;

        updateCart();
    });
});

// UPDATE CART UI
function updateCart() {
    cartList.innerHTML = "";

    cart.forEach(product => {
        let li = document.createElement("li");
        li.textContent = `${product.name} - ₱${product.price}`;
        cartList.appendChild(li);
    });

    totalDisplay.textContent = total;
}

// 🔍 SEARCH FUNCTION
searchBar.addEventListener("keyup", () => {
    let value = searchBar.value.toLowerCase();

    items.forEach(item => {
        let name = item.getAttribute("data-name").toLowerCase();

        if (name.includes(value)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
});

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();

    let receipt = `
============================ MINI POS RECEIPT ============================

Date: ${date}   |   Time: ${time}

-------------------------------------------------------------------------

ITEM                          PRICE
-------------------------------------------------------------------------

`;

    cart.forEach(item => {
        receipt += `${item.name.padEnd(30)} ₱${item.price}\n`;
    });

    receipt += `
-------------------------------------------------------------------------
TOTAL: ₱${total}
=========================================================================
THANK YOU COME AGAIN
=========================================================================`;

    let win = window.open("", "", "width=900,height=500");

    win.document.write(`
        <html>
        <head>
            <title>Receipt</title>
            <style>
                body {
                    font-family: monospace;
                    font-size: 18px;
                    padding: 20px;
                }
                pre {
                    white-space: pre;
                }
            </style>
        </head>
        <body>
            <pre>${receipt}</pre>
            <script>
                window.print();
            </script>
        </body>
        </html>
    `);

    // RESET
    cart = [];
    total = 0;
    updateCart();
});