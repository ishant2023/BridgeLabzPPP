// Question 5: The Weather Alert System
// Console-only implementation.

let temperature = 36; // °C
let humidity = 75; // %
let windSpeed = 20; // km/h

console.log('--- Weather Alert System ---');

// Safety checks
if (temperature > 35 && humidity > 70) {
  console.log('Cancel: Heat Alert.');
} else if (temperature < 10 || windSpeed > 40) {
  console.log('Cancel: Cold/Windy Alert.');
} else {
  console.log('Event Approved.');
}

// Temperature-based guidance
if (temperature < 20) {
  console.log('Wear Jacket');
} else if (temperature <= 30) {
  console.log('Comfortable');
} else {
  console.log('Stay Hydrated');
}
