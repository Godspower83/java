// =============================
// STRING MANIPULATION FUNCTIONS
// =============================

// 1️⃣ Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Example:
console.log("Reversed String:", reverseString("hello")); // ➡️ "olleh"


// 2️⃣ Count Characters in a String
function countCharacters(str) {
  return str.length;
}

// Example:
console.log("Character Count:", countCharacters("JavaScript")); // ➡️ 10


// 3️⃣ Capitalize First Letter of Each Word
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Example:
console.log("Capitalized Sentence:", capitalizeWords("welcome to javascript class"));
// ➡️ "Welcome To Javascript Class"



/* ===================
   ARRAY FUNCTIONS
=================== */

// 4️⃣ Find Maximum Value in an Array
function findMax(arr) {
  return Math.max(...arr);
}

// 5️⃣ Find Minimum Value in an Array
function findMin(arr) {
  return Math.min(...arr);
}

// 6️⃣ Sum of All Elements in an Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// 7️⃣ Filter Array by Condition (e.g., numbers > 10)
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// Example usage:
const numbers = [5, 12, 8, 130, 44];
console.log("Max Value:", findMax(numbers));      // ➡️ 130
console.log("Min Value:", findMin(numbers));      // ➡️ 5
console.log("Sum of Array:", sumArray(numbers));  // ➡️ 199
console.log("Filtered (>10):", filterArray(numbers, n => n > 10)); // ➡️ [12,130,44]



/* ===================
   MATHEMATICAL FUNCTIONS
=================== */

// 8️⃣ Factorial of a Number
function factorial(n) {
  if (n < 0) return "Not defined for negative numbers";
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Example:
console.log("Factorial of 5:", factorial(5)); // ➡️ 120


// 9️⃣ Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Example:
console.log("Is 7 Prime?", isPrime(7)); // ➡️ true
console.log("Is 9 Prime?", isPrime(9)); // ➡️ false


// 🔟 Fibonacci Sequence (up to n terms)
function fibonacci(n) {
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, n);
}

// Example:
console.log("Fibonacci (10 terms):", fibonacci(10));
// ➡️ [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
