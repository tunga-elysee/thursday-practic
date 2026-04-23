// ============================================================
// THURSDAY.JS — Q5 to Q11 (One continuous file)
// ============================================================


// ============================================================
// Q5 — The products array + three core functions
// ============================================================
// Each product object has 5 properties.
// We mix different stock situations so output is interesting.

const products = [
  { name: "Indomie Noodles", category: "Food",       price: 500,  quantity: 20, minStockLevel: 10 },
  { name: "Akabanga",        category: "Condiments", price: 2500, quantity: 4,  minStockLevel: 10 },
  { name: "Inyange Water",   category: "Beverages",  price: 300,  quantity: 0,  minStockLevel: 5  },
  { name: "Fanta Orange",    category: "Beverages",  price: 600,  quantity: 70, minStockLevel: 15 },
  { name: "Rwandan Tea",     category: "Food",       price: 1100, quantity: 80, minStockLevel: 20 },
];

// ─── FUNCTION 1 ───────────────────────────────────────────
// Returns the total value of all units of a product in stock
// Example: price 500, quantity 20 → 500 × 20 = 10000
function getTotalValue(product) {
  return product.price * product.quantity;
}

// ─── FUNCTION 2 ───────────────────────────────────────────
// Returns the price after a 15% discount
// The customer pays 85% of the original price (100% - 15% = 85%)
// 85% as a decimal = 0.85
function getDiscountedPrice(product) {
  return product.price * 0.85;
}

// ─── FUNCTION 3 ───────────────────────────────────────────
// Returns a status string based on how much stock remains
function getStatus(product) {
  if (product.quantity === 0) {
    return "OUT OF STOCK";                           // no units left
  } else if (product.quantity < product.minStockLevel) {
    return "LOW STOCK";                              // below the minimum we want
  } else if (product.quantity <= 50) {
    return "Healthy";                                // good amount
  } else {
    return "Well stocked";                           // more than 50
  }
}

// Quick test — call each function once to confirm they work
console.log(getTotalValue(products[0]));       // → 10000 RWF (500 × 20)
console.log(getDiscountedPrice(products[0])); // → 425 RWF (500 × 0.85)
console.log(getStatus(products[1]));          // → LOW STOCK (4 < 10)


// ============================================================
// Q6 — forEach Print Loop
// ============================================================
// We use forEach to visit each product and print a summary line.
// Every value comes from a function or property — no manual calculations here.

console.log(""); // blank line for readability

products.forEach(function(product) {
  console.log(
    `${product.name} (${product.category}) — ${product.price} RWF (discounted: ${getDiscountedPrice(product)} RWF) — ${product.quantity} units — ${getStatus(product)}`
  );
});


// ============================================================
// Q7 — Accumulation: total inventory value + low stock count
// ============================================================
// We declare these variables BEFORE the loop.
// Variables declared inside a loop would reset every time — we don't want that.

let totalInventoryValue = 0; // we'll add each product's total value here
let lowStockCount = 0;       // we'll count products that need restocking

products.forEach(function(product) {
  totalInventoryValue += getTotalValue(product); // add this product's total value

  // Use the condition directly (not getStatus) as required by the exercise
  if (product.quantity < product.minStockLevel) {
    lowStockCount += 1; // this product needs restocking
  }
});

