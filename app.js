// Part A: Product data and an initially empty shopping cart.
// These are declared outside the functions so all three functions can use them.
const products = [
  { productName: "Running Shoes", price: 64.99, category: "Footwear", inStock: true },
  { productName: "Canvas Sneakers", price: 39.99, category: "Footwear", inStock: false },
  { productName: "Granola Bars", price: 5.49, category: "Food", inStock: true },
  { productName: "Trail Mix", price: 7.99, category: "Food", inStock: true }
];

const cart = [];
console.log("Products:", products);

// Part B: Add an available product to the cart by its name.
function addToCart(productName) {
  const product = products.find(item => item.productName === productName);

  if (!product) {
    console.log(`Product not found: ${productName}`);
  } else if (!product.inStock) {
    console.log(`Out of stock: ${product.productName}`);
  } else {
    cart.push(product);
    console.log(`Added to cart: ${product.productName}`);
  }
}

// Display each cart item and calculate the combined price.
function viewCart() {
  let total = 0;

  if (cart.length === 0) {
    console.log("Your cart is empty.");
  }

  for (const item of cart) {
    console.log(`${item.productName}: $${item.price.toFixed(2)}`);
    total += item.price;
  }

  console.log(`Total: $${total.toFixed(2)}`);
}

// Display products matching a category (such as "Food" or "Footwear").
function filterByCategory(category) {
  const matches = products.filter(item => item.category === category);

  if (matches.length === 0) {
    console.log(`No products found in category: ${category}`);
  }

  for (const item of matches) {
    console.log(`${item.productName}: $${item.price.toFixed(2)}`);
  }
}

// Test these commands individually in your browser's DevTools Console:
// addToCart("Running Shoes");       // Added to cart
// addToCart("Canvas Sneakers");     // Out of stock
// addToCart("Missing Product");     // Product not found
// viewCart();                        // Shows items and total
// filterByCategory("Food");         // Shows food products
// filterByCategory("Footwear");     // Shows footwear products
