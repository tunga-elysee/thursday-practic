// ============================================================
// WARMUP.JS — Arrays + Functions + forEach + Receipt
// ============================================================
// A "const" array means we can't reassign the variable,
// but we CAN still change the objects inside it.
// Each object has 5 properties separated by commas.

const products = [
  { name: "Indomie Noodles",  category: "Food",       price: 500,  quantity: 20, minStockLevel: 10 },
  { name: "Akabanga",         category: "Condiments", price: 2500, quantity: 6,  minStockLevel: 10 },
  { name: "Inyange Water",    category: "Beverages",  price: 300,  quantity: 0,  minStockLevel: 5  },
  { name: "Fanta Orange",     category: "Beverages",  price: 600,  quantity: 70, minStockLevel: 15 },
];

// ============================================================
// STEP 2 — THREE FUNCTIONS
// ============================================================
// A function is a reusable block of code.
// "product" here is a PARAMETER — a placeholder for whatever object we pass in.

// Function 1: Calculates how much all units of a product are worth in total
function getTotalValue(product) {
  return product.price * product.quantity; // multiply price by how many we have
}

// Function 2: Calculates the price after removing 15% discount
// If something costs 500, a 15% discount means the customer pays 85% of 500
// 85% as a decimal = 0.85  →  500 × 0.85 = 425
function getDiscountedPrice(product) {
  return product.price * 0.85; // 0.85 = 85% = the amount the customer actually pays
}

// Function 3: Returns a label (string) describing the stock situation
function getStatus(product) {
  // We check conditions from most urgent to least urgent
  if (product.quantity === 0) {
    return "OUT OF STOCK"; // nothing left at all
  } else if (product.quantity < product.minStockLevel) {
    return "LOW STOCK";    // some left, but below the minimum we want to keep
  } else if (product.quantity <= 50) {
    return "Healthy";      // between minStockLevel and 50
  } else {
    return "Well stocked"; // more than 50 units
  }
}

// ============================================================
// STEP 3 — LOOP AND PRINT A RECEIPT
// ============================================================
// forEach goes through every item in the array one by one.
// The word "product" inside is the current item in each loop turn.

console.log(""); // blank line for spacing

// First forEach: print a summary line for each product
products.forEach(function(product) {
  // Template literals use backticks ` ` and ${} to insert variable values
  console.log(
    `${product.name} (${product.category}) — ${product.price} RWF — ${getStatus(product)} — Total: ${getTotalValue(product)} RWF — Discounted: ${getDiscountedPrice(product)} RWF`
  );
});

// ----------------------------------------
// Second forEach: accumulate totals
// We declare these BEFORE the loop so we can keep adding to them
let totalInventoryValue = 0; // will grow as we add each product's value
let lowStockCount = 0;       // will increase when a product needs restock

products.forEach(function(product) {
  totalInventoryValue += getTotalValue(product); // += means "add to existing value"

  // We check the condition directly (not using getStatus) as the exercise requires
  if (product.quantity < product.minStockLevel) {
    lowStockCount += 1; // found one more product that needs restocking
  }
});

// ----------------------------------------
// Print the formatted receipt
console.log("=".repeat(37));         // prints ===...=== (37 times)
console.log("     KIGALI SHOP — RECEIPT");
console.log("=".repeat(37));
console.log(`Total products: ${products.length}`);            // .length gives number of items
console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Products needing restock: ${lowStockCount}`);
console.log("=".repeat(37));
