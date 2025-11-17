// Question 7: The Restaurant Billing with Tips
// Console-only billing summary.

let baseCost = 1850; // base food cost in ₹
let diningIn = true; // service tax applies if dining in

// Taxes
let gst = baseCost * 0.05; // 5% GST
let serviceTax = diningIn ? baseCost * 0.10 : 0; // 10% if dining in

let subtotal = baseCost + gst + serviceTax;

// Recommended tip: 8% if total bill > ₹2000
let tip = 0;
if (subtotal > 2000) {
  tip = subtotal * 0.08;
}

let finalTotal = subtotal + tip;

console.log('--- Restaurant Billing Summary ---');
console.log('Base Amount: ₹' + baseCost.toFixed(2));
console.log('GST (5%): ₹' + gst.toFixed(2));
console.log('Service Tax (10% if dining in): ₹' + serviceTax.toFixed(2));
console.log('Tip: ₹' + tip.toFixed(2));
console.log('Final Total: ₹' + finalTotal.toFixed(2));
