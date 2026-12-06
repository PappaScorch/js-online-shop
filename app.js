// Product array carried forward from the previous assignment.
const products = [
  { productName: "Running Shoes", price: 64.99, category: "Footwear", inStock: true },
  { productName: "Canvas Sneakers", price: 39.99, category: "Footwear", inStock: false },
  { productName: "Granola Bars", price: 5.49, category: "Food", inStock: true },
  { productName: "Trail Mix", price: 7.99, category: "Food", inStock: true }
];

const cart = [];
console.log("Products:", products);

// Add a matching, in-stock product to the cart.
function addToCart(productName) {
  const product = products.find(item => item.productName === productName);
  if (!product) {
    console.log(`Product not found: ${productName}`);
  } else if (!product.inStock) {
    console.log(`Out of stock: ${product.productName}`);
  } else {
    cart.push(product);
    console.log(`Added to cart: ${product.productName}`);
    document.getElementById("cart-count").textContent = cart.length;
    document.getElementById("cart-feedback").textContent = `${product.productName} added to your cart.`;
  }
}

// View all cart items and the combined cost in DevTools.
function viewCart() {
  let total = 0;
  if (cart.length === 0) console.log("Your cart is empty.");
  for (const item of cart) {
    console.log(`${item.productName}: $${item.price.toFixed(2)}`);
    total += item.price;
  }
  console.log(`Total: $${total.toFixed(2)}`);
}

// Preserve the previous assignment's category-filter console function.
function filterByCategory(category) {
  const matches = products.filter(item => item.category === category);
  if (matches.length === 0) console.log(`No products found in category: ${category}`);
  for (const item of matches) console.log(`${item.productName}: $${item.price.toFixed(2)}`);
  return matches;
}

// Part B: Dynamically generate one product card per item in the supplied array.
function renderProducts(productsToDisplay) {
  const productGrid = document.getElementById("product-grid");
  productGrid.replaceChildren(); // Clear old cards before rendering new ones.

  for (const product of productsToDisplay) {
    const card = document.createElement("article");
    card.className = "product";

    const art = document.createElement("div");
    art.className = "product-art";
    art.textContent = product.category === "Footwear" ? "👟" : "🥜";
    art.setAttribute("aria-hidden", "true");

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.productName;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `$${product.price.toFixed(2)}`;

    const stock = document.createElement("p");
    stock.className = product.inStock ? "stock" : "stock unavailable";
    stock.textContent = product.inStock ? "● In stock" : "● Out of stock";

    const button = document.createElement("button");
    button.className = "add-btn";
    button.type = "button";
    button.textContent = product.inStock ? "Add to Cart" : "Out of Stock";
    button.disabled = !product.inStock;
    button.addEventListener("click", () => addToCart(product.productName));

    card.append(art, category, name, price, stock, button);
    productGrid.appendChild(card);
  }
}

// Generate category buttons and use renderProducts() to update visible cards.
function renderCategoryFilters() {
  const filterContainer = document.getElementById("category-filters");
  const categories = ["All", ...new Set(products.map(product => product.category))];
  filterContainer.replaceChildren();

  for (const category of categories) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = category === "All" ? "filter-btn active" : "filter-btn";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === "All"));
    button.addEventListener("click", () => {
      const visibleProducts = category === "All"
        ? products
        : products.filter(product => product.category === category);
      renderProducts(visibleProducts);
      for (const filterButton of filterContainer.querySelectorAll("button")) {
        const selected = filterButton === button;
        filterButton.classList.toggle("active", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
      }
    });
    filterContainer.appendChild(button);
  }
}

// The script is loaded with defer so the HTML elements are available here.
renderCategoryFilters();
renderProducts(products);
