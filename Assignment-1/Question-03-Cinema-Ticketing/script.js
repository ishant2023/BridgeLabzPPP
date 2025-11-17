// Question 3: The Cinema Ticketing System
// Console-based. Modify inputs below to test various scenarios.

let showType = 'evening'; // 'morning' or 'evening'
let numTickets = 4;
let isStudent = false;
let age = 65; // used to check senior discount

// Prices
const MORNING_PRICE = 120;
const EVENING_PRICE = 180;

let ticketPrice = showType === 'morning' ? MORNING_PRICE : EVENING_PRICE;
let basePrice = ticketPrice * numTickets;

// Determine discount: students 10%, seniors (age > 60) 20%
let discountPercent = 0;
if (isStudent) discountPercent = 10;
else if (age > 60) discountPercent = 20;

let discountedTotal = basePrice * (1 - discountPercent / 100);

// Service fee: flat ₹50 if booking more than 3 tickets
let serviceFee = numTickets > 3 ? 50 : 0;
let finalAmount = discountedTotal + serviceFee;

console.log('--- Cinema Ticketing System ---');
console.log('Show Type:', showType);
console.log('Tickets:', numTickets);
console.log('Base Price: ₹' + basePrice);
console.log('Discount (%):', discountPercent + '%');
console.log('Discounted Total: ₹' + discountedTotal.toFixed(2));
console.log('Service Fee: ₹' + serviceFee);
console.log('Final Amount: ₹' + finalAmount.toFixed(2));
