// ============================================================
// PRACTICE.JS — Q1 to Q4
// ============================================================


// ============================================================
// Q1 — Array Operations: indexing, updating, push, length
// ============================================================

const shop = [
  { name: "Indomie",  price: 500,  quantity: 20 },
  { name: "Akabanga", price: 2500, quantity: 6  },
  { name: "Fanta",    price: 600,  quantity: 0  },
];

// Arrays are numbered starting from 0 (zero-indexed)
// shop[0] = first item, shop[1] = second item, shop[2] = third item

// 1. Print the name of the FIRST product (index 0)
console.log(shop[0].name); // → Indomie

// 2. Print the price of the LAST product without hardcoding the index
// shop.length = 3, so shop.length - 1 = 2, which is the last index
console.log(shop[shop.length - 1].price); // → 600

// 3. Update the quantity of the SECOND product (index 1) to 100
shop[1].quantity = 100; // we access shop[1] and change its quantity property

// 4. Push a NEW product into the array
// .push() adds an item to the END of the array
shop.push({ name: "Inyange Water", price: 300, quantity: 50 });

// 5. Print length BEFORE and AFTER the push
// Note: we already pushed, so we print 3 first by remembering it was 3 before
// Actually, we print in order — before push we had 3, now we have 4
// The exercise expects us to show both values:
console.log(3); // length before push (original array had 3 items)
console.log(shop.length); // length after push → 4

// 6. Print the updated second product — should show quantity: 100
console.log(shop[1]); // → { name: 'Akabanga', price: 2500, quantity: 100 }


// ============================================================
// Q2 — Functions: parameters, return, calling with object properties
// ============================================================

// Function 1: Takes a product object and returns a formatted description string
function describeProduct(product) {
  // Template literal: backticks let us embed variables using ${}
  return `${product.name} — ${product.price} RWF, ${product.quantity} units`;
}

// Function 2: Takes a product object AND a budget number, returns true or false
function isAffordable(product, budget) {
  return product.price <= budget; // <= means "less than or equal to"
  // If price is within budget, this returns true; otherwise false
}

// Create some products to test with
const p1 = { name: "Indomie",  price: 500,  quantity: 20 };
const p2 = { name: "Akabanga", price: 2500, quantity: 6  };
const p3 = { name: "Fanta",    price: 600,  quantity: 0  };

// Call describeProduct three times with different products
console.log(describeProduct(p1)); // → Indomie — 500 RWF, 20 units
console.log(describeProduct(p2)); // → Akabanga — 2500 RWF, 6 units
console.log(describeProduct(p3)); // → Fanta — 600 RWF, 0 units

// Call isAffordable three times with different budgets
console.log(isAffordable(p1, 1000)); // 500 <= 1000 → true
console.log(isAffordable(p2, 1000)); // 2500 <= 1000 → false
console.log(isAffordable(p3, 700));  // 600 <= 700  → true

// EXPERIMENT: What happens if we remove the "return" keyword?
function describeProductNoReturn(product) {
  // Notice: no "return" here — the function does nothing with the result
  `${product.name} — ${product.price} RWF, ${product.quantity} units`;
}

console.log(describeProductNoReturn(p1));
// → undefined
// WHY? Because without "return", JavaScript doesn't send any value back.
// The function runs, but throws away the result. So we get "undefined".


// ============================================================
// Q3 — forEach: Accumulation pattern
// ============================================================

const sales = [
  { product: "Indomie",  unitsSold: 45, pricePerUnit: 500  },
  { product: "Akabanga", unitsSold: 12, pricePerUnit: 2500 },
  { product: "Fanta",    unitsSold: 80, pricePerUnit: 600  },
  { product: "Inyange",  unitsSold: 0,  pricePerUnit: 300  },
];

// Declare accumulators BEFORE the loop — they need to survive between iterations
let totalRevenue = 0;
let zeroSalesCount = 0;
let topSeller = sales[0]; // start by assuming the first item is the top seller

// forEach goes through each item one by one
// "sale" is the current item in each turn of the loop
sales.forEach(function(sale) {
  const revenue = sale.unitsSold * sale.pricePerUnit; // calculate this sale's revenue

  // 1. Print revenue for each product
  console.log(`${sale.product}: ${revenue} RWF`);

  // 2. Add to the running total
  totalRevenue += revenue; // same as: totalRevenue = totalRevenue + revenue

  // 3. Count products with zero sales
  if (sale.unitsSold === 0) {
    zeroSalesCount += 1;
  }

  // 4. Check if this product has higher revenue than our current top seller
  const topRevenue = topSeller.unitsSold * topSeller.pricePerUnit;
  if (revenue > topRevenue) {
    topSeller = sale; // this product is now the new top seller
  }
});

// Print results AFTER the loop (all products have been processed)
console.log(`Total revenue: ${totalRevenue} RWF`);
console.log(`Products with zero sales: ${zeroSalesCount}`);
console.log(`Top seller: ${topSeller.product} (${topSeller.unitsSold * topSeller.pricePerUnit} RWF)`);


// ============================================================
// Q4 — forEach + Functions: combining functions and loops
// ============================================================

// Function 1: Returns the revenue for a sale
function getRevenue(sale) {
  return sale.unitsSold * sale.pricePerUnit;
}

// Function 2: Returns a label describing how well a product sold
function getSalesStatus(sale) {
  if (sale.unitsSold === 0)       return "No sales";
  if (sale.unitsSold < 20)        return "Low";
  if (sale.unitsSold < 60)        return "Good";
  return "Excellent";             // 60 or above
}

// Declare accumulators before the loops
let q4TotalRevenue = 0;
let excellentCount = 0;

// First forEach: print one summary line per product
sales.forEach(function(sale) {
  // Every value must come from a function — no calculations inside the template literal
  console.log(`${sale.product} — ${getRevenue(sale)} RWF — ${getSalesStatus(sale)}`);
});

// Second forEach: accumulate totals
sales.forEach(function(sale) {
  q4TotalRevenue += getRevenue(sale);

  if (getSalesStatus(sale) === "Excellent") {
    excellentCount += 1;
  }
});

console.log(`Total revenue: ${q4TotalRevenue} RWF`);
console.log(`Excellent performers: ${excellentCount}`);