console.log("");
console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Products needing restock: ${lowStockCount}`);


// ============================================================
// Q8 — Most and Least Expensive
// ============================================================
// We start by assuming the first product is both cheapest and most expensive.
// Then we compare every other product and update if we find a better match.

let mostExpensive = products[0]; // placeholder — assume first is most expensive
let cheapest = products[0];      // placeholder — assume first is cheapest

products.forEach(function(product) {
  // If this product costs MORE than our current mostExpensive, replace it
  if (product.price > mostExpensive.price) {
    mostExpensive = product;
  }

  // If this product costs LESS than our current cheapest, replace it
  if (product.price < cheapest.price) {
    cheapest = product;
  }
});

console.log("");
console.log(`Most expensive: ${mostExpensive.name} — ${mostExpensive.price} RWF (discounted: ${getDiscountedPrice(mostExpensive)} RWF)`);
console.log(`Cheapest: ${cheapest.name} — ${cheapest.price} RWF (discounted: ${getDiscountedPrice(cheapest)} RWF)`);


// ============================================================
// Q9 — Filter: Low Stock Products (manual — no .filter())
// ============================================================
// This function TAKES the full products array and RETURNS a new smaller array
// containing only the products that need restocking.

function getLowStockProducts(products) {
  const result = []; // start with an empty array

  products.forEach(function(product) {
    // Check if this product needs restocking
    if (product.quantity < product.minStockLevel) {
      result.push(product); // add it to our results array
    }
    // If it doesn't need restocking, we do nothing — it's not added
  });

  return result; // send the filtered array back to whoever called this function
}

// Call the function and store the returned array
const lowStock = getLowStockProducts(products);

console.log("");
console.log("── LOW STOCK ALERT ──");

// Now loop through the low stock products and print each one
lowStock.forEach(function(product) {
  console.log(`${product.name} (${product.category}) — ${product.quantity} units remaining`);
});

console.log(`${lowStock.length} product(s) need immediate attention.`);


// ============================================================
// Q10 — Filter: By Category (manual — no .filter())
// ============================================================
// Similar pattern to Q9, but we filter by category instead of stock level.
// The function takes TWO parameters: the full array AND the category to search for.

function getByCategory(products, category) {
  const result = []; // empty array to collect matches

  products.forEach(function(product) {
    if (product.category === category) { // === is strict equality — case sensitive!
      result.push(product);              // add matching product to results
    }
  });

  return result;
}

// ─── Test with "Beverages" ───
const beverages = getByCategory(products, "Beverages");

console.log("");
console.log("── BEVERAGES ──");

// Guard: if no products match, print a message instead of an empty list
if (beverages.length === 0) {
  console.log("No products found in category: Beverages");
} else {
  beverages.forEach(function(product) {
    console.log(`${product.name} — ${product.price} RWF`);
  });
  console.log(`${beverages.length} product(s) in Beverages.`);
}

// ─── Test with "Food" ───
const food = getByCategory(products, "Food");

console.log("");
console.log("── FOOD ──");

if (food.length === 0) {
  console.log("No products found in category: Food");
} else {
  food.forEach(function(product) {
    console.log(`${product.name} — ${product.price} RWF`);
  });
  console.log(`${food.length} product(s) in Food.`);
}


// ============================================================
// Q11 — Full Receipt: putting everything together
// ============================================================
// This is the final output that uses ALL functions from Q5–Q10.
// Nothing here is hardcoded — every value is calculated.

console.log("");
console.log("=".repeat(37));
console.log("  === KIGALI SHOP INVENTORY REPORT ===");
console.log("=".repeat(37));

// 1. Print a detail line for every product using forEach
products.forEach(function(product) {
  console.log(
    `${product.name} (${product.category}) — ${getStatus(product)} — ${getTotalValue(product)} RWF — disc: ${getDiscountedPrice(product)} RWF`
  );
});

// Inner separator
console.log("─".repeat(37));

// 2. Summary section — all values come from variables we already calculated above
console.log(`Total products: ${products.length}`);
console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Products needing restock: ${lowStockCount}`);
console.log(`Most expensive: ${mostExpensive.name} (${mostExpensive.price} RWF)`);
console.log(`Cheapest: ${cheapest.name} (${cheapest.price} RWF)`);

// Inner separator
console.log("─".repeat(37));

// 3. Business insight (your own analysis as a manager)
console.log(`Insight: Inyange Water is out of stock.`);
console.log(`         Reorder before the next market day.`);

console.log("=".repeat(37));


// ============================================================
// FRIDAY PREVIEW ANSWERS
// ============================================================
// PREVIEW ANSWERS:
//
// Question A:
// .filter() replaces our manual forEach + push pattern.
// In our manual version, we: create an empty array, loop through every product,
// check a condition, and push matches into the array.
// .filter() does ALL of that automatically — we just give it the condition.
//
// Question B:
// When the function inside .filter() returns TRUE, that item IS included in the new array.
// When it returns FALSE, that item is skipped / excluded from the new array.
// So .filter() only keeps items where the condition is true — exactly like our if + push.
