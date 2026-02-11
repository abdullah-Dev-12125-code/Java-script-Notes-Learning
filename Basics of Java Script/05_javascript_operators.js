// ===========================================
// JAVASCRIPT OPERATORS — Quick Notes
// ===========================================
//
// Operators are symbols that perform operations on values (operands). 
// They are used to calculate, compare, assign, or manipulate data.
// JavaScript operators can be classified into several types:
//
// 1️⃣ Arithmetic Operators       → +, -, *, /, %, **, ++, --
// 2️⃣ Assignment Operators       → =, +=, -=, *=, /=, %=, **=
// 3️⃣ Comparison Operators       → ==, ===, !=, !==, >, <, >=, <=
// 4️⃣ Logical Operators          → &&, ||, !
// 5️⃣ String Operators           → + (concatenation)
// 6️⃣ Ternary Operator           → condition ? value1 : value2
// 7️⃣ Type Operators             → typeof, instanceof
// 8️⃣ Bitwise Operators          → &, |, ^, ~, <<, >>
// 9️⃣ Nullish Coalescing Operator→ ?? 
// 🔟 Optional Chaining Operator  → ?.
// 1️⃣1️⃣ Comma Operator           → ,
// 1️⃣2️⃣ Spread Operator           → ...

// ===========================================
// 1️⃣ Arithmetic Operators
// ===========================================
let a  = 9;
let b = 3;

console.log("a + b =", a + b);   // addition
console.log("a - b =", a - b);   // subtraction
console.log("a * b =", a * b);   // multiplication
console.log("a / b =", a / b);   // division
console.log("a ** b =", a ** b); // exponentiation
console.log("a % b =", a % b);   // modulus (remainder)
console.log("a++ =", a++);       // post-increment
console.log("++a =", ++a);       // pre-increment
console.log("a-- =", a--);       // post-decrement
console.log("--a =", --a);       // pre-decrement

// ===========================================
// 2️⃣ Assignment Operators
// ===========================================
let assignment = 0;
assignment += 10; // adds 10
console.log("assignment += 10 →", assignment);

let position = 30;
position -= 10; // subtracts 10
console.log("position -= 10 →", position);

let multiplier = 2;
multiplier *= 3; // multiply by 3
console.log("multiplier *= 3 →", multiplier);

let divisor = 5;
divisor /= 5; // divide by 5
console.log("divisor /= 5 →", divisor);

let modulas = 8;
modulas %= 4; // remainder after division by 4
console.log("modulas %= 4 →", modulas);

let exponents = 10;
exponents **= 5; // raise to power 5
console.log("exponents **= 5 →", exponents);

// ===========================================
// 3️⃣ Comparison Operators
// ===========================================
let x = 10;
let y = "10";

console.log("x == y :", x == y);   // value equality
console.log("x === y :", x === y); // value + type equality
console.log("x != y :", x != y);   // not equal
console.log("x !== y :", x !== y); // not equal (value or type)
console.log("x > 5 :", x > 5);
console.log("x < 5 :", x < 5);
console.log("x >= 10 :", x >= 10);
console.log("x <= 9 :", x <= 9);

// ===========================================
// 4️⃣ Logical Operators
// ===========================================
let isLoggedIn = true;
let isAdmin = false;

console.log("AND (&&) :", isLoggedIn && isAdmin); // both true
console.log("OR (||) :", isLoggedIn || isAdmin);  // at least one true
console.log("NOT (!) :", !isLoggedIn);           // reverse

// ===========================================
// 5️⃣ String Operator
// ===========================================
let first = "Hello";
let second = "World";
console.log("String concat + :", first + " " + second);

// ===========================================
// 6️⃣ Ternary Operator
// ===========================================
let age = 18;
let result = age >= 18 ? "Adult" : "Minor"; // condition ? true : false
console.log("Ternary ?: →", result);

// ===========================================
// 7️⃣ Type Operators
// ===========================================
console.log("typeof 42 →", typeof 42);
console.log("typeof 'Hi' →", typeof "Hi");
console.log("typeof true →", typeof true);

let arr = [1,2,3];
console.log("arr instanceof Array →", arr instanceof Array);

// ===========================================
// 8️⃣ Bitwise Operators
// ===========================================
let p = 5;  // 0101
let q = 3;  // 0011

console.log("Bitwise AND (&) →", p & q);
console.log("Bitwise OR (|) →", p | q);
console.log("Bitwise XOR (^) →", p ^ q);
console.log("Bitwise NOT (~) →", ~p);
console.log("Left Shift (<<) →", p << 1);
console.log("Right Shift (>>) →", p >> 1);

// ===========================================
// 9️⃣ Nullish Coalescing Operator
// ===========================================
let username = null;
console.log("Nullish ?? →", username ?? "Guest");

// ===========================================
// 🔟 Optional Chaining Operator
// ===========================================
let user = {};
console.log("Optional Chaining ?. →", user.profile?.name);

// ===========================================
// 1️⃣1️⃣ Comma Operator
// ===========================================
let z = (1, 2, 3); // evaluates all, returns last
console.log("Comma Operator →", z);

// ===========================================
// 1️⃣2️⃣ Spread Operator
// ===========================================
let nums = [1,2,3];
let newNums = [...nums, 4,5]; // expand array
console.log("Spread Operator ... →", newNums);
