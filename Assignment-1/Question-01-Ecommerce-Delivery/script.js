// Question 1: The E-Commerce Delivery Estimator
// Logic is console-based as required. Change the example inputs below
// to test different scenarios.

// Example inputs (modify to test):
let orderAmount = 450; // in ₹
let isPremium = false; // premium members waive delivery fee
let isRemote = true; // remote address adds 2 extra days

// Determine delivery fee: ₹50 if below ₹500 and not premium
let deliveryFee = 0;
if (orderAmount < 500 && !isPremium) {
  deliveryFee = 50;
}

// Total cost includes delivery fee
let totalCost = orderAmount + deliveryFee;

// Delivery time: normally 3 days, +2 if remote
let estimatedDays = 3 + (isRemote ? 2 : 0);

// Output
console.log('--- E-Commerce Delivery Estimator ---');
console.log('Order Amount: ₹' + orderAmount);
console.log('Premium Member:', isPremium);
console.log('Delivery Fee: ₹' + deliveryFee);
console.log('Total Cost: ₹' + totalCost);
console.log('Estimated Delivery Time:', estimatedDays + ' days');
