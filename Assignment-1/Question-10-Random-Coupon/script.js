// Question 10: Random Coupon Generator
// Generates a random number 1-100 and prints corresponding reward.

function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

let couponNumber = Math.floor(Math.random() * 100) + 1; // 1..100
let message = '';
if (couponNumber <= 30) message = 'You won a 10% discount';
else if (couponNumber <= 60) message = 'You won a 20% discount';
else if (couponNumber <= 90) message = 'You won a 30% discount';
else message = 'You won a 50% Mega Offer!';

console.log('--- Random Coupon Generator ---');
console.log('Coupon Number:', couponNumber);
console.log(message);
if (isPrime(couponNumber)) console.log('Prime number bonus applied');
