
// ========================================
// 1. GET HTML ELEMENTS
// ========================================

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const categoryButtons = document.querySelectorAll(".category-btn");

// Cart HTML elements
const cartModal = document.getElementById("cartModal");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCart = document.getElementById("closeCart");
const checkoutButton = document.getElementById("checkoutButton");


// ========================================
// 2. STORE PRODUCTS AND CART INFORMATION
// ========================================

let allProducts = [];
let cart = [];
let selectedCategory = "All";


// ========================================
// 3. FETCH PRODUCTS FROM BACKEND
// ========================================

async function fetchProducts() {

    try {

        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        // Handle both possible API response formats
        allProducts = Array.isArray(data) ? data : data.products;

        if (!Array.isArray(allProducts)) {
            throw new Error("Invalid products data received");
        }

        displayProducts(allProducts);

    } catch (error) {

        console.log("Error fetching products:", error);

        productContainer.textContent = "Unable to load products.";

    }
}


// ========================================
// 4. DISPLAY PRODUCTS ON THE WEBPAGE
// ========================================

function displayProducts(products) {

    productContainer.innerHTML = "";

    if (products.length === 0) {

        productContainer.textContent = "No products found.";

        return;
    }

    products.forEach(function(product) {

        // Create product card
        const card = document.createElement("div");
        card.className = "product-card";


        // Create image container
        const imageContainer = document.createElement("div");
        imageContainer.className = "product-image";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.product_name;

        // Hide image if file is unavailable
        image.onerror = function() {
            image.style.display = "none";
        };

        imageContainer.appendChild(image);


        // Create product name
        const name = document.createElement("h3");

        name.textContent = product.product_name;


        // Create product description
        const description = document.createElement("p");

        description.textContent = product.description;


        // Create product price
        const price = document.createElement("p");

        price.className = "product-price";

        price.textContent = "₹" + Number(product.price).toLocaleString("en-IN");


        // Create stock information
        const stock = document.createElement("p");

        stock.textContent = "Available: " + product.stock;


        // Create Add to Cart button
        const button = document.createElement("button");

        button.className = "add-cart";

        button.textContent = "Add to Cart";

        button.addEventListener("click", function() {

            addToCart(product);

        });


        // Add elements to product card
        card.appendChild(imageContainer);
        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(price);
        card.appendChild(stock);
        card.appendChild(button);


        // Add card to product container
        productContainer.appendChild(card);

    });

}


// ========================================
// 5. ADD PRODUCT TO CART
// ========================================

function addToCart(product) {

    const existingItem = cart.find(function(item) {

        return item.product_id === product.product_id;

    });

    if (Number(product.stock) <= 0) {

        alert("This product is out of stock!");

        return;
    }

    if (existingItem) {

        if (existingItem.quantity >= Number(product.stock)) {

            alert("Maximum available stock reached!");

            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({

            product_id: product.product_id,
            product_name: product.product_name,
            price: Number(product.price),
            quantity: 1,
            stock: Number(product.stock)

        });

    }

    updateCart();

    alert(product.product_name + " added to cart!");

}


// ========================================
// 6. UPDATE CART INFORMATION
// ========================================

function updateCart() {

    let totalItems = 0;

    let totalPrice = 0;

    cart.forEach(function(item) {

        totalItems += item.quantity;

        totalPrice += item.price * item.quantity;

    });

    // Update cart count
    cartCount.textContent = totalItems;

    // Update total price
    cartTotal.textContent = totalPrice.toLocaleString("en-IN");
console.log("Current cart:", cart);
    // Display cart products
    displayCartItems();

}


// ========================================
// 7. DISPLAY CART PRODUCTS
// ========================================

function displayCartItems() {

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        cartItemsContainer.textContent = "Your cart is empty.";

        return;
    }

    cart.forEach(function(item) {

        // Create cart item
        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";


        // Product details
        const details = document.createElement("div");

        const name = document.createElement("h3");

        name.textContent = item.product_name;

        const price = document.createElement("p");

        price.textContent = "Price: ₹" + item.price.toLocaleString("en-IN");


        // Quantity controls
        const quantityControls = document.createElement("div");

        quantityControls.className = "quantity-controls";


        // Decrease quantity button
        const decreaseButton = document.createElement("button");

        decreaseButton.textContent = "-";

        decreaseButton.addEventListener("click", function() {

            changeQuantity(item.product_id, -1);

        });


        // Show quantity
        const quantity = document.createElement("span");

        quantity.textContent = item.quantity;


        // Increase quantity button
        const increaseButton = document.createElement("button");

        increaseButton.textContent = "+";

        increaseButton.addEventListener("click", function() {

            changeQuantity(item.product_id, 1);

        });


        // Remove product button
        const removeButton = document.createElement("button");

        removeButton.className = "remove-button";

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {

            removeFromCart(item.product_id);

        });


        // Add quantity controls
        quantityControls.appendChild(decreaseButton);
        quantityControls.appendChild(quantity);
        quantityControls.appendChild(increaseButton);


        // Add details
        details.appendChild(name);
        details.appendChild(price);
        details.appendChild(quantityControls);


        // Add elements to cart item
        cartItem.appendChild(details);
        cartItem.appendChild(removeButton);

        cartItemsContainer.appendChild(cartItem);

    });

}


// ========================================
// 8. CHANGE PRODUCT QUANTITY
// ========================================

function changeQuantity(productId, change) {

    const item = cart.find(function(product) {

        return product.product_id === productId;

    });

    if (!item) {
        return;
    }

    if (change > 0 && item.quantity >= item.stock) {

        alert("Maximum available stock reached!");

        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;
    }

    updateCart();

}


// ========================================
// 9. REMOVE PRODUCT FROM CART
// ========================================

function removeFromCart(productId) {

    cart = cart.filter(function(item) {

        return item.product_id !== productId;

    });

    updateCart();

}


// ========================================
// 10. SEARCH PRODUCTS
// ========================================

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter(function(product) {

        const matchesName = product.product_name.toLowerCase().includes(searchText);

        const matchesCategory = selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesName && matchesCategory;

    });

    displayProducts(filteredProducts);

});


// ========================================
// 11. FILTER PRODUCTS BY CATEGORY
// ========================================

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;


        // Update active category button
        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");


        // Apply search and category filters
        const searchText = searchInput.value.toLowerCase();

        const filteredProducts = allProducts.filter(function(product) {

            const matchesName = product.product_name.toLowerCase().includes(searchText);

            const matchesCategory = selectedCategory === "All" ||
                product.category === selectedCategory;

            return matchesName && matchesCategory;

        });

        displayProducts(filteredProducts);

    });

});


// ========================================
// 12. OPEN SHOPPING CART
// ========================================
cartButton.addEventListener("click", function() {

    cartModal.style.display = "flex";

    updateCart();

});


// ========================================
// 13. CLOSE SHOPPING CART
// ========================================

closeCart.addEventListener("click", function() {

    cartModal.style.display = "none";

});


// Close cart when clicking outside
cartModal.addEventListener("click", function(event) {

    if (event.target === cartModal) {

        cartModal.style.display = "none";

    }

});


// ========================================
// 14. CHECKOUT BUTTON
// ========================================

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    alert("Your cart is ready! Checkout functionality is coming next.");

});


// ========================================
// 15. LOAD PRODUCTS WHEN PAGE OPENS
// ========================================

fetchProducts();
