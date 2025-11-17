// Question 6: The Game Reward System
// Console-only. Modify inputs to test different players.

let level = 12;
let performanceScore = 30; // numeric score
let missionsCompleted = true; // completes all missions => double coins

// coins formula
let coins = (level * 50) + (performanceScore * 10);
if (missionsCompleted === true) {
  coins = coins * 2;
}

let rank = coins > 1000 ? 'Elite' : 'Regular';

console.log('--- Game Reward System ---');
console.log('Level:', level);
console.log('Performance Score:', performanceScore);
console.log('Missions Completed:', missionsCompleted);
console.log('Coins Earned:', coins);
console.log('Rank:', rank);
