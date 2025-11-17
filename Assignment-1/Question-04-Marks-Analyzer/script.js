// Question 4: The Marks Analyzer
// Console-based analysis. Use the `marks` array to test different students.

// marks for five subjects (out of 100)
let marks = [78, 85, 69, 55, 92];

// Validate array length
if (marks.length !== 5) {
  console.warn('Expected 5 marks; received', marks.length);
}

let sum = 0;
let failCount = 0;
for (let i = 0; i < marks.length; i++) {
  let m = marks[i];
  sum += m;
  if (m < 40) failCount++;
}

let average = sum / marks.length;
let percentage = (sum / (marks.length * 100)) * 100; // same as average but explicit

// Determine grade
let grade = '';
if (average >= 90) grade = 'A+';
else if (average >= 75) grade = 'A';
else if (average >= 60) grade = 'B';
else if (average >= 40) grade = 'C';
else grade = 'Fail';

console.log('--- Marks Analyzer ---');
console.log('Marks:', marks.join(', '));
console.log('Average:', average.toFixed(2));
console.log('Percentage:', percentage.toFixed(2) + '%');
console.log('Grade:', grade);
if (failCount >= 2) {
  console.log('Result: Repeat Year (failed in ' + failCount + ' subjects)');
} else {
  console.log('Result: Pass');
}
