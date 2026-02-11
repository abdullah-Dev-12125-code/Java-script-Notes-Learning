// 🧠 JavaScript Data Types Practice
// (nn bb ss u) → null, number, boolean, bigint, string, symbol, undefined

// ===== Primitive Data Types =====
let a = null;                         // null
let b = 76;                           // number
let c = true;                         // boolean
let d = BigInt("764") + BigInt("1");  // bigint
let e = "Abdullah";                   // string
let f = Symbol("Unique ID");          // symbol
let g;                                // undefined (best way)

// ===== Output All Values =====
console.log("Values:");
console.log(a, b, c, d, e, f, g);

// ===== Check Type of Symbol =====
console.log("Type of f:", typeof f);  // symbol


// 🧩 Object Practice (Key-Value Pair)
let student = {
    "Abdullah": "5",
    "AAbdullah": "19"
};

// Accessing object values
console.log("Student Value:", student["AAbdullah"]);
console.log("Student Value (dot):", student.Abdullah);
