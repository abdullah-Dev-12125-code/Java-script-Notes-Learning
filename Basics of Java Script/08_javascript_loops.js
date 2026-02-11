/*
========================================
09_loops_and_factorial.js
========================================
*/

// 1️⃣ Sum of numbers from 0 to 10
let sum = 0;

for (let i = 0; i <= 10; i++) {
    sum += i;
}

console.log("Sum of 0 to 10:", sum);


// 2️⃣ Factorial Function (Iterative)
function factorialIterative(n) {
    if (n < 0) {
        return "Factorial not defined for negative numbers";
    }

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

// Test factorial
console.log("Factorial of 5:", factorialIterative(5)); // 120
console.log("Factorial of 0:", factorialIterative(0)); // 1


// 3️⃣ Iterating over an Object
let scores = {
    abdullahA: 100,
    Hussain: 100
};

for (let key in scores) {
    console.log(key, scores[key]);
}
