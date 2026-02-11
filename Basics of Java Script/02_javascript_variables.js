// 1️⃣ Declaring Variables
var a = 5;       // Old way (function-scoped)
let b = 6;       // Modern, can change
const c = 7;     // Cannot be reassigned/Changed


// 2️⃣ Reassignment
b = 10;      // ✅ allowed
// c = 20;   // ❌ error (const can't change)


// 3️⃣ Rules for Variable Names
let name1 = "Ali";   // ✅ allowed
let _score = 50;     // ✅ allowed
let $money = 100;    // ✅ allowed
// let 1name = "A";  // ❌ can't start with number
// let var = 5;      // ❌ reserved keyword


// 4️⃣ Case Sensitivity
let age = 15;
let Age = 20;   // Different variable


// 5️⃣ Data Stored in Variables
let username = "King";   // String
let marks = 95;          // Number
let isOnline = true;     // Boolean
let empty = null;        // Null
let notAssigned;         // Undefined


// 6️⃣ typeof (Check Data Type)
console.log(typeof username); // string
console.log(typeof marks);    // number
console.log(typeof isOnline); // boolean


// 7️⃣ Variable Scope (Basic Idea)
{
    let insideBlock = "Hello";
    var outsideBlock = "Hi";
    console.log(insideBlock) // ✅ works
}

// console.log(insideBlock); // ❌ error (block scope)
console.log(outsideBlock);   // ✅ works
