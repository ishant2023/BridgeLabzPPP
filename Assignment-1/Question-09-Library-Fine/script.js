// Question 9: The Library Fine Calculator
// Calculates total fine for multiple late books. Uses loops and conditionals.

// Example: array of days late per book
let lateDaysPerBook = [2, 7, 12, 4];

let totalFine = 0;

console.log('--- Library Fine Calculator ---');
for (let i = 0; i < lateDaysPerBook.length; i++) {
  let days = lateDaysPerBook[i];
  let ratePerDay = 0;
  if (days >= 1 && days <= 5) ratePerDay = 10;
  else if (days >= 6 && days <= 10) ratePerDay = 20;
  else if (days >= 11) ratePerDay = 50;
  let fineForThisBook = days * ratePerDay;
  console.log('Book', i + 1 + ':', days + ' days late => ₹' + fineForThisBook);
  totalFine += fineForThisBook;
}

// Additional penalty if more than 3 delayed returns
if (lateDaysPerBook.length > 3) {
  console.log('More than 3 delayed returns: applying additional ₹200 penalty');
  totalFine += 200;
}

console.log('Total Fine: ₹' + totalFine);
