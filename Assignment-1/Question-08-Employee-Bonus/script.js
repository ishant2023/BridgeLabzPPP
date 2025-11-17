// Question 8: The Employee Bonus Distribution
// Console implementation with caps and experience-based extra bonus.

let baseSalary = 120000; // ₹
let rating = 5; // 1-5
let experience = 6; // years

// Base bonus percent from rating
let bonusPercent = 0;
if (rating === 5) bonusPercent = 20;
else if (rating === 4) bonusPercent = 15;
else if (rating === 3) bonusPercent = 10;
else bonusPercent = 0;

// Extra 5% if experience > 5 years
if (experience > 5) bonusPercent += 5;

let calculatedBonus = (baseSalary * bonusPercent) / 100;

// If base salary exceeds ₹1,00,000, cap total bonus at ₹25,000
let cappedBonus = calculatedBonus;
if (baseSalary > 100000 && cappedBonus > 25000) {
  cappedBonus = 25000;
}

let totalSalaryAfterBonus = baseSalary + cappedBonus;

console.log('--- Employee Bonus Distribution ---');
console.log('Base Salary: ₹' + baseSalary);
console.log('Rating:', rating);
console.log('Experience:', experience + ' years');
console.log('Calculated Bonus: ₹' + calculatedBonus.toFixed(2));
if (cappedBonus !== calculatedBonus) {
  console.log('Capped Final Bonus: ₹' + cappedBonus.toFixed(2));
} else {
  console.log('Final Bonus: ₹' + cappedBonus.toFixed(2));
}
console.log('Total Salary after Bonus: ₹' + totalSalaryAfterBonus.toFixed(2));
