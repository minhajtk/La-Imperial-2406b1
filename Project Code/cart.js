document.addEventListener("DOMContentLoaded", () => {
    const cartButtons = document.querySelectorAll(".cart-btn button");
  
    cartButtons.forEach(button => {
      button.addEventListener("click", () => {
        const productId = button.getAttribute("data-id");
        const productName = button.getAttribute("data-name");
        const productPrice = parseFloat(button.getAttribute("data-price").replace("Rs ", "").replace(",", ""));
        const productImage = button.getAttribute("data-image");
  
        addToCart(productId, productName, productPrice, productImage);
      });
    });
  
    function addToCart(id, name, price, image) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
      // Check if product already exists
      const existingProduct = cart.find(item => item.id === id);
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        cart.push({ id, name, price, image, quantity: 1 });
      }
  
      localStorage.setItem("cart", JSON.stringify(cart));
    //   alert(`${name} has been added to your cart.`);
    }
  });
  


  // Get the cart count element
const cartCount = document.getElementById("cart-count");

// Update cart count on page load
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemCount = cart.reduce((count, item) => count + item.quantity, 0);
    cartCount.textContent = itemCount;
}

// Call this function whenever an item is added to the cart
function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if item already exists in cart
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    // Save updated cart to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart count in navbar
    updateCartCount();
    alert("Item added to cart!");
}

// Update cart count on page load
document.addEventListener("DOMContentLoaded", updateCartCount);


function toggleMenu() {
  var navLinks = document.getElementById("nav-links");
  navLinks.classList.toggle("active");
}


// compare section




let comparisonList = [];

// Event listener for each comparison checkbox
document.querySelectorAll(".compare-checkbox").forEach((checkbox) => {
  checkbox.addEventListener("change", function () {
    const productId = this.getAttribute("data-id");
    const productName = this.getAttribute("data-name");
    const productPrice = this.getAttribute("data-price");
    const productImage = this.getAttribute("data-image");

    if (this.checked) {
      // Add product to comparison list if checkbox is checked
      comparisonList.push({ id: productId, name: productName, price: productPrice, image: productImage });
    } else {
      // Remove product from comparison list if checkbox is unchecked
      comparisonList = comparisonList.filter((product) => product.id !== productId);
    }

    updateComparisonList();

    // Show or hide "Compare" button based on selection
    const compareButton = document.getElementById("compareButton");
    if (comparisonList.length >= 2) {
      compareButton.style.display = "block"; // Show compare button
    } else {
      compareButton.style.display = "none"; // Hide compare button if less than 2 products selected
    }
  });
});

function updateComparisonList() {
  const comparisonContainer = document.getElementById("comparisonContainer");
  comparisonContainer.innerHTML = "";

  comparisonList.forEach((product) => {
    comparisonContainer.innerHTML += `
      <div class="comparison-product" style="border-bottom: 1px solid #ccc; padding: 10px;">
        <img src="${product.image}" alt="${product.name}" width="50">
        <p><strong>${product.name}</strong></p>
        <p>Price: ${product.price}</p>
      </div>
    `;
  });
}

// Clear Comparison List Button
document.getElementById("clearComparison").addEventListener("click", function () {
  comparisonList = [];
  updateComparisonList();
  document.querySelectorAll(".compare-checkbox").forEach((checkbox) => checkbox.checked = false);
  document.getElementById("compareButton").style.display = "none"; // Hide compare button after clearing
});
