document.addEventListener("DOMContentLoaded", () => {
    const cartItemsContainer = document.getElementById("cart-items");
    const totalPriceContainer = document.getElementById("total-price");
    const clearCartButton = document.getElementById("clear-cart");

    // Retrieve cart items from localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Display cart items or empty message
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<tr><td colspan='4'>Your cart is empty.</td></tr>";
        totalPriceContainer.textContent = "Total: Rs 0.00";
        return;
    }

    // Display each item in the cart
    let totalAmount = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalAmount += itemTotal;

        const itemRow = document.createElement("tr");
        itemRow.innerHTML = `
            <td>
                <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; margin-right: 10px;">
                ${item.name}
            </td>
            <td>
                <button class="btn btn-sm btn-outline-secondary decrease-quantity" data-id="${item.id}">-</button>
                ${item.quantity}
                <button class="btn btn-sm btn-outline-secondary increase-quantity" data-id="${item.id}">+</button>
            </td>
            <td>Rs ${itemTotal.toFixed(2)}</td>
            <td><button class="btn btn-danger btn-sm remove-item" data-id="${item.id}">Remove</button></td>
        `;

        cartItemsContainer.appendChild(itemRow);
    });

    // Update total price
    totalPriceContainer.textContent = `Total: Rs ${totalAmount.toFixed(2)}`;

    // Increase or decrease quantity
    document.querySelectorAll(".increase-quantity").forEach(button => {
        button.addEventListener("click", () => {
            const itemId = button.getAttribute("data-id");
            updateQuantity(itemId, 1);
        });
    });

    document.querySelectorAll(".decrease-quantity").forEach(button => {
        button.addEventListener("click", () => {
            const itemId = button.getAttribute("data-id");
            updateQuantity(itemId, -1);
        });
    });

    // Remove item from cart
    document.querySelectorAll(".remove-item").forEach(button => {
        button.addEventListener("click", () => {
            const itemId = button.getAttribute("data-id");
            removeFromCart(itemId);
        });
    });

    // Clear cart
    clearCartButton.addEventListener("click", () => {
        localStorage.removeItem("cart");
        window.location.reload();
    });

    // Function to update quantity
    function updateQuantity(id, change) {
        cart = cart.map(item => {
            if (item.id === id) {
                item.quantity += change;
                if (item.quantity < 1) item.quantity = 1; // Ensure quantity doesn't go below 1
            }
            return item;
        });
        localStorage.setItem("cart", JSON.stringify(cart));
        window.location.reload();
    }

    // Function to remove item from cart
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem("cart", JSON.stringify(cart));
        window.location.reload();
    }
});
