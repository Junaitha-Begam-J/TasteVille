
let cart = [];

// ADD FOOD TO CART
function addItem(name, price) {
    let found = cart.find(item => item.name === name);

    if (found) {
        found.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

// DISPLAY CART
function displayCart() {
    let cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty">Your cart is empty. Add something delicious!</p>';
    }

    let subtotal = 0;

    cart.forEach((item, index) => {
        let amount = item.price * item.quantity;
        subtotal += amount;

        cartItems.innerHTML += `
            <div class="cart-row">
                <div>
                    <b>${item.name}</b><br>
                    ₹${item.price} × ${item.quantity}
                </div>
                <div>
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                    <b> ₹${amount}</b>
                </div>
            </div>
        `;
    });

    let tax = subtotal * 0.05;
    let total = subtotal + tax;

    document.getElementById("subtotal").innerText =
        "₹" + subtotal.toFixed(2);

    document.getElementById("tax").innerText =
        "₹" + tax.toFixed(2);

    document.getElementById("grandTotal").innerText =
        "₹" + total.toFixed(2);
}

// CHANGE QUANTITY
function changeQuantity(index, value) {
    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// FILTER MENU
function filterMenu(category) {
    let rows = document.querySelectorAll("#menuList tr");

    rows.forEach(row => {
        let foodCategory = row.cells[1].innerText;

        if (category === "All" || foodCategory === category) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

// GENERATE BILL
function generateBill() {
    if (cart.length === 0) {
        alert("Please add food items before generating your bill!");
        return;
    }

    let subtotal = 0;
    let billDetails = document.getElementById("billDetails");

    billDetails.innerHTML = "";

    cart.forEach(item => {
        let amount = item.price * item.quantity;
        subtotal += amount;

        billDetails.innerHTML += `
            <p>
                ${item.name} × ${item.quantity}
                <span style="float:right">₹${amount.toFixed(2)}</span>
            </p>
        `;
    });

    let tax = subtotal * 0.05;
    let total = subtotal + tax;

    document.getElementById("billDate").innerText =
        "Date: " + new Date().toLocaleString();

    document.getElementById("billTotal").innerHTML = `
        <p>Subtotal: ₹${subtotal.toFixed(2)}</p>
        <p>GST (5%): ₹${tax.toFixed(2)}</p>
        <h3>Grand Total: ₹${total.toFixed(2)}</h3>
    `;

    document.getElementById("billSection").style.display = "block";

    document.getElementById("billSection").scrollIntoView({
        behavior: "smooth"
    });
}

// CUSTOMER FEEDBACK
document.getElementById("feedbackForm").addEventListener(
    "submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value.trim();
    let rating = document.getElementById("rating").value;
    let message = document.getElementById("message").value.trim();

    if (name === "" || rating === "" || message === "") {
        alert("Please fill all the fields!");
        return;
    }

    let card = document.createElement("div");
    card.className = "feedback-card";

    let heading = document.createElement("h3");
    heading.textContent = "👤 " + name;

    let ratingText = document.createElement("p");
    ratingText.textContent = "Rating: " + rating;

    let feedbackText = document.createElement("p");
    feedbackText.textContent = message;

    card.appendChild(heading);
    card.appendChild(ratingText);
    card.appendChild(feedbackText);

    document.getElementById("feedbackList").prepend(card);

    alert("Thank you for sharing your feedback!");

    document.getElementById("feedbackForm").reset();
});


