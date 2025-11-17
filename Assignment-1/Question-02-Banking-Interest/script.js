// Question 2: The Banking Interest Calculator
// Console-only logic. Adjust example inputs as needed.

let accountType = 'fixed'; // 'savings' or 'fixed'
let amount = 120000; // principal in ₹
let years = 3; // duration in years

// Base rates
let rate = 0;
if (accountType === 'savings') {
  rate = 4.0;
} else if (accountType === 'fixed') {
  rate = 6.5;
} else {
  console.warn('Unknown account type; defaulting to savings rate');
  rate = 4.0;
}

// Bonus 1% if deposit > ₹1,00,000
if (amount > 100000) {
  rate += 1.0;
}

// Compound interest formula
let total = amount * Math.pow((1 + rate / 100), years);

console.log('--- Banking Interest Calculator ---');
console.log('Account Type:', accountType);
console.log('Principal: ₹' + amount);
console.log('Annual Rate:', rate + '%');
console.log('Years:', years);
console.log('Final Balance: ₹' + total.toFixed(2));
